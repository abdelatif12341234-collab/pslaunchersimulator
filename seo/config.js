export const SITE_ORIGIN = 'https://pslaunchersimulator.live';
export const SITE_NAME = 'PS Launcher Simulator';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/media/ps5theme/ps5-preview.png`;
export const DEFAULT_OG_IMAGE_ALT = 'PS Launcher Simulator — PlayStation 5 launcher and console UI experience';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function slugify(text) {
  return String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function buildGameSlug(game, usedSlugs = new Set()) {
  const platform = slugify(game.platform || 'ps5') || 'ps5';
  const baseTitle = slugify(game.name || game.id || 'game');
  const candidate = baseTitle.endsWith(`-${platform}`) ? baseTitle : `${baseTitle}-${platform}`;
  let slug = candidate;
  let counter = 2;
  while (usedSlugs.has(slug)) {
    slug = `${candidate}-${counter}`;
    counter += 1;
  }
  usedSlugs.add(slug);
  return slug;
}

export function absUrl(pathOrUrl) {
  if (!pathOrUrl) return DEFAULT_OG_IMAGE;
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_ORIGIN}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

export function clampDescription(text, max = 160) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const sliced = clean.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;.\-–—\s]+$/, '')}.`;
}

export const CONSOLE_HUBS = [
  {
    key: 'ps5',
    path: '/ps5',
    shortLabel: 'PS5',
    name: 'PlayStation 5',
    appearance: 'ps5',
    badge: 'PS5 Hub',
    h1: 'PS5 Simulator & Game Launcher',
    title: 'PS5 Simulator & Game Launcher | PS Simulator',
    description:
      'Explore the PS5 simulator dashboard with 25 featured titles, animated hero art, DualSense & Xbox controller support, and instant browser navigation.',
    intro:
      'Browse the complete PlayStation 5 catalog inside PS Simulator. Each game card opens a dedicated detail page with controls overview, high-resolution artwork, related PS5 titles, and direct launcher access.',
    image: '/media/ps5theme/ps5-preview.png',
    imageAlt: 'PlayStation 5 launcher theme preview inside PS Simulator',
    features: [
      { label: 'Catalog Titles', value: '25 PS5 Games' },
      { label: 'Controls', value: 'DualSense, Xbox & Keyboard' },
      { label: 'Theme Mode', value: 'Built-in PS5 UI' },
      { label: 'Audio', value: 'Authentic PS5 UI SFX & Ambient' },
    ],
    highlights: [
      'Animated full-bleed hero backgrounds with adaptive scrims for every featured title.',
      'Full keyboard, mouse, touch, DualSense, and Xbox gamepad navigation across the home row.',
      'Dedicated game detail pages with setup guides for streaming from your own PS5 console.',
    ],
    notice:
      'PS Simulator is an independent browser launcher UI. Games do not execute inside the browser; launch actions open the interactive preview or setup steps for streaming from your own console.',
  },
  {
    key: 'ps4',
    path: '/ps4',
    shortLabel: 'PS4',
    name: 'PlayStation 4',
    appearance: 'ps4',
    badge: 'PS4 Theme',
    h1: 'PS4 Simulator & Classic Blue Launcher Theme',
    title: 'PS4 Simulator & Classic Theme | PS Simulator',
    description:
      'Switch PS Simulator to the classic PlayStation 4 launcher theme. Explore PS4 UI previews, controller navigation tips, and browse compatible titles.',
    intro:
      'Experience the iconic PlayStation 4 interface style directly inside PS Simulator. Activate the built-in PS4 appearance theme to restyle the home dashboard with classic PS4 accents, icons, and ambient presentation.',
    image: '/media/ps5theme/ps4-preview.png',
    imageAlt: 'PlayStation 4 launcher theme preview inside PS Simulator',
    icon: '/assets/ps4-logo.png',
    features: [
      { label: 'Theme Style', value: 'Built-in PS4 Appearance' },
      { label: 'Controls', value: 'DualShock, DualSense, Xbox & Keys' },
      { label: 'Header & Banner', value: 'Classic PS4 Visual Pack' },
      { label: 'Catalog', value: 'Shared Cross-Gen Highlights' },
    ],
    highlights: [
      'One-click switch to the built-in PlayStation 4 appearance preset inside the launcher settings.',
      'Retains full game library browsing, favorites, custom artwork, and smooth sound effects.',
      'Ideal for revisiting PS4-era dashboard styling alongside modern PS5 catalog titles.',
    ],
    notice:
      'All catalog entries below are currently sourced from the PS5 catalog snapshot and can be browsed while the PS4 launcher theme is active. No separate PS4-only game ROMs are hosted here.',
  },
  {
    key: 'ps3',
    path: '/ps3',
    shortLabel: 'PS3',
    name: 'PlayStation 3',
    appearance: 'ps3',
    badge: 'PS3 Theme',
    h1: 'PS3 Simulator & Retro Launcher Theme',
    title: 'PS3 Simulator & Retro Theme | PS Simulator',
    description:
      'Try the PlayStation 3 theme inside PS Simulator. Preview PS3 visual assets, apply the retro appearance preset, and navigate with any controller.',
    intro:
      'Bring back the PlayStation 3 era look with our built-in PS3 visual theme pack. Preview the header and bottom artwork, switch the launcher appearance in one click, and browse games with keyboard or gamepad.',
    image: '/media/ps5theme/ps3-preview.png',
    imageAlt: 'PlayStation 3 launcher theme preview inside PS Simulator',
    icon: '/assets/ps3-icon.png',
    features: [
      { label: 'Theme Style', value: 'Built-in PS3 Appearance' },
      { label: 'Controls', value: 'Gamepad, Keyboard & Touch' },
      { label: 'Visual Assets', value: 'PS3 Header, Top & Bottom Pack' },
      { label: 'Switcher', value: 'Live Appearance Toggle' },
    ],
    highlights: [
      'Built-in PS3 visual skin packaged directly with the launcher theme selector.',
      'Works seamlessly across desktop, landscape mobile, and portrait mobile layouts.',
      'Pair the retro visual pack with ambient UI audio and controller vibration feedback.',
    ],
    notice:
      'The PS3 hub showcases the built-in PS3 theme pack and cross-links to the live catalog snapshot. PS3 games are not emulated inside the browser.',
  },
  {
    key: 'xbox',
    path: '/xbox',
    shortLabel: 'Xbox',
    name: 'Xbox Controller Support',
    appearance: 'ps5',
    badge: 'Xbox Guide',
    h1: 'Xbox Controller & Launcher Guide for PS Simulator',
    title: 'Xbox Controller Support Guide | PS Simulator',
    description:
      'Use an Xbox controller with PS Simulator. Learn button mappings, auto-prompt detection, haptic rumble support, and explore the game launcher hub.',
    intro:
      'PS Simulator works natively with Xbox controllers through the browser Gamepad API. Plug in over USB or pair via Bluetooth to navigate the console dashboard, inspect game pages, and trigger haptic feedback.',
    image: '/assets/controllers/xbox.png',
    imageAlt: 'Xbox wireless controller supported in PS Simulator',
    features: [
      { label: 'Gamepad API', value: 'Native USB & Bluetooth' },
      { label: 'Button Prompts', value: 'Auto-Detect Xbox / PS Icons' },
      { label: 'Rumble', value: 'Dual-Rumble Haptic Support' },
      { label: 'Navigation', value: 'D-Pad, Stick, A/B Confirm & Back' },
    ],
    highlights: [
      'Automatic button prompt detection switches neatly between PlayStation and Xbox glyphs.',
      'Full D-pad and left analog stick support across carousels, dialogs, and hub routes.',
      'Dual-rumble vibration feedback via compatible Xbox controllers when supported by your browser.',
    ],
    controls: [
      { key: 'D-Pad / Left Stick', action: 'Move between game tiles and hub cards' },
      { key: 'A Button', action: 'Confirm selection / Open game detail or launch' },
      { key: 'B Button', action: 'Go back / Close dialogs and overlays' },
      { key: 'Arrow Keys / Enter / Esc', action: 'Full keyboard fallback matching controller layout' },
    ],
    notice:
      'This Xbox hub covers real Xbox controller support and browser gamepad integration inside PS Simulator. It does not emulate Xbox consoles or run Xbox games in the browser.',
  },
  {
    key: 'launchers',
    path: '/launchers',
    shortLabel: 'Launchers',
    name: 'All Launchers & Themes',
    appearance: 'ps5',
    badge: 'Themes',
    h1: 'PS Launcher Simulator — All Console Themes (PS1–PS5)',
    title: 'PS1–PS5 Launcher Themes | PS Launcher Simulator',
    description:
      'Compare every console launcher theme built into PS Simulator—PS5, PS4, PS3, PS2, and PS1. Switch themes in one click and navigate with any gamepad.',
    intro:
      'PS Simulator includes five built-in PlayStation generation appearance presets—from the original PS1 and PS2 eras to PS3, PS4, and PS5. Preview each style below and apply any theme directly to the live launcher.',
    image: '/media/ps5theme/ps5-preview.png',
    imageAlt: 'PS Launcher Simulator theme gallery comparing PS1 through PS5',
    features: [
      { label: 'Included Themes', value: 'PS1, PS2, PS3, PS4, PS5' },
      { label: 'Live Switching', value: 'Persisted in Local Storage' },
      { label: 'Controllers', value: 'DualSense & Xbox Ready' },
      { label: 'Zero Install', value: 'Runs in Modern Browsers' },
    ],
    highlights: [
      'Instant switching between all five bundled PlayStation generation visual packs.',
      'Preferences save automatically in your browser so your chosen theme returns next visit.',
      'Combine any console launcher skin with your favorite ambient sound and UI scale settings.',
    ],
    notice:
      'Every theme listed on this page is bundled inside the app using real assets from /media/ps5theme/.',
  },
];

