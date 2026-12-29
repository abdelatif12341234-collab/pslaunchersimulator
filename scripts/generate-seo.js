import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SITE_ORIGIN,
  buildRoutesData,
  escapeHtml,
  renderMetaHead,
  renderSsrContent,
} from '../seo/config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function formatIsoDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function buildSitemapXml(routesData) {
  const { lastmod, consoles, games } = routesData;
  const entries = [
    { loc: `${SITE_ORIGIN}/`, priority: '1.0', changefreq: 'weekly', lastmod },
    ...consoles.map(c => ({
      loc: `${SITE_ORIGIN}${c.path}`,
      priority: '0.9',
      changefreq: 'weekly',
      lastmod,
    })),
    ...games.map(g => ({
      loc: `${SITE_ORIGIN}/game/${g.slug}`,
      priority: '0.8',
      changefreq: 'weekly',
      lastmod,
    })),
  ];

  const urls = entries
    .map(
      entry => `  <url>
    <loc>${escapeHtml(entry.loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildRobotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

function injectHtml(template, meta, ssrHtml, bootH1Text) {
  let html = template;
  html = html.replace(
    /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
    `<!-- SEO_HEAD_START -->\n  ${renderMetaHead(meta)}\n  <!-- SEO_HEAD_END -->`
  );
  html = html.replace(
    /<!-- SEO_BODY_START -->[\s\S]*?<!-- SEO_BODY_END -->/,
    `<!-- SEO_BODY_START -->\n  <div id="seo-ssr-root">${ssrHtml}</div>\n  <!-- SEO_BODY_END -->`
  );
  if (bootH1Text !== undefined) {
    html = html.replace(
      /<(h1|div) class="ws-title">[\s\S]*?<\/\1>/,
      `<div class="ws-title">${escapeHtml(bootH1Text)}</div>`
    );
  }
  return html;
}

async function main() {
  const catalogRaw = await fs.readFile(path.join(ROOT, 'catalog-ps5.json'), 'utf-8');
  const catalog = JSON.parse(catalogRaw);
  const lastmod = formatIsoDate();
  const routesData = buildRoutesData(catalog, lastmod);

  await fs.writeFile(
    path.join(ROOT, 'seo-routes.json'),
    JSON.stringify(routesData, null, 2),
    'utf-8'
  );
  await fs.writeFile(path.join(ROOT, 'robots.txt'), buildRobotsTxt(), 'utf-8');
  await fs.writeFile(path.join(ROOT, 'sitemap.xml'), buildSitemapXml(routesData), 'utf-8');

  // Optional static prerender snapshots for static hosts / verification.
  const indexTemplate = await fs.readFile(path.join(ROOT, 'index.html'), 'utf-8');
  if (indexTemplate.includes('<!-- SEO_HEAD_START -->')) {
    const outDir = path.join(ROOT, 'prerendered');
    await fs.rm(outDir, { recursive: true, force: true });
    await fs.mkdir(outDir, { recursive: true });

    const homeHtml = injectHtml(
      indexTemplate,
      routesData.home,
      renderSsrContent(routesData, { kind: 'home' })
    );
    await fs.writeFile(path.join(outDir, 'index.html'), homeHtml, 'utf-8');

    for (const hub of routesData.consoles) {
      const targetDir = path.join(outDir, hub.path.replace(/^\//, ''));
      await fs.mkdir(targetDir, { recursive: true });
      const html = injectHtml(
        indexTemplate,
        hub.meta,
        renderSsrContent(routesData, { kind: 'console', console: hub }),
        hub.h1
      );
      await fs.writeFile(path.join(targetDir, 'index.html'), html, 'utf-8');
    }

    for (const game of routesData.games) {
      const targetDir = path.join(outDir, 'game', game.slug);
      await fs.mkdir(targetDir, { recursive: true });
      const html = injectHtml(
        indexTemplate,
        game.meta,
        renderSsrContent(routesData, { kind: 'game', game }),
        game.meta.h1
      );
      await fs.writeFile(path.join(targetDir, 'index.html'), html, 'utf-8');
    }
  }

  console.log(
    `Generated SEO assets: 1 home + ${routesData.consoles.length} console hubs + ${routesData.games.length} game pages (${1 + routesData.consoles.length + routesData.games.length} total URLs).`
  );
}

main().catch(err => {
  console.error('Failed to generate SEO files:', err);
  process.exit(1);
});
