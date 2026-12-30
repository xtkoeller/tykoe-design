// ============================================================
// TYKOE.COM — Curated Archive Engine (v3)
// Zero-CLS masonry, pausable MP4 motion, YouTube reel controls,
// native <dialog> lightbox, and visually audited catalog
// ============================================================

const CLOUD_NAME = 'dydqxus0f';

// Optional Google Analytics 4 Measurement ID (e.g., 'G-XXXXXXXXXX').
// Leave empty until you paste your GA4 ID — zero requests are sent when empty.
const GA4_MEASUREMENT_ID = 'G-115GXFRHGG';

function initAnalytics() {
  if (!GA4_MEASUREMENT_ID) return;
  if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_MEASUREMENT_ID)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA4_MEASUREMENT_ID);
}

const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const CATEGORIES = [
  { id: 'ALL', label: 'All' },
  { id: 'MOTION', label: 'Motion' },
  { id: 'BRAND', label: 'Brand & Design' },
  { id: 'ILLUSTRATION', label: 'Illustration' },
  { id: 'ART3D', label: '3D & Art' },
  { id: 'AI', label: 'AI & Interactive' },
];

const CATEGORY_LABEL_MAP = CATEGORIES.reduce((acc, c) => {
  acc[c.id] = c.label;
  return acc;
}, {});

function createSlug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