export const BUILTIN_THEMES = [
  {
    id: 'ps5',
    label: 'PlayStation 5',
    shortLabel: 'PS5',
    route: '/ps5',
    preview: '/media/ps5theme/ps5-preview.png',
    previewAlt: 'PlayStation 5 theme preview in PS Simulator',
    summary: 'Modern translucent glass dashboard with animated hero backdrops and clean icon rows.',
  },
  {
    id: 'ps4',
    label: 'PlayStation 4',
    shortLabel: 'PS4',
    route: '/ps4',
    preview: '/media/ps5theme/ps4-preview.png',
    previewAlt: 'PlayStation 4 theme preview in PS Simulator',
    summary: 'Classic PlayStation 4 blue header and banner accents with bold console typography.',
  },
  {
    id: 'ps3',
    label: 'PlayStation 3',
    shortLabel: 'PS3',
    route: '/ps3',
    preview: '/media/ps5theme/ps3-preview.png',
    previewAlt: 'PlayStation 3 theme preview in PS Simulator',
    summary: 'Sleek PS3-inspired dark chrome atmosphere echoing the seventh-generation era.',
  },
  {
    id: 'ps2',
    label: 'PlayStation 2',
    shortLabel: 'PS2',
    route: '/launchers',
    preview: '/media/ps5theme/ps2-preview.png',
    previewAlt: 'PlayStation 2 theme preview in PS Simulator',
    summary: 'Deep midnight blue visual treatment inspired by the classic PlayStation 2 menu.',
  },
  {
    id: 'ps1',
    label: 'PlayStation',
    shortLabel: 'PS1',
    route: '/launchers',
    preview: '/media/ps5theme/ps1-preview.png',
    previewAlt: 'Original PlayStation 1 theme preview in PS Simulator',
    summary: 'Retro slate-gray styling paying tribute to the original PlayStation anniversary look.',
  },
];

export function buildHomeMeta() {
  return {
    path: '/',
    canonical: `${SITE_ORIGIN}/`,
    title: 'PS Launcher Simulator — PS5, PS4, PS3 & Xbox UI',
    description:
      'Explore PS Launcher Simulator in your browser. Preview PS5, PS4, PS3, PS2 & PS1 themes, Xbox and DualSense controls, and 25 game hubs.',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    h1: 'PS Launcher Simulator',
    robots: 'index, follow, max-image-preview:large',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: SITE_NAME,
          alternateName: ['PS Simulator'],
          url: `${SITE_ORIGIN}/`,
          logo: `${SITE_ORIGIN}/favicon.png`,
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          name: SITE_NAME,
          alternateName: ['PS Simulator', 'PS5 Launcher Simulator'],
          url: `${SITE_ORIGIN}/`,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${SITE_ORIGIN}/ps5?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'WebApplication',
          '@id': `${SITE_ORIGIN}/#webapp`,
          name: 'PS Simulator — PS Launcher Simulator',
          url: `${SITE_ORIGIN}/`,
          applicationCategory: 'EntertainmentApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript. Works in modern desktop and mobile browsers.',
          image: DEFAULT_OG_IMAGE,
          description:
            'Independent browser-based PS Launcher Simulator featuring PS5, PS4, PS3, PS2, and PS1 visual themes, Xbox and DualSense controller navigation, and 25 PS5 game detail pages with Remote Play streaming setup guides.',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
      ],
    },
  };
}