function getMediaUrl(project) {
  if (project.localPath) return project.localPath;
  if (project.isMp4Video) {
    return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/q_auto/${project.file}`;
  }
  if (project.isGifMp4) {
    return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_mp4,q_auto/${project.file}`;
  }
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_auto/${project.file}`;
}

function getPosterUrl(project) {
  if (project.poster) return project.poster;
  if (project.isMp4Video) {
    const base = project.file.replace(/\.(mp4|webm)$/i, '.jpg');
    const offset = project.posterOffset || 'so_8';
    return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/${offset},f_auto,q_auto/${base}`;
  }
  if (project.isGifMp4) {
    // Use animated-source frame 0/1 as crisp static poster
    const base = project.file.replace(/\.gif$/i, '.jpg');
    const offset = project.posterOffset || 'so_0';
    return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${offset},f_auto,q_auto/${base}`;
  }
  return '';
}

function isVideoProject(project) {
  return Boolean(project.isMp4Video || project.isGifMp4);
}

// ============================================================
// VISUALLY AUDITED PROJECT CATALOG
// Every title, category, medium, caption, and aspect ratio
// verified against the actual artwork and tykoe_dims.json
// ============================================================
const PROJECTS = [
  // --- AI & INTERACTIVE + FEATURED COMMERCIAL ---
  {
    id: 'edgecase',
    title: 'Edgecase — Platform Fighter',
    category: 'AI',
    tags: ['ART3D'],
    localPath: 'site-assets/edgecase-gameplay-poster.jpg',
    w: 960, h: 540,
    medium: 'Game Dev • AI Engineering • 3D',
    link: '/edgecase/',
    linkLabel: 'Play / Info — Edgecase',
    desc: 'Solo-directed 2–6 player PC platform fighter for Windows & Linux featuring 9 stylized fighters, online lobbies, smart CPU bots, and 8 arenas—built with AI-assisted engineering workflows.',
    highlights: [
      'Directed 3D fighter modeling, 8 dynamic arenas & VFX in Blender',
      '2–6 player online lobbies, smart CPU bots & controller support',
      'Built end-to-end with AI-assisted engineering & automated Win/Linux CI builds',
    ],
    gallery: [
      { type: 'video', src: 'site-assets/edgecase-gameplay.mp4', poster: 'site-assets/edgecase-gameplay-poster.jpg', label: 'Gameplay', caption: 'Live multiplayer combat capture: neon arena clashes, item pickups, and K.O. finishes.' },
      { type: 'image', src: 'edgecase/og-edgecase.jpg', label: 'Key Art', caption: 'Key promotional art for Edgecase Open Beta.' },
      { type: 'image', src: 'edgecase/hero-starship.jpg', label: 'Starship', caption: 'Starship Cruiser floating stage environment and combat lighting.' },
      { type: 'image', src: 'edgecase/fighter-fluxo.webp', label: '3D Fighters', caption: 'Modular stylized 3D fighter lineup modeled and lit in Blender.' },
      { type: 'image', src: 'edgecase/shot-neon.jpg', label: 'Neon Stage', caption: 'In-game Neon stage silhouette and visual effects study.' },
    ],
  },
  {
    id: 'kabit',
    title: 'Kabit - Prediction-Market Cockpit',
    category: 'AI',
    localPath: 'kabit/hero-loop-poster.jpg',
    w: 1600, h: 900,
    medium: 'Full-Stack UI • Python / React • Multi-Agent Build',
    link: '/kabit/',
    linkLabel: 'Case Study - Kabit',
    desc: 'Real-time, full-stack prediction-market cockpit engineered in Python/FastAPI and React/TypeScript for fast-moving Kalshi and Polymarket contracts. Public captures run in simulated paper mode.',
    highlights: [
      'Zero-CLS slot architecture keeping live clocks, ladders, and Co-Pilot dock locked',
      'Custom financial canvas with de-collided expiration markers and tabular numerals',
      'Directed with Antigravity and automated visual verification',
    ],
    gallery: [
      { type: 'video', src: 'kabit/hero-loop.mp4', poster: 'kabit/hero-loop-poster.jpg', label: 'Lifecycle', caption: '12.5-second simulated paper-mode loop showing streaming quotes, Dip-Maker staging, Barbell trim, and non-blocking Co-Pilot confirmations.' },
      { type: 'image', src: 'kabit/01-cockpit-main.webp', label: 'Cockpit', caption: 'Main dark-mode crypto cockpit in calm Watching mode with seven strikes visible above the fold.' },
      { type: 'image', src: 'kabit/02-position-exit.webp', label: 'Barbell Exit', caption: 'Active simulated paper-mode position with locked Barbell profit and live Dip-Maker controls.' },
      { type: 'image', src: 'kabit/03-shadow-lab.webp', label: 'Shadow Lab', caption: 'Multi-league live sports desk and 6-profile comparative Shadow Lab sharing the same token system.' },
      { type: 'image', src: 'kabit/04-detail-closeup.webp', label: 'Detail', caption: 'High-DPI close-up highlighting tabular numerals, Co-Pilot Brain panel, and Dip-Maker micro-controls.' },
      { type: 'iframe', src: 'site-assets/kabit-sim.html?v=2', label: 'Live Sandbox', caption: 'Simplified interactive browser sandbox running 100% synthetic paper-mode data.' },
    ],
  },
  {
    id: 'dayton-dj',
    title: 'Dayton Mobile DJ — Brand Identity',
    category: 'BRAND',
    localPath: 'site-assets/dayton-mobile-dj-logosheet.webp',
    w: 1920, h: 1080,
    medium: 'Brand Identity & Color Architecture',
    desc: 'Visual identity guidelines specifying HEX, RGB, and CMYK color palettes, solid and outline badge lockups across light/dark grounds, and colorway previews.',
    gallery: [
      { type: 'image', src: 'site-assets/dayton-mobile-dj-logosheet.webp', label: 'Brand Sheet', caption: 'Color architecture specifying Warmnote, Bleu de Brique, Aquatude, and Soundsand in HEX/RGB/CMYK plus light/dark lockups.' },
      { type: 'video', src: 'https://res.cloudinary.com/dydqxus0f/image/upload/f_mp4,q_auto/dayton-mobile-dj_xfz5oz.gif', poster: 'https://res.cloudinary.com/dydqxus0f/image/upload/so_0,f_auto,q_auto/dayton-mobile-dj_xfz5oz.jpg', label: 'Color Lockups', caption: 'Cycling preview testing legibility and contrast of the Dayton Mobile DJ badge across core brand color pairings.' },
    ],
  },
  {
    id: 'sally-diner',
    title: "I'll have what she's havin!",
    category: 'ILLUSTRATION',
    localPath: 'site-assets/sally-diner.webp',
    w: 1080, h: 1920,
    medium: 'Digital Painting • Caricature',
    desc: "Caricaturized digital painting of Sally (Meg Ryan) from the iconic diner scene in When Harry Met Sally, pairing expressive brushwork with bold geometric framing.",
  },

  // --- MOTION ---
  {
    id: 'staind-logo',
    title: 'Staind — Logo Animation',
    category: 'MOTION',
    tags: ['BRAND'],
    localPath: 'site-assets/staind-logo.mp4',
    poster: 'site-assets/staind-logo-poster.jpg',
    isMp4Video: true,
    w: 960, h: 540,
    medium: 'Logo Animation • Staind',
    desc: 'Animated brush-stroke band logo reveal created for multi-platinum rock band Staind.',
  },
  {
    id: 'almonds',
    title: 'Almonds',
    category: 'MOTION',
    file: 'almonds_cn4acj.mp4',
    isMp4Video: true,
    posterOffset: 'so_10',
    w: 720, h: 480,
    medium: 'Animated Short Film',
    desc: 'One-shot short film animated end-to-end with continuous pacing and motion flow.',
  },
  {
    id: 'smile-portal',
    title: 'Smile Portal',
    category: 'MOTION',
    tags: ['BRAND'],
    file: 'smile-portal_auvlou.gif',
    isGifMp4: true,
    w: 720, h: 1280,
    medium: 'Motion Graphics • SmileDirectClub',
    desc: 'Vertical before-and-after portal transition animated in After Effects for SmileDirectClub social and retail campaigns.',
  },
  {
    id: 'smile-loop',
    title: 'Smile Loop',
    category: 'MOTION',
    tags: ['BRAND'],
    file: 'smile-gif_gwnwau.gif',
    isGifMp4: true,
    w: 1280, h: 720,
    medium: 'Motion Graphics • SmileDirectClub',
    desc: 'Geometric color-blocked pop-art motion loop created for SmileDirectClub brand channels.',
  },
  {
    id: 'start-today',
    title: 'Start Today',
    category: 'MOTION',
    file: 'start-today_ars6dh.gif',
    isGifMp4: true,
    w: 400, h: 400,
    medium: 'Kinetic Typography',
    desc: 'Looping kinetic type study built in After Effects for high-impact social and digital display legibility.',
  },
  {
    id: 'water',
    title: 'Water',
    category: 'MOTION',
    file: 'water_ywwq6p.gif',
    isGifMp4: true,
    lightBg: true,
    w: 750, h: 750,
    medium: 'Kinetic Lettering',
    desc: 'Calligraphic brush lettering animation spelling "WATER" over layered geometric blue planes.',
  },
  {
    id: 'manual-override',
    title: 'Manual Override',
    category: 'MOTION',
    file: 'IMG_4106_vszt7u.gif',
    isGifMp4: true,
    w: 1080, h: 1080,
    medium: 'Frame-by-Frame Animation',
    desc: 'Hand-drawn looping skeletal hand animation on black.',
  },
  {
    id: 'die-of-cancer',
    title: 'Die of Cancer',
    category: 'MOTION',
    file: 'die-of-cancer_sto8c5.gif',
    isGifMp4: true,
    w: 400, h: 300,
    medium: 'Rotoscope Animation • Almonds',
    desc: 'Hand-drawn glowing neon line animation rotoscoped directly over live-action video, excerpted from the Almonds short film.',
  },
  {
    id: 'loch-doubt',
    title: 'Loch Doubt',
    category: 'MOTION',
    file: 'loch-doubt-title_001_rzdapq.gif',
    isGifMp4: true,
    posterOffset: 'so_1',
    w: 720, h: 405,
    medium: 'Title Sequence',
    desc: 'Atmospheric animated title card created for an independent film project.',
  },
  {
    id: 'yin-yang',
    title: 'Yin & Yang',
    category: 'MOTION',
    file: 'yin-yang_eitv9v.gif',
    isGifMp4: true,
    w: 600, h: 760,
    medium: 'Motion Graphics',
    desc: 'Looping geometric wave and eye/yin-yang emblem animation in coral, blue, and obsidian.',
  },

  // --- BRAND & DESIGN ---
  {
    id: 'danger-matches',
    title: 'Danger Matches',
    category: 'BRAND',
    file: 'danger-matches_kcohfs.jpg',
    w: 4032, h: 3024,
    medium: 'Packaging Design & Print',
    desc: 'Printed physical matchbox run for Remy Brand Ltd. featuring custom vintage-inspired monochrome illustration and typography.',
  },
  {
    id: 'synchro',
    title: 'Synchro',
    category: 'BRAND',
    file: 'synchro_dicpkh.jpg',
    w: 2048, h: 2048,
    medium: 'Poster Design & Print',
    desc: 'Symmetrical print event poster ("Echo Deep / Join Today") photographed in hand to show physical scale and color punch.',
  },
  {
    id: 'collab-mural',
    title: 'Collab LA Mural',
    category: 'BRAND',
    file: 'collab-mural_kl2if8.jpg',
    w: 2048, h: 1536,
    medium: 'Environmental Graphics • Collab',
    desc: 'Hand-painted full-wall brand mural at Collab\'s Los Angeles headquarters celebrating the studio\'s creative team and culture.',
  },
  {
    id: 'smileshop',
    title: 'SmileShop',
    category: 'BRAND',
    tags: ['ILLUSTRATION'],
    file: 'smileshop-bg_a3xalw.jpg',
    w: 1080, h: 1920,
    medium: 'Retail Brand Illustration • SmileDirectClub',
    desc: 'Stylized urban storefront illustration created for SmileDirectClub\'s SmileShop retail brand world.',
  },
  {
    id: 'made-man',
    title: 'Made Man',
    category: 'BRAND',
    file: 'made-man_rzsiyu.webp',
    w: 752, h: 564,
    lightBg: true,
    medium: 'Brand Identity System',
    desc: 'Four-panel logo lockup sheet ("Gentlemen Welcome") pairing circular crest and horizontal wordmark across light and dark grounds.',
  },
  {
    id: 'eklund-aviation',
    title: 'Eklund Aviation',
    category: 'BRAND',
    file: 'eklund-aviation_y4qikz.png',
    w: 750, h: 750,
    medium: 'Logo & Identity',
    desc: 'Aviation emblem combining heritage wings, compass geometry, propeller detail, and display serif type in gold on deep navy.',
  },
  {
    id: 'open-roads',
    title: 'Open Roads',
    category: 'BRAND',
    file: 'open-roads_bqhh76.webp',
    w: 752, h: 564,
    medium: 'Badge & Emblem Design',
    desc: 'Hand-lettered outdoor lifestyle emblem designed to sit cleanly over atmospheric photography and merch.',
  },
  {
    id: 'create-better',
    title: 'Create Better',
    category: 'BRAND',
    file: 'create-better_cpb6na.jpg',
    w: 750, h: 750,
    medium: 'Expressive Lettering',
    desc: 'Hand-brushed motivational lettering study with subtle chromatic aberration over a soft cyan-warm gradient.',
  },
  {
    id: 'marc-tim-ferriss',
    title: 'The Tim Ferriss Show — Marc Andreessen',
    category: 'BRAND',
    tags: ['ILLUSTRATION'],
    file: 'marc_kxqpvt.jpg',
    w: 1660, h: 1024,
    medium: 'Editorial Artwork • Podcast Feature',
    desc: 'Commissioned portrait artwork for the Marc Andreessen episode of The Tim Ferriss Show.',
  },

  // --- 3D & ART ---
  {
    id: 'abyss-between',
    title: 'The Abyss Between',
    category: 'ART3D',
    file: 'abyss-between_cndtwf.webp',
    w: 1080, h: 1350,
    medium: '3D Render • Redshift',
    desc: 'Isometric 3D composition rendered in Redshift contrasting a dark rift against cool blue and warm coral lighting.',
  },
  {
    id: 'be-not-afraid',
    title: 'Be Not Afraid',
    category: 'ART3D',
    file: 'be-not-afraid_001_qvrkco.jpg',
    w: 1080, h: 1350,
    medium: '3D / Photo Composite',
    desc: 'Glowing crimson neon typography composited into a twilight pine forest clearing.',
  },
  {
    id: 'millertov',
    title: 'Millertov',
    category: 'ART3D',
    file: 'millertov_001_bblfvk.jpg',
    w: 1080, h: 1920,
    medium: 'Mixed Media Art',
    desc: 'Winged flaming bottle illustration centered over a concentric geometric maze in magenta and gold.',
  },
  {
    id: 'eye-grenade',
    title: 'Eye Grenade',
    category: 'ART3D',
    file: 'IMG_0039_ro7pll.png',
    w: 1454, h: 2682,
    medium: 'Experimental Illustration',
    desc: 'Stylized grenade and winged-eye motif layered over a vibrant violet-and-blue painterly field.',
  },
  {
    id: 'tk-35',
    title: 'TK-35',
    category: 'ART3D',
    file: 'tk-35_004_jddfss.jpg',
    w: 1080, h: 1350,
    medium: 'Mixed-Media Self-Portrait',
    desc: 'Split-medium self-portrait combining high-contrast monochrome shading with clean white contour line art.',
  },
  {
    id: 'whadupa',
    title: 'Whadupa',
    category: 'ART3D',
    file: 'whadupa_001_s0q0ky.jpg',
    w: 1080, h: 1920,
    medium: 'Graffiti & Graphic Study',
    desc: 'Stacked custom wildstyle lettering graphics framed over vibrant teal-and-coral gradients.',
  },

  // --- ILLUSTRATION ---
  {
    id: 'haus',
    title: 'Haus',
    category: 'ILLUSTRATION',
    file: 'haus_l3lyqs.webp',
    w: 1941, h: 3000,
    medium: 'Poster Illustration',
    desc: 'Playful hand-drawn poster illustration packed with expressive red characters climbing and partying inside a sketched blue house.',
  },
  {
    id: 'bill-murray',
    title: 'Bill Murray',
    category: 'ILLUSTRATION',
    file: 'bill-murray1_x7cfop.webp',
    w: 1080, h: 1350,
    medium: 'Digital Portrait',
    desc: 'Vibrant neon-highlighted editorial portrait illustration of Bill Murray.',
  },
  {
    id: 'gus-fring',
    title: 'Gus Fring',
    category: 'ILLUSTRATION',
    file: 'gus-fring-2_sebw8v.jpg',
    w: 1080, h: 1620,
    medium: 'Character Portrait',
    desc: 'Split-face painterly portrait tribute to Breaking Bad\'s Gus Fring.',
  },
  {
    id: 'kramer',
    title: 'Kramer',
    category: 'ILLUSTRATION',
    file: 'kramer-smoking_001_pwe1eo.jpg',
    w: 2700, h: 4050,
    medium: 'Digital Portrait',
    desc: 'Stylized geometric-brush portrait of Cosmo Kramer lighting a cigar.',
  },
  {
    id: 'george-carlin',
    title: 'George Carlin',
    category: 'ILLUSTRATION',
    file: 'carlin-2_sntssj.jpg',
    w: 1080, h: 1620,
    medium: 'Digital Portrait',
    desc: 'Expressive tribute portrait of stand-up legend George Carlin with subtle floating crown accent.',
  },
  {
    id: 'baby-hairs',
    title: 'Baby Hairs',
    category: 'ILLUSTRATION',
    file: 'baby-hairs_tlalg3.jpg',
    w: 3300, h: 5100,
    medium: 'Editorial Portraiture',
    desc: 'Textured portrait study in warm highlights over a sharp chartreuse backdrop.',
  },
  {
    id: 'zuu',
    title: 'Zuu',
    category: 'ILLUSTRATION',
    file: 'zuu_jctede.jpg',
    w: 1101, h: 1486,
    medium: 'Pet Portraiture',
    desc: 'Painterly border collie portrait with loose brushwork over deep crimson tones.',
  },
  {
    id: 'alexei',
    title: 'Alexei',
    category: 'ILLUSTRATION',
    file: 'smirnoff-alexei1_w1gviu.jpg',
    w: 750, h: 750,
    medium: 'Character Painting',
    desc: 'Loose impasto-style portrait of Alexei from Stranger Things with his cherry Slurpee.',
  },
  {
    id: 'remy-neon',
    title: 'Remy - Neon Illustration',
    category: 'ILLUSTRATION',
    localPath: 'site-assets/remy-neon.webp',
    w: 1920, h: 1107,
    medium: 'Character Illustration',
    desc: 'Custom neon character illustration set against a glowing nighttime facade.',
  },
  {
    id: 'remy-shiftin',
    title: 'Remy Shiftin',
    category: 'ILLUSTRATION',
    file: 'REMY-SHIFTIN_001_gsh02p.jpg',
    w: 1229, h: 1920,
    medium: 'Character Illustration',
    desc: 'High-contrast cartoon mascot illustration with bold crimson and electric-blue rim lighting.',
  },
  {
    id: 'remy-sunset',
    title: 'Remy Sunset',
    category: 'ILLUSTRATION',
    file: 'remy-sunset_001_qlyhz3.jpg',
    w: 2160, h: 3840,
    medium: 'Character Scene',
    desc: 'Atmospheric evening character illustration bathed in deep indigo skies and warm sunset glow.',
  },
  {
    id: 'cosmonaut',
    title: 'Cosmonaut',
    category: 'ILLUSTRATION',
    file: 'cosmonaut_gordwu.jpg',
    w: 1080, h: 1349,
    medium: 'Poster Illustration',
    desc: 'Retro-futurist illustrated poster depicting a giant hand launching an astronaut into starlight.',
  },
  {
    id: 'in-da-matrix',
    title: 'In Da Matrix',
    category: 'ILLUSTRATION',
    file: 'in-da-matrix_v0wsqk.webp',
    w: 1080, h: 1350,
    lightBg: true,
    medium: 'Surreal Illustration',
    desc: 'Symmetrical character illustration blending vibrant mask geometry, checkerboard perspective, and floating hands.',
  },
  {
    id: 'nemesis',
    title: 'Nemesis',
    category: 'ILLUSTRATION',
    file: 'nemesis-2_k2qcjz.jpg',
    w: 1080, h: 1669,
    lightBg: true,
    medium: 'Character Illustration',
    desc: 'Surreal dual-figure illustration pairing a sharp-toothed fox spirit with a neon-lit humanoid figure.',
  },
  {
    id: 'paradise-tanager',
    title: 'Paradise Tanager',
    category: 'ILLUSTRATION',
    file: 'paradise-tanager_jyxzvh.jpg',
    w: 750, h: 1159,
    lightBg: true,
    medium: 'Vector Illustration',
    desc: 'Crisp geometric bird illustration celebrating the layered plumage of the paradise tanager.',
  },
  {
    id: 'dynoflower',
    title: 'Dynoflower',
    category: 'ILLUSTRATION',
    file: 'dynoflower_001_kwreot.jpg',
    w: 1080, h: 1920,
    medium: 'Editorial Illustration',
    desc: 'Stylized dynamite stick wrapped in a blooming flower over concentric teal rings.',
  },
  {
    id: 'inside-the-beast',
    title: 'Inside The Beast',
    category: 'ILLUSTRATION',
    file: 'inside-the-beast_cvbfyx.webp',
    w: 1080, h: 1350,
    lightBg: true,
    medium: 'Surreal Illustration',
    desc: 'Symmetrical horned-figure composition layering psychedelic color waves and geometric linework.',
  },
  {
    id: 'in-my-head',
    title: 'In My Head',
    category: 'ILLUSTRATION',
    file: 'in-my-head_yvyfjz.webp',
    w: 2160, h: 2700,
    lightBg: true,
    medium: 'Editorial Illustration',
    desc: 'Split-aperture portrait illustration revealing layered purples, feathers, and stylized eyes.',
  },
  {
    id: 'im-clear',
    title: 'I\'m Clear',
    category: 'ILLUSTRATION',
    file: 'im-clear-1080_xwue7l.webp',
    w: 1080, h: 1350,
    lightBg: true,
    medium: 'Graphic Illustration',
    desc: 'Neon-gradient skull motif framed by skeletal hands and metallic blades.',
  },
  {
    id: 'gump-boat',
    title: 'Gump Series: Boat',
    category: 'ILLUSTRATION',
    file: 'gump-boat_yafenw.webp',
    w: 1024, h: 1280,
    medium: 'Editorial Series',
    desc: 'Minimalist geometric-frame portrait study from a three-part Forrest Gump tribute series.',
  },
  {
    id: 'gump-nam',
    title: 'Gump Series: Nam',
    category: 'ILLUSTRATION',
    file: 'gump-nam_w2dggg.webp',
    w: 1024, h: 1280,
    medium: 'Editorial Series',
    desc: 'Muted olive-and-gold portrait study from the Forrest Gump series.',
  },
  {
    id: 'gump-left',
    title: 'Gump Series: Left',
    category: 'ILLUSTRATION',
    file: 'gump-left_bf71xq.webp',
    w: 1024, h: 1280,
    medium: 'Editorial Series',
    desc: 'Character study capturing the iconic podium speech from the Forrest Gump series.',
  },
  {
    id: 'pizza-salad',
    title: 'Pizza Studies: Salad',
    category: 'ILLUSTRATION',
    file: 'salad-za_vp1oij.webp',
    w: 752, h: 564,
    lightBg: true,
    medium: 'Food Illustration',
    desc: 'Stylized slice illustration topped with crisp greens, cherry tomatoes, and textured crust.',
  },
  {
    id: 'pizza-veggie',
    title: 'Pizza Studies: Veggie',
    category: 'ILLUSTRATION',
    file: 'veggie-za_pwtd1n.webp',
    w: 752, h: 564,
    lightBg: true,
    medium: 'Food Illustration',
    desc: 'Playful companion slice illustration loaded with mushrooms, peppers, olives, and melting cheese.',
  },
  {
    id: 'dont-think',
    title: 'Don\'t Think Too Much',
    category: 'ILLUSTRATION',
    file: 'dont-think-too-much_kpmset.webp',
    w: 1080, h: 1350,
    lightBg: true,
    medium: 'Editorial Illustration',
    desc: 'Layered abstract portrait balancing fluid color fields with expressive line texture.',
  },
  {
    id: 'if-you-knew-better',
    title: 'If You Knew Better',
    category: 'ILLUSTRATION',
    file: 'if-you-knew-better-2_ret02p.jpg',
    w: 1080, h: 1620,
    lightBg: true,
    medium: 'Abstract Illustration',
    desc: 'Playful cubist profile built from repeating geometric cube patterns and warm orange accents.',
  },
  {
    id: 'no-dawg',
    title: 'No Dawg',
    category: 'ILLUSTRATION',
    file: 'no-dawg_rotr07.jpg',
    w: 750, h: 938,
    medium: 'Apparel & Embroidery',
    desc: 'Custom cartoon dog character design stitched as a miniature embroidered patch on heavyweight fleece.',
  },
  {
    id: 'grandpas-80',
    title: 'Grandpa\'s 80th',
    category: 'ILLUSTRATION',
    file: 'grandpas-80_x615wy.jpg',
    w: 1080, h: 1350,
    lightBg: true,
    medium: 'Commemorative Portrait',
    desc: 'Mixed-media portrait illustration integrating bold stencil "80" numerals for a family milestone.',
  },
  {
    id: 'miami-nexus',
    title: 'Miami University NEXUS Display',
    category: 'BRAND',
    tags: ['ART3D'],
    localPath: 'site-assets/miami-nexus-display.webp',
    w: 1400, h: 1703,
    medium: '3D Spatial Rendering • Ideal Image Inc.',
    desc: 'Photorealistic 3D rendering of a freestanding interactive athletic kiosk featuring powder-coated steel framing, dimensional typography, fabric graphic wings, and an integrated touchscreen bay.',
  },
  {
    id: 'porsche-guide',
    title: 'Porsche Fixture Care & Warranty Guide',
    category: 'BRAND',
    localPath: 'site-assets/porsche-care-guide.webp',
    w: 1200, h: 1553,
    lightBg: true,
    medium: 'Print Collateral & 3D Visualization • Ideal Image Inc.',
    desc: 'Client-facing dealership documentation pairing an architectural hospitality bar render with clean, scannable material-care and warranty typography.',
  },
  {
    id: 'cbs-mycbs',
    title: 'CBS All Access — Mobile Personalization UI',
    category: 'BRAND',
    localPath: 'site-assets/cbs-mycbs.webp',
    w: 640, h: 1136,
    lightBg: true,
    medium: 'UI & Motion Prototyping • CBS Interactive',
    desc: 'Single iOS drag-to-rank show personalization screen ("My CBS") from broader CBS All Access UI design across iOS, Android, web, and set-top devices (PlayStation, Roku), centered on motion-forward interactive prototypes.',
  },
];

// Attach slug + fast lookup map
const PROJECT_MAP = new Map();
PROJECTS.forEach((p) => {
  p.slug = createSlug(p.title);
  PROJECT_MAP.set(p.slug, p);
});

// ============================================================
// YOUTUBE HERO REEL CONTROLLER
// ============================================================
let ytPlayer = null;
let reelPlaying = !prefersReducedMotion;
let reelMuted = true;

function updateReelUI() {
  const playBtn = document.getElementById('reel-play-btn');
  const muteBtn = document.getElementById('reel-mute-btn');
  const statusEl = document.getElementById('reel-status');

  if (playBtn) {
    playBtn.setAttribute('aria-pressed', String(reelPlaying));
    playBtn.textContent = reelPlaying ? '❚❚ Pause Reel' : '▶ Play Reel';
  }
  if (muteBtn) {
    muteBtn.setAttribute('aria-pressed', String(!reelMuted));
    muteBtn.textContent = reelMuted ? '🔇 Sound Off' : '🔊 Sound On';
  }
  if (statusEl) {
    const dotClass = reelPlaying ? 'reel-status-dot' : 'reel-status-dot is-paused';
    const label = reelPlaying ? (reelMuted ? 'Playing • Muted' : 'Playing • Audio On') : 'Paused';
    statusEl.innerHTML = `<span class="${dotClass}" aria-hidden="true"></span>${label}`;
  }
}

function initHeroReel() {
  const iframe = document.getElementById('hero-reel-iframe');
  if (!iframe) return;

  const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
  const playBtn = document.getElementById('reel-play-btn');
  const muteBtn = document.getElementById('reel-mute-btn');
  const statusEl = document.getElementById('reel-status');

  // Avoid YouTube Error 153 on local file:// origins: only enable JS API on HTTP/HTTPS with matching origin
  if (!isHttp) {
    if (playBtn) playBtn.hidden = true;
    if (muteBtn) muteBtn.hidden = true;
    if (statusEl) statusEl.textContent = 'Use player controls above';
    return;
  }

  const originParam = encodeURIComponent(window.location.origin);
  const baseUrl = `https://www.youtube.com/embed/kerkGqqFMq4?enablejsapi=1&origin=${originParam}&autoplay=1&mute=1&loop=1&playlist=kerkGqqFMq4&controls=1&playsinline=1&rel=0&cc_load_policy=0&iv_load_policy=3`;
  if (!iframe.src.includes('enablejsapi=1')) {
    iframe.src = baseUrl;
  }

  updateReelUI();

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (ytPlayer && typeof ytPlayer.getPlayerState === 'function') {
        const state = ytPlayer.getPlayerState();
        if (state === 1) {
          ytPlayer.pauseVideo();
          reelPlaying = false;
        } else {
          ytPlayer.playVideo();
          reelPlaying = true;
        }
        updateReelUI();
      } else {
        // Direct postMessage fallback before API finishes binding
        const cmd = reelPlaying ? 'pauseVideo' : 'playVideo';
        iframe.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: cmd, args: [] }), '*');
        reelPlaying = !reelPlaying;
        updateReelUI();
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (ytPlayer && typeof ytPlayer.isMuted === 'function') {
        if (ytPlayer.isMuted()) {
          ytPlayer.unMute();
          ytPlayer.setVolume(80);
          reelMuted = false;
        } else {
          ytPlayer.mute();
          reelMuted = true;
        }
        updateReelUI();
      } else {
        const cmd = reelMuted ? 'unMute' : 'mute';
        iframe.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: cmd, args: [] }), '*');
        reelMuted = !reelMuted;
        updateReelUI();
      }
    });
  }

  // Load YouTube IFrame API asynchronously
  const disableCaptions = (p) => {
    try {
      p.unloadModule('captions');
      p.unloadModule('cc');
      p.setOption('captions', 'track', {});
      p.setOption('cc', 'track', {});
    } catch {}
  };

  window.onYouTubeIframeAPIReady = () => {
    try {
      ytPlayer = new window.YT.Player('hero-reel-iframe', {
        events: {
          onReady: (e) => {
            disableCaptions(e.target);
            if (prefersReducedMotion) {
              e.target.pauseVideo();
              reelPlaying = false;
            }
            reelMuted = e.target.isMuted();
            updateReelUI();
          },
          onApiChange: (e) => {
            disableCaptions(e.target);
          },
          onStateChange: (e) => {
            // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
            if (e.data === 1) {
              reelPlaying = true;
              disableCaptions(e.target);
            }
            if (e.data === 2 || e.data === 0) reelPlaying = false;
            updateReelUI();
          },
        },
      });
    } catch {
      // Fail gracefully; iframe retains native controls
    }
  };

  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    tag.async = true;
    document.head.appendChild(tag);
  }
}