export function buildConsoleMeta(hub, gameCount) {
  const canonical = `${SITE_ORIGIN}${hub.path}`;
  const image = absUrl(hub.image);
  const title = hub.title;
  const description = clampDescription(hub.description);
  const breadcrumbs = [
    { name: 'Home', url: `${SITE_ORIGIN}/` },
    { name: hub.shortLabel === 'Launchers' ? 'Launchers' : `${hub.shortLabel} Simulator`, url: canonical },
  ];

  return {
    path: hub.path,
    canonical,
    title,
    description,
    ogType: 'website',
    image,
    imageAlt: hub.imageAlt,
    h1: hub.h1,
    robots: 'index, follow, max-image-preview:large',
    breadcrumbs,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${canonical}#webpage`,
          name: hub.h1,
          url: canonical,
          description,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: image,
          },
          about: {
            '@type': 'Thing',
            name: hub.name,
          },
          ...(hub.key === 'ps5' ? { numberOfItems: gameCount } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: crumb.url,
          })),
        },
      ],
    },
  };
}

export function buildGameMeta(game, slug) {
  const platformUpper = String(game.platform || 'ps5').toUpperCase();
  const consolePath = `/${slugify(game.platform || 'ps5') || 'ps5'}`;
  const canonical = `${SITE_ORIGIN}/game/${slug}`;
  const cover = game.fastArt?.cover || game.fastArt?.card || game.fastArt?.hero || '/media/ps5theme/ps5-preview.png';
  const hero = game.fastArt?.hero || cover;
  const image = absUrl(hero);
  const fullTitle = `${game.name} — ${platformUpper} Simulator & Guide | PS Simulator`;
  const midTitle = `${game.name} — ${platformUpper} Guide | PS Simulator`;
  const shortTitle = `${game.name} (${platformUpper}) | PS Simulator`;
  const title =
    fullTitle.length <= 60
      ? fullTitle
      : midTitle.length <= 60
        ? midTitle
        : shortTitle.length <= 60
          ? shortTitle
          : `${game.name} | PS Simulator`;

  const longDesc = `Preview ${game.name} on ${platformUpper} in PS Launcher Simulator. Controller & keyboard navigation, high-res artwork, and Remote Play setup guide.`;
  const compactDesc = `Preview ${game.name} on ${platformUpper} with controller navigation, HD artwork, and Remote Play setup in PS Launcher Simulator.`;
  const shortDesc = `Preview ${game.name} on ${platformUpper} with controller support, HD artwork, and setup guide.`;
  const description =
    longDesc.length <= 160
      ? longDesc
      : compactDesc.length <= 160
        ? compactDesc
        : clampDescription(shortDesc, 160);
  const breadcrumbs = [
    { name: 'Home', url: `${SITE_ORIGIN}/` },
    { name: platformUpper, url: `${SITE_ORIGIN}${consolePath}` },
    { name: game.name, url: canonical },
  ];

  const videoGameSchema = {
    '@type': 'VideoGame',
    '@id': `${canonical}#game`,
    name: game.name,
    url: canonical,
    image: absUrl(cover),
    gamePlatform: platformUpper === 'PS5' ? 'PlayStation 5' : platformUpper,
    applicationCategory: 'Game',
    operatingSystem: 'Web browser (launcher UI preview & Remote Play guide)',
    description: clampDescription(
      game.meta?.description
        ? `${game.name} on ${platformUpper} in PS Simulator. ${game.meta.description}`
        : description,
      260
    ),
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
  };

  return {
    path: `/game/${slug}`,
    slug,
    consolePath,
    platform: game.platform || 'ps5',
    platformLabel: platformUpper,
    canonical,
    title,
    description,
    ogType: 'article',
    image,
    imageAlt: `${game.name} hero artwork on ${platformUpper} inside PS Simulator`,
    h1: `${game.name} — ${platformUpper} Simulator & Guide`,
    robots: 'index, follow, max-image-preview:large',
    breadcrumbs,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        videoGameSchema,
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonical}#breadcrumb`,
          itemListElement: breadcrumbs.map((crumb, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: crumb.name,
            item: crumb.url,
          })),
        },
      ],
    },
  };
}

export function buildNotFoundMeta(badPath) {
  const canonical = `${SITE_ORIGIN}${badPath || '/'}`;
  return {
    path: badPath || '/404',
    canonical,
    title: 'Page Not Found | PS Launcher Simulator',
    description:
      'The requested game or console page could not be found. Browse the PS5, PS4, PS3, Xbox, and launcher theme hubs on PS Launcher Simulator.',
    ogType: 'website',
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
    h1: 'Page Not Found',
    robots: 'noindex, follow',
    isNotFound: true,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Page Not Found | PS Simulator',
          url: canonical,
        },
      ],
    },
  };
}

export function buildRoutesData(catalog, lastmod) {
  const usedSlugs = new Set();
  const games = catalog
    .filter(item => item && item.id && item.name && !item.hidden)
    .map((game, index) => {
      const slug = buildGameSlug(game, usedSlugs);
      const meta = buildGameMeta(game, slug);
      return {
        id: game.id,
        slug,
        name: game.name,
        platform: game.platform || 'ps5',
        platformLabel: String(game.platform || 'ps5').toUpperCase(),
        favorite: Boolean(game.favorite),
        rank: index,
        cover: game.fastArt?.cover || game.fastArt?.card || '/media/ps5theme/ps5-preview.png',
        card: game.fastArt?.card || game.fastArt?.cover || '/media/ps5theme/ps5-preview.png',
        hero: game.fastArt?.hero || game.fastArt?.cover || '/media/ps5theme/ps5-preview.png',
        logo: game.fastArt?.logo || null,
        sourceDescription: game.meta?.description || '',
        guideOnly: Boolean(game.guideOnly),
        meta,
      };
    });

  const consoles = CONSOLE_HUBS.map(hub => ({
    ...hub,
    gameCount: hub.key === 'ps5' ? games.length : 0,
    meta: buildConsoleMeta(hub, games.length),
  }));

  return {
    siteOrigin: SITE_ORIGIN,
    siteName: SITE_NAME,
    lastmod,
    home: buildHomeMeta(),
    consoles,
    themes: BUILTIN_THEMES,
    games,
  };
}

export function renderMetaHead(meta) {
  const json = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    ...(meta.isNotFound ? [] : [`<link rel="canonical" href="${escapeHtml(meta.canonical)}">`]),
    `<meta name="robots" content="${escapeHtml(meta.robots || 'index, follow, max-image-preview:large')}">`,
    `<meta name="description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType || 'website')}">`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}">`,
    `<meta property="og:image" content="${escapeHtml(meta.image || DEFAULT_OG_IMAGE)}">`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.imageAlt || DEFAULT_OG_IMAGE_ALT)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(meta.image || DEFAULT_OG_IMAGE)}">`,
    `<meta name="twitter:image:alt" content="${escapeHtml(meta.imageAlt || DEFAULT_OG_IMAGE_ALT)}">`,
    `<script id="ps-seo-jsonld" type="application/ld+json">${json}</script>`,
  ].join('\n  ');
}