// ============================================================
// MAIN APP INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initAnalytics();

  // --- Dynamic Year ---
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // --- Spotlight Edgecase & Kabit video Play/Pause toggles ---
  [
    ['spotlight-edgecase-vid', 'spotlight-edgecase-toggle'],
    ['spotlight-kabit-vid', 'spotlight-kabit-toggle'],
  ].forEach(([vidId, toggleId]) => {
    const spotVid = document.getElementById(vidId);
    const spotToggle = document.getElementById(toggleId);
    if (!spotVid || !spotToggle) return;
    if (prefersReducedMotion) {
      spotVid.pause();
      spotToggle.textContent = '▶ Play';
      spotToggle.setAttribute('aria-pressed', 'false');
    }
    spotToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (spotVid.paused) {
        spotVid.play().catch(() => {});
        spotToggle.textContent = '❚❚ Pause';
        spotToggle.setAttribute('aria-pressed', 'true');
      } else {
        spotVid.pause();
        spotToggle.textContent = '▶ Play';
        spotToggle.setAttribute('aria-pressed', 'false');
      }
    });
  });

  // --- Mobile Navigation Drawer ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMenuBtn = document.getElementById('close-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  const closeMobileNav = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.add('translate-x-full');
    mobileMenu.classList.remove('translate-x-0');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
      mobileMenu.classList.add('translate-x-0');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    });
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileNav);
    mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('translate-x-0')) {
        closeMobileNav();
      }
    });
  }

  // --- Copy Email Utility (contact.html) ---
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'xtkoeller@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied ✓';
        setTimeout(() => { copyEmailBtn.textContent = orig; }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // --- Hero Demo Reel Controls ---
  initHeroReel();

  // --- Portfolio Grid & Dialog ---
  const projectGrid = document.getElementById('project-grid');
  const filterBar = document.getElementById('category-filters');
  if (!projectGrid || !filterBar) return;

  let activeCategory = 'ALL';
  let currentColCount = getColCount();
  let visibleList = [...PROJECTS];
  let currentDialogIndex = -1;
  let videoObserver = null;

  function getColCount() {
    if (window.innerWidth >= 1200) return 4;
    if (window.innerWidth >= 768) return 3;
    return 2;
  }

  function matchesCategory(project, cat) {
    if (cat === 'ALL') return true;
    if (project.category === cat) return true;
    return Array.isArray(project.tags) && project.tags.includes(cat);
  }

  function renderFilterBar() {
    filterBar.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const count = cat.id === 'ALL'
        ? PROJECTS.length
        : PROJECTS.filter((p) => matchesCategory(p, cat.id)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn' + (cat.id === activeCategory ? ' is-active' : '');
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', String(cat.id === activeCategory));
      btn.innerHTML = `${cat.label}<span class="filter-count">${count}</span>`;
      btn.addEventListener('click', () => {
        if (cat.id === activeCategory) return;
        activeCategory = cat.id;
        updateFilterHash(cat.id);
        renderFilterBar();
        renderGrid();
      });
      filterBar.appendChild(btn);
    });
  }

  function updateFilterHash(cat) {
    if (cat === 'ALL') {
      history.replaceState(null, '', window.location.pathname);
    } else {
      history.replaceState(null, '', `#${cat.toLowerCase()}`);
    }
  }

  function setupVideoObserver() {
    if (videoObserver) videoObserver.disconnect();
    if (!('IntersectionObserver' in window)) return;

    videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        const userPaused = video.dataset.userPaused === 'true';
        if (entry.isIntersecting && !userPaused && !prefersReducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 });
  }

  function updateCardToggleButton(btn, isPaused) {
    btn.classList.toggle('is-paused', isPaused);
    btn.setAttribute('aria-pressed', String(!isPaused));
    btn.setAttribute('aria-label', isPaused ? 'Play video loop' : 'Pause video loop');
    btn.textContent = isPaused ? '▶ Play' : '❚❚ Pause';
  }

  function createProjectCard(project) {
    const isVid = isVideoProject(project);
    const src = getMediaUrl(project);
    const poster = getPosterUrl(project);
    const catLabel = CATEGORY_LABEL_MAP[project.category] || project.category;

    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.slug = project.slug;

    const lightClass = project.lightBg ? ' is-light-bg' : '';
    const mediaBoxStyle = `aspect-ratio: ${project.w} / ${project.h};`;

    let innerMediaHTML = '';
    if (isVid) {
      const preload = prefersReducedMotion ? 'metadata' : 'none';
      innerMediaHTML = `
        <span class="media-kind-badge" aria-hidden="true">MP4</span>
        <video
          src="${src}"
          ${poster ? `poster="${poster}"` : ''}
          loop muted playsinline preload="${preload}"
          width="${project.w}" height="${project.h}"
          aria-label="${project.title} motion preview"
        ></video>
      `;
    } else {
      innerMediaHTML = `
        <img
          src="${src}"
          alt="${project.title}"
          width="${project.w}" height="${project.h}"
          loading="lazy" decoding="async"
        />
      `;
    }

    card.innerHTML = `
      <div class="media-box${lightClass}" style="${mediaBoxStyle}">
        <button type="button" class="project-card-open" style="width:100%;height:100%;" aria-label="View ${project.title}">
          ${innerMediaHTML}
        </button>
        ${isVid ? `<button type="button" class="card-video-toggle${prefersReducedMotion ? ' is-paused' : ''}" aria-pressed="${String(!prefersReducedMotion)}" aria-label="${prefersReducedMotion ? 'Play video loop' : 'Pause video loop'}">${prefersReducedMotion ? '▶ Play' : '❚❚ Pause'}</button>` : ''}
      </div>
      <div class="card-meta">
        <button type="button" class="project-card-open" aria-label="Open details for ${project.title}">
          <h3 class="card-title">${project.title}</h3>
          <p class="card-sub">${catLabel}</p>
        </button>
      </div>
    `;

    card.querySelectorAll('.project-card-open').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const idx = visibleList.findIndex((p) => p.slug === project.slug);
        openProjectDialog(idx >= 0 ? idx : 0);
      });
    });

    if (isVid) {
      const video = card.querySelector('video');
      const toggleBtn = card.querySelector('.card-video-toggle');
      if (video && toggleBtn) {
        if (prefersReducedMotion) video.dataset.userPaused = 'true';
        toggleBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (video.paused) {
            video.dataset.userPaused = 'false';
            video.play().catch(() => {});
            updateCardToggleButton(toggleBtn, false);
          } else {
            video.dataset.userPaused = 'true';
            video.pause();
            updateCardToggleButton(toggleBtn, true);
          }
        });
        video.addEventListener('play', () => updateCardToggleButton(toggleBtn, false));
        video.addEventListener('pause', () => updateCardToggleButton(toggleBtn, true));
        if (videoObserver) videoObserver.observe(video);
      }
    }

    return card;
  }

  function renderGrid() {
    setupVideoObserver();
    currentColCount = getColCount();
    visibleList = PROJECTS.filter((p) => matchesCategory(p, activeCategory));

    projectGrid.innerHTML = '';
    const cols = [];
    const colHeights = [];

    for (let i = 0; i < currentColCount; i++) {
      const col = document.createElement('div');
      col.className = 'masonry-col';
      projectGrid.appendChild(col);
      cols.push(col);
      colHeights.push(0);
    }

    // Deterministic shortest-column balancing using exact aspect ratios (zero CLS)
    visibleList.forEach((project) => {
      let shortest = 0;
      for (let i = 1; i < colHeights.length; i++) {
        if (colHeights[i] < colHeights[shortest]) shortest = i;
      }
      cols[shortest].appendChild(createProjectCard(project));
      colHeights[shortest] += (project.h / project.w) + 0.24;
    });
  }

  // Re-layout cleanly only when column count changes across breakpoints
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (getColCount() !== currentColCount) {
        renderGrid();
      }
    }, 150);
  });

  // --- Native <dialog> Lightbox (with Multi-Slide Galleries) ---
  const dialog = document.getElementById('project-dialog');
  const dialogStage = document.getElementById('dialog-stage');
  const dialogImg = document.getElementById('dialog-img');
  const dialogVideo = document.getElementById('dialog-video');
  const dialogIframe = document.getElementById('dialog-iframe');
  const dialogGalleryBar = document.getElementById('dialog-gallery-bar');
  const dialogHighlights = document.getElementById('dialog-highlights');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogCat = document.getElementById('dialog-cat');
  const dialogMedium = document.getElementById('dialog-medium');
  const dialogDesc = document.getElementById('dialog-desc');
  const dialogCounter = document.getElementById('dialog-counter');
  const dialogLink = document.getElementById('dialog-link');
  const dialogClose = document.getElementById('dialog-close');
  const dialogPrev = document.getElementById('dialog-prev');
  const dialogNext = document.getElementById('dialog-next');

  function resetZoom() {
    if (dialogStage) {
      dialogStage.classList.remove('is-zoomed');
      dialogStage.scrollTop = 0;
      dialogStage.scrollLeft = 0;
    }
  }

  function renderSlide(project, slideIdx) {
    const slides = Array.isArray(project.gallery) && project.gallery.length > 0
      ? project.gallery
      : [{
          type: isVideoProject(project) ? 'video' : 'image',
          src: getMediaUrl(project),
          poster: getPosterUrl(project),
          label: project.title,
          caption: project.desc || '',
        }];

    const safeIdx = ((slideIdx % slides.length) + slides.length) % slides.length;
    const slide = slides[safeIdx];

    resetZoom();
    dialogStage.classList.toggle('is-iframe', slide.type === 'iframe');

    // Clear all media slots cleanly
    dialogVideo.pause();
    dialogVideo.hidden = true;
    dialogVideo.src = '';
    dialogImg.hidden = true;
    dialogImg.src = '';
    if (dialogIframe) {
      dialogIframe.hidden = true;
      dialogIframe.src = '';
    }

    if (slide.type === 'video') {
      dialogVideo.hidden = false;
      dialogVideo.src = slide.src;
      if (slide.poster) dialogVideo.poster = slide.poster;
      else dialogVideo.removeAttribute('poster');
      dialogVideo.currentTime = 0;
      if (!prefersReducedMotion) dialogVideo.play().catch(() => {});
    } else if (slide.type === 'iframe' && dialogIframe) {
      dialogIframe.hidden = false;
      dialogIframe.src = slide.src;
      dialogIframe.title = `${project.title} — ${slide.label || 'Interactive Preview'}`;
    } else {
      dialogImg.hidden = false;
      dialogImg.src = slide.src;
      dialogImg.alt = `${project.title} — ${slide.label || ''}`.trim();
    }

    dialogDesc.textContent = slide.caption || project.desc || '';

    // Highlight active gallery pill
    if (dialogGalleryBar && slides.length > 1) {
      dialogGalleryBar.querySelectorAll('.gallery-pill').forEach((pill, i) => {
        const active = i === safeIdx;
        pill.classList.toggle('is-active', active);
        pill.setAttribute('aria-selected', String(active));
      });
    }
  }

  function populateDialog(index, pushHash = true) {
    if (!dialog || visibleList.length === 0) return;
    currentDialogIndex = ((index % visibleList.length) + visibleList.length) % visibleList.length;
    const project = visibleList[currentDialogIndex];

    dialogCounter.textContent = `${String(currentDialogIndex + 1).padStart(2, '0')} / ${String(visibleList.length).padStart(2, '0')}`;
    dialogCat.textContent = CATEGORY_LABEL_MAP[project.category] || project.category;
    dialogTitle.textContent = project.title;
    dialogMedium.textContent = project.medium || '';

    // Highlights list
    if (dialogHighlights) {
      if (Array.isArray(project.highlights) && project.highlights.length > 0) {
        dialogHighlights.innerHTML = project.highlights.map((item) => `<li>${item}</li>`).join('');
        dialogHighlights.hidden = false;
      } else {
        dialogHighlights.innerHTML = '';
        dialogHighlights.hidden = true;
      }
    }

    // Gallery slide pills
    if (dialogGalleryBar) {
      if (Array.isArray(project.gallery) && project.gallery.length > 1) {
        dialogGalleryBar.innerHTML = '';
        project.gallery.forEach((slide, i) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.role = 'tab';
          pill.className = 'gallery-pill' + (i === 0 ? ' is-active' : '');
          pill.setAttribute('aria-selected', String(i === 0));
          pill.textContent = `${String(i + 1).padStart(2, '0')} ${slide.label}`;
          pill.addEventListener('click', () => renderSlide(project, i));
          dialogGalleryBar.appendChild(pill);
        });
        dialogGalleryBar.hidden = false;
      } else {
        dialogGalleryBar.innerHTML = '';
        dialogGalleryBar.hidden = true;
      }
    }

    renderSlide(project, 0);

    if (project.link && dialogLink) {
      dialogLink.href = project.link;
      dialogLink.querySelector('span').textContent = project.linkLabel || 'Visit Project';
      dialogLink.hidden = false;
    } else if (dialogLink) {
      dialogLink.hidden = true;
    }

    if (pushHash) {
      history.replaceState(null, '', `#?${project.slug}`);
    }
  }

  function openProjectDialog(index, pushHash = true) {
    if (!dialog) return;
    populateDialog(index, pushHash);
    if (!dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
  }

  function openBySlug(slug) {
    const project = PROJECT_MAP.get(slug);
    if (!project) return;
    if (!matchesCategory(project, activeCategory)) {
      activeCategory = 'ALL';
      renderFilterBar();
      renderGrid();
    }
    const idx = visibleList.findIndex((p) => p.slug === slug);
    if (idx >= 0) openProjectDialog(idx, false);
  }

  if (dialog) {
    if (dialogClose) dialogClose.addEventListener('click', () => dialog.close());
    if (dialogPrev) dialogPrev.addEventListener('click', () => populateDialog(currentDialogIndex - 1));
    if (dialogNext) dialogNext.addEventListener('click', () => populateDialog(currentDialogIndex + 1));

    if (dialogImg && dialogStage) {
      dialogImg.addEventListener('click', () => {
        dialogStage.classList.toggle('is-zoomed');
      });
    }

    // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g., Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = (
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width
        );
        if (!inside) dialog.close();
      });
    }

    // Keyboard arrow navigation while open
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        populateDialog(currentDialogIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        populateDialog(currentDialogIndex - 1);
      }
    });

    // Touch swipe navigation on mobile (disabled while zoomed)
    let touchStartX = 0;
    if (dialogStage) {
      dialogStage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      dialogStage.addEventListener('touchend', (e) => {
        if (dialogStage.classList.contains('is-zoomed')) return;
        const dx = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(dx) < 55) return;
        if (dx < 0) populateDialog(currentDialogIndex + 1);
        else populateDialog(currentDialogIndex - 1);
      }, { passive: true });
    }

    dialog.addEventListener('close', () => {
      dialogVideo.pause();
      dialogVideo.src = '';
      dialogImg.src = '';
      if (dialogIframe) {
        dialogIframe.src = '';
        dialogIframe.hidden = true;
      }
      if (dialogStage) dialogStage.classList.remove('is-iframe');
      resetZoom();
      if (window.location.hash.startsWith('#?')) {
        updateFilterHash(activeCategory);
      }
    });
  }

  // Spotlight card modal triggers (e.g., Kabit)
  document.querySelectorAll('[data-open-slug]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBySlug(btn.dataset.openSlug);
    });
  });

  // --- Hash Routing on Load ---
  const initialHash = window.location.hash;
  if (initialHash && initialHash.startsWith('#') && !initialHash.startsWith('#?')) {
    const maybeCat = initialHash.slice(1).toUpperCase();
    if (CATEGORIES.some((c) => c.id === maybeCat)) {
      activeCategory = maybeCat;
    }
  }

  renderFilterBar();
  renderGrid();

  if (initialHash && initialHash.startsWith('#?')) {
    openBySlug(initialHash.slice(2));
  }

  window.addEventListener('hashchange', () => {
    const h = window.location.hash;
    if (h.startsWith('#?')) {
      openBySlug(h.slice(2));
    } else if (h.startsWith('#')) {
      const maybeCat = h.slice(1).toUpperCase();
      if (CATEGORIES.some((c) => c.id === maybeCat)) {
        activeCategory = maybeCat;
        renderFilterBar();
        renderGrid();
      }
    }
  });
});