export function renderSsrContent(routeData, routeInfo) {
  if (!routeInfo || routeInfo.kind === 'home') {
    const links = routeData.consoles
      .map(c => `<a href="${escapeHtml(c.path)}">${escapeHtml(c.h1)}</a>`)
      .join(' · ');
    const topGames = routeData.games
      .slice(0, 8)
      .map(g => `<li><a href="/game/${escapeHtml(g.slug)}">${escapeHtml(g.name)} (${escapeHtml(g.platformLabel)})</a></li>`)
      .join('');
    return `<section class="seo-ssr-fallback" aria-label="PS Simulator site index">
      <p>${escapeHtml(routeData.home.description)}</p>
      <nav aria-label="Console hubs">${links}</nav>
      <h2>Featured PS5 Games</h2>
      <ul>${topGames}</ul>
    </section>`;
  }

  if (routeInfo.kind === 'console') {
    const hub = routeInfo.console;
    const otherConsoles = routeData.consoles
      .filter(c => c.key !== hub.key)
      .map(c => `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.name)}</a></li>`)
      .join('');
    const gameList = routeData.games
      .slice(0, hub.key === 'ps5' ? routeData.games.length : 8)
      .map(
        g =>
          `<li><a href="/game/${escapeHtml(g.slug)}">${escapeHtml(g.name)} — ${escapeHtml(g.platformLabel)}</a></li>`
      )
      .join('');
    return `<article class="seo-ssr-fallback">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>${escapeHtml(hub.shortLabel)}</span></nav>
      <h1>${escapeHtml(hub.h1)}</h1>
      <p>${escapeHtml(hub.intro)}</p>
      <h2>${hub.key === 'ps5' ? 'All PS5 Games in Catalog' : 'Featured Catalog Highlights'}</h2>
      <ul>${gameList}</ul>
      <h2>Other Consoles &amp; Launchers</h2>
      <ul>${otherConsoles}</ul>
    </article>`;
  }

  if (routeInfo.kind === 'game') {
    const game = routeInfo.game;
    const total = routeData.games.length;
    const idx = Math.max(0, routeData.games.findIndex(g => g.slug === game.slug));
    const related = [];
    for (let step = 1; step < total && related.length < 6; step += 1) {
      related.push(routeData.games[(idx + step) % total]);
    }
    const relatedHtml = related
      .map(g => `<li><a href="/game/${escapeHtml(g.slug)}">${escapeHtml(g.name)}</a></li>`)
      .join('');
    const otherConsoles = routeData.consoles
      .map(c => `<li><a href="${escapeHtml(c.path)}">${escapeHtml(c.shortLabel)} Hub</a></li>`)
      .join('');
    return `<article class="seo-ssr-fallback">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/ps5">${escapeHtml(game.platformLabel)}</a> &rsaquo; <span>${escapeHtml(game.name)}</span></nav>
      <h1>${escapeHtml(game.meta.h1)}</h1>
      <p>${escapeHtml(game.meta.description)}</p>
      <img src="${escapeHtml(game.cover)}" alt="${escapeHtml(game.name)} cover art on ${escapeHtml(game.platformLabel)}" width="320" height="320">
      <h2>Related Games on ${escapeHtml(game.platformLabel)}</h2>
      <ul>${relatedHtml}</ul>
      <h2>Other Consoles (PS4, PS3, Xbox, PS5)</h2>
      <ul>${otherConsoles}</ul>
    </article>`;
  }

  return `<article class="seo-ssr-fallback">
    <h1>Page Not Found</h1>
    <p>Return to <a href="/">PS Simulator</a> or explore <a href="/ps5">PS5</a>, <a href="/ps4">PS4</a>, <a href="/ps3">PS3</a>, <a href="/xbox">Xbox</a>, and <a href="/launchers">all launcher themes</a>.</p>
  </article>`;
}
