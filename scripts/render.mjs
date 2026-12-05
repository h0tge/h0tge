// Genera todas las tarjetas SVG del perfil de GitHub en modo oscuro (assets/).
// Sin dependencias externas: Node 22+ nativo (fetch + fs). Ejecutado a diario por .github/workflows/profile.yml.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LOGIN = "h0tge";
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || "";

const PROFILE = {
  handle: "h0tge",
  headline: "Webs rápidas, herramientas y proyectos en producción",
  subline: "Astro · Three.js · Python · automatización con GitHub Actions",
  metrics: [
    { value: "5+", label: "proyectos publicados" },
    { value: "3D + Web", label: "Astro & Three.js" },
    { value: "Bots & APIs", label: "Python · Actions" },
  ],
  typingLines: [
    "Construyendo webs rápidas y herramientas que se usan de verdad",
    "Astro · Three.js · GSAP · Python · automatizaciones en GitHub Actions",
    "Foco en rendimiento, detalle visual y cero dependencias innecesarias",
  ],
};

const PROJECTS = [
  {
    slug: "portfolio",
    title: "Portfolio 3D",
    tag: "PORTFOLIO 3D",
    date: "2026",
    cover: "cover-portfolio.jpg",
    lines: [
      "Escena 3D interactiva con iluminación horneada",
      "y versión ligera accesible sin WebGL.",
    ],
    stack: ["Astro", "Three.js", "GSAP"],
    accent: "accent",
  },
  {
    slug: "mercados-galegos",
    title: "Mercados Galegos",
    tag: "WEB PÚBLICA",
    date: "Oct–Nov 2026",
    cover: "cover-mercados-galegos.jpg",
    lines: [
      "Web pública de las prazas de abastos de Galicia",
      "con 95 mercados geolocalizados en el mapa.",
    ],
    stack: ["Web", "Mapas", "ES · GL"],
    accent: "green",
  },
  {
    slug: "statsvalo",
    title: "StatsValo",
    tag: "ESPORTS DATA",
    date: "Jun–Nov 2026",
    cover: "cover-statsvalo.jpg",
    lines: [
      "Dashboard de esports de VALORANT con rankings,",
      "histórico de partidos y datos públicos.",
    ],
    stack: ["Dashboard", "REST API", "Datos"],
    accent: "coral",
  },
  {
    slug: "cs2-notifier",
    title: "CS2 Notifier",
    tag: "BOT · ACTIONS",
    date: "Feb–Nov 2026",
    cover: "cover-cs2-notifier.jpg",
    lines: [
      "Notas de parche y alertas de Counter-Strike 2",
      "en Discord cada 15 minutos sin servidor.",
    ],
    stack: ["Python", "Discord", "Actions"],
    accent: "amber",
  },
  {
    slug: "grupo-lual",
    title: "Grupo Lual",
    tag: "AUTOMOCIÓN",
    date: "Oct–Nov 2026",
    cover: "cover-grupo-lual.jpg",
    lines: [
      "Web de grupo de automoción en Melide y Palas",
      "de Rei: taller, ocasión, desguace y alquiler.",
    ],
    stack: ["Web", "UI", "SEO Local"],
    accent: "accent",
  },
  {
    slug: "excursiones-qr",
    title: "Excursiones por QR",
    tag: "HOSPITALITY",
    date: "Nov–Dic 2026",
    cover: "cover-excursiones-qr.jpg",
    lines: [
      "Sistema para hoteles: el huésped escanea un QR,",
      "elige excursión y reserva desde el móvil.",
    ],
    stack: ["Mobile-First", "QR", "Pagos"],
    accent: "green",
  },
];

const STACK_ROW_1 = [
  "Astro",
  "JavaScript",
  "TypeScript",
  "Three.js",
  "GSAP",
  "HTML5 & CSS3",
  "WebGL",
  "Node.js",
  "Cloudflare Pages",
];

const STACK_ROW_2 = [
  "Python",
  "REST APIs",
  "Discord Webhooks",
  "GitHub Actions",
  "SVG Animado",
  "Responsive UI",
  "Accesibilidad",
  "Git",
  "Linux",
];

const FONT = "'Archivo',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "'Azeret Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

const THEME = {
  dir: "assets",
  bg: "#0d1016",
  card: "#141923",
  cardAlt: "#1a2130",
  ink: "#e9e6dd",
  body: "#c4c7ce",
  muted: "#8f949e",
  faint: "#5f6675",
  line: "#232833",
  accent: "#5b93d6",
  accentSoft: "#1a2c44",
  accentDeep: "#1c47a8",
  green: "#5ec488",
  greenSoft: "#153024",
  amber: "#e5b567",
  amberSoft: "#332815",
  coral: "#e07a68",
  coralSoft: "#361e1b",
  heroOverlayStart: "#141923",
  heroOverlayMid: "rgba(20,25,35,0.90)",
  heroOverlayEnd: "rgba(20,25,35,0.25)",
  imgScrim: "rgba(13,16,22,0.28)",
};

const LANG_COLORS = {
  Astro: "#ff5d01",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
};

const imgCache = new Map();
function imgDataUri(filename) {
  if (!imgCache.has(filename)) {
    const buf = readFileSync(`assets/img/${filename}`);
    imgCache.set(filename, `data:image/jpeg;base64,${buf.toString("base64")}`);
  }
  return imgCache.get(filename);
}

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const cut = (s, n) => {
  const str = String(s ?? "").replace(/\s+/g, " ").trim();
  return str.length > n ? `${str.slice(0, n - 1).trimEnd()}…` : str;
};

function relativeEs(iso) {
  if (!iso) return "reciente";
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `hace ${mins} min`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `hace ${hrs} h`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "ayer";
  if (days < 30) return `hace ${days} días`;
  const months = Math.floor(days / 30);
  return months === 1 ? "hace 1 mes" : `hace ${months} meses`;
}

async function gh(path) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${LOGIN}-profile-renderer`,
  };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) return null;
  return res.json();
}

async function fetchGitHubData() {
  const user = (await gh(`/users/${LOGIN}`)) || {
    public_repos: 4,
    followers: 0,
    created_at: "2025-08-18T21:53:33Z",
  };
  const reposRaw = (await gh(`/users/${LOGIN}/repos?sort=pushed&per_page=30`)) || [];
  const allPublic = Array.isArray(reposRaw)
    ? reposRaw.filter((r) => r && r.name.toLowerCase() !== LOGIN.toLowerCase())
    : [];
  const ownRepos = allPublic.filter((r) => !r.fork);
  const repos = ownRepos.length >= 3 ? ownRepos : allPublic;

  const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

  // Últimos 3 repos activos con su último commit
  const recent = [];
  for (const r of repos.slice(0, 3)) {
    let commitMsg = r.description || "Actualización reciente";
    const commits = await gh(`/repos/${LOGIN}/${r.name}/commits?per_page=1`);
    if (Array.isArray(commits) && commits[0]?.commit?.message) {
      commitMsg = commits[0].commit.message.split("\n")[0];
    }
    recent.push({
      name: r.name,
      language: r.language || "Code",
      pushedAt: r.pushed_at,
      commit: cut(commitMsg, 64),
    });
  }

  // Bytes por lenguaje en todos los repos propios
  const langBytes = {};
  for (const r of repos.slice(0, 12)) {
    const langs = await gh(`/repos/${LOGIN}/${r.name}/languages`);
    if (langs && typeof langs === "object") {
      for (const [lang, bytes] of Object.entries(langs)) {
        langBytes[lang] = (langBytes[lang] || 0) + Number(bytes || 0);
      }
    }
  }

  const totalBytes = Object.values(langBytes).reduce((a, b) => a + b, 0);
  let languages = Object.entries(langBytes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({
      name,
      pct: totalBytes ? Math.round((bytes / totalBytes) * 1000) / 10 : 0,
      color: LANG_COLORS[name] || "#5b93d6",
    }));

  if (!languages.length) {
    languages = [
      { name: "Astro", pct: 42.0, color: LANG_COLORS.Astro },
      { name: "JavaScript", pct: 31.0, color: LANG_COLORS.JavaScript },
      { name: "Python", pct: 27.0, color: LANG_COLORS.Python },
    ];
  }

  const now = new Date();
  const updatedLabel = now.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    publicRepos: user.public_repos ?? repos.length,
    totalStars,
    followers: user.followers ?? 0,
    sinceYear: user.created_at ? new Date(user.created_at).getFullYear() : 2025,
    recent,
    languages,
    updatedLabel,
  };
}

function accentPair(t, key) {
  if (key === "green") return [t.green, t.greenSoft];
  if (key === "amber") return [t.amber, t.amberSoft];
  if (key === "coral") return [t.coral, t.coralSoft];
  return [t.accent, t.accentSoft];
}

function renderHeader(t) {
  const hero = imgDataUri("hero.jpg");
  const metricsXml = PROFILE.metrics
    .map((m, i) => {
      const x = 36 + i * 172;
      return `
      <g transform="translate(${x}, 182)">
        <rect width="160" height="44" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
        <text x="14" y="20" font-family="${MONO}" font-size="13" font-weight="600" fill="${t.ink}">${esc(m.value)}</text>
        <text x="14" y="35" font-family="${FONT}" font-size="11" fill="${t.muted}">${esc(m.label)}</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="248" viewBox="0 0 860 248" role="img" aria-label="${esc(PROFILE.handle)} — ${esc(PROFILE.headline)}">
  <defs>
    <clipPath id="hc"><rect width="860" height="248" rx="16"/></clipPath>
    <linearGradient id="hg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.heroOverlayStart}" stop-opacity="1"/>
      <stop offset="52%" stop-color="${t.heroOverlayStart}" stop-opacity="0.96"/>
      <stop offset="76%" stop-color="${t.heroOverlayStart}" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="${t.heroOverlayStart}" stop-opacity="0.16"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.15" cy="0.1" r="0.6">
      <stop offset="0%" stop-color="${t.accent}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${t.accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <style>
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
    .dot { animation: pulse 2.4s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) { .dot { animation: none; } }
  </style>
  <g clip-path="url(#hc)">
    <rect width="860" height="248" fill="${t.card}"/>
    <image href="${hero}" x="310" y="-12" width="560" height="294" preserveAspectRatio="xMidYMid slice"/>
    <rect width="860" height="248" fill="url(#hg)"/>
    <rect width="860" height="248" fill="url(#glow)"/>
    <!-- Pill superior -->
    <g transform="translate(36, 28)">
      <rect width="94" height="26" rx="13" fill="${t.accentSoft}" stroke="${t.accent}" stroke-opacity="0.35" stroke-width="1"/>
      <circle class="dot" cx="15" cy="13" r="4" fill="${t.accent}"/>
      <text x="27" y="17" font-family="${MONO}" font-size="11.5" font-weight="500" fill="${t.accent}">@${esc(PROFILE.handle)}</text>
    </g>
    <!-- Titular -->
    <g>
      <text x="36" y="100" font-family="${FONT}" font-size="40" font-weight="700" letter-spacing="-0.03em" fill="${t.ink}">${esc(PROFILE.handle)}</text>
      <text x="36" y="132" font-family="${FONT}" font-size="17" font-weight="500" fill="${t.body}">${esc(PROFILE.headline)}</text>
      <text x="36" y="156" font-family="${MONO}" font-size="12" fill="${t.muted}">${esc(PROFILE.subline)}</text>
    </g>
    <!-- Métricas -->
    ${metricsXml}
  </g>
  <rect x="0.5" y="0.5" width="859" height="247" rx="16" fill="none" stroke="${t.line}" stroke-width="1"/>
</svg>`;
}

function renderTyping(t) {
  const lines = PROFILE.typingLines;
  const totalSec = lines.length * 4;
  const anims = lines
    .map((line, i) => {
      const start = (i / lines.length) * 100;
      const showEnd = ((i + 0.85) / lines.length) * 100;
      const end = ((i + 1) / lines.length) * 100;
      if (i === 0) {
        return `
      @keyframes l0 {
        0%, ${showEnd.toFixed(2)}% { opacity: 1; transform: translateY(0); }
        ${end.toFixed(2)}%, 97% { opacity: 0; transform: translateY(-4px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .t0 { animation: l0 ${totalSec}s ease-in-out infinite; }`;
      }
      return `
      @keyframes l${i} {
        0%, ${Math.max(0, start - 0.1).toFixed(2)}% { opacity: 0; transform: translateY(4px); }
        ${(start + 3).toFixed(2)}%, ${showEnd.toFixed(2)}% { opacity: 1; transform: translateY(0); }
        ${Math.min(100, end).toFixed(2)}%, 100% { opacity: 0; transform: translateY(-4px); }
      }
      .t${i} { animation: l${i} ${totalSec}s ease-in-out infinite; }`;
    })
    .join("\n");

  const texts = lines
    .map(
      (line, i) =>
        `<text class="t${i}" x="430" y="27" text-anchor="middle" font-family="${MONO}" font-size="13" fill="${t.body}"><tspan fill="${t.accent}" font-weight="600">&gt;_</tspan> ${esc(line)}<tspan class="cur" fill="${t.accent}"> ▋</tspan></text>`
    )
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="44" viewBox="0 0 860 44" role="img" aria-label="${esc(lines[0])}">
  <style>
    @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
    .cur { animation: blink 1s step-end infinite; }
    ${anims}
    @media (prefers-reduced-motion: reduce) {
      .cur { animation: none; }
      .t0 { animation: none; opacity: 1; }
      .t1, .t2 { animation: none; opacity: 0; }
    }
  </style>
  <rect x="0.5" y="0.5" width="859" height="43" rx="10" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  ${texts}
</svg>`;
}

function renderProjectCard(t, p) {
  const cover = imgDataUri(p.cover);
  const [acc, accSoft] = accentPair(t, p.accent);
  const clipId = `c-${p.slug}`;

  let pillX = 20;
  const pillsXml = p.stack
    .map((s) => {
      const w = Math.max(52, s.length * 7.4 + 20);
      const x = pillX;
      pillX += w + 8;
      return `
      <g transform="translate(${x}, 250)">
        <rect width="${w}" height="24" rx="6" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
        <text x="${w / 2}" y="16" text-anchor="middle" font-family="${MONO}" font-size="10.5" fill="${t.body}">${esc(s)}</text>
      </g>`;
    })
    .join("");

  const tagW = Math.max(68, p.tag.length * 6.8 + 18);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="292" viewBox="0 0 420 292" role="img" aria-label="${esc(p.title)}">
  <defs>
    <clipPath id="${clipId}"><rect x="12" y="12" width="396" height="148" rx="10"/></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="419" height="291" rx="14" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <g clip-path="url(#${clipId})">
    <image href="${cover}" x="12" y="12" width="396" height="148" preserveAspectRatio="xMidYMid slice"/>
    <rect x="12" y="12" width="396" height="148" fill="${t.imgScrim}"/>
  </g>
  <rect x="12.5" y="12.5" width="395" height="147" rx="10" fill="none" stroke="${t.line}" stroke-width="1"/>
  <!-- Etiqueta categoría -->
  <g transform="translate(22, 22)">
    <rect width="${tagW}" height="22" rx="6" fill="${accSoft}" stroke="${acc}" stroke-opacity="0.45" stroke-width="1"/>
    <text x="${tagW / 2}" y="14.5" text-anchor="middle" font-family="${MONO}" font-size="9.5" font-weight="600" fill="${acc}">${esc(p.tag)}</text>
  </g>
  <!-- Título y fecha -->
  <text x="20" y="188" font-family="${FONT}" font-size="18" font-weight="700" letter-spacing="-0.02em" fill="${t.ink}">${esc(p.title)}</text>
  <text x="400" y="186" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.faint}">${esc(p.date)}</text>
  <!-- Descripción -->
  <text x="20" y="212" font-family="${FONT}" font-size="13" fill="${t.muted}">${esc(p.lines[0])}</text>
  <text x="20" y="230" font-family="${FONT}" font-size="13" fill="${t.muted}">${esc(p.lines[1] || "")}</text>
  <!-- Stack -->
  ${pillsXml}
</svg>`;
}

function renderNow(t, data) {
  const list = data.recent.length
    ? data.recent
    : [{ name: "portfolio", language: "Astro", pushedAt: new Date().toISOString(), commit: "Portfolio 3D con Astro y Three.js" }];
  const height = 52 + list.length * 40;
  const rows = list
    .map((r, i) => {
      const y = 52 + i * 40;
      const dotColor = LANG_COLORS[r.language] || t.accent;
      const sep = i < list.length - 1
        ? `<line x1="24" y1="${y + 26}" x2="836" y2="${y + 26}" stroke="${t.line}" stroke-width="1"/>`
        : "";
      return `
      <g>
        <circle cx="30" cy="${y + 5}" r="4.5" fill="${dotColor}"/>
        <text x="44" y="${y + 9}" font-family="${MONO}" font-size="13" font-weight="600" fill="${t.ink}">${esc(r.name)}</text>
        <text x="235" y="${y + 9}" font-family="${FONT}" font-size="13" fill="${t.body}">${esc(r.commit)}</text>
        <text x="836" y="${y + 9}" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.muted}">${esc(relativeEs(r.pushedAt))}</text>
      </g>${sep}`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="${height}" viewBox="0 0 860 ${height}" role="img" aria-label="Actividad reciente en GitHub">
  <rect x="0.5" y="0.5" width="859" height="${height - 1}" rx="14" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <text x="24" y="30" font-family="${MONO}" font-size="11" font-weight="600" letter-spacing="0.06em" fill="${t.accent}">ÚLTIMOS PUSHES EN GITHUB</text>
  <text x="836" y="30" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.faint}">auto-actualizado · ${esc(data.updatedLabel)}</text>
  <line x1="24" y1="40" x2="836" y2="40" stroke="${t.line}" stroke-width="1"/>
  ${rows}
</svg>`;
}

function renderMarquee(t) {
  function buildTrack(items, y, cls) {
    let x = 0;
    const pills = [];
    for (const label of items) {
      const w = Math.max(72, Math.round(label.length * 7.8 + 28));
      pills.push({ label, x, w });
      x += w + 10;
    }
    const trackW = x;
    const renderCopy = (offset) =>
      pills
        .map(
          (p) => `
        <g transform="translate(${p.x + offset}, ${y})">
          <rect width="${p.w}" height="30" rx="8" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
          <text x="${p.w / 2}" y="19.5" text-anchor="middle" font-family="${MONO}" font-size="11.5" fill="${t.body}">${esc(p.label)}</text>
        </g>`
        )
        .join("");

    return {
      trackW,
      svg: `<g class="${cls}">${renderCopy(0)}${renderCopy(trackW)}</g>`,
    };
  }

  const r1 = buildTrack(STACK_ROW_1, 14, "m1");
  const r2 = buildTrack(STACK_ROW_2, 52, "m2");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="96" viewBox="0 0 860 96" role="img" aria-label="Stack tecnológico">
  <defs>
    <clipPath id="mc"><rect x="1" y="1" width="858" height="94" rx="14"/></clipPath>
    <linearGradient id="fadeL" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.card}" stop-opacity="1"/>
      <stop offset="100%" stop-color="${t.card}" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="fadeR" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${t.card}" stop-opacity="0"/>
      <stop offset="100%" stop-color="${t.card}" stop-opacity="1"/>
    </linearGradient>
  </defs>
  <style>
    @keyframes scrollL { from { transform: translateX(0); } to { transform: translateX(-${r1.trackW}px); } }
    @keyframes scrollR { from { transform: translateX(-${r2.trackW}px); } to { transform: translateX(0); } }
    .m1 { animation: scrollL 28s linear infinite; }
    .m2 { animation: scrollR 32s linear infinite; }
    @media (prefers-reduced-motion: reduce) { .m1, .m2 { animation: none; } }
  </style>
  <rect x="0.5" y="0.5" width="859" height="95" rx="14" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <g clip-path="url(#mc)">
    ${r1.svg}
    ${r2.svg}
    <rect x="1" y="1" width="56" height="94" fill="url(#fadeL)"/>
    <rect x="803" y="1" width="56" height="94" fill="url(#fadeR)"/>
  </g>
</svg>`;
}

function renderStats(t, data) {
  const boxes = [
    { label: "Repos públicos", value: String(data.publicRepos), color: t.accent },
    { label: "Estrellas", value: String(data.totalStars), color: t.amber },
    { label: "Seguidores", value: String(data.followers), color: t.green },
    { label: "En GitHub desde", value: String(data.sinceYear), color: t.coral },
  ];

  const cells = boxes
    .map((b, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 20 + col * 194;
      const y = 52 + row * 60;
      return `
      <g transform="translate(${x}, ${y})">
        <rect width="184" height="50" rx="10" fill="${t.cardAlt}" stroke="${t.line}" stroke-width="1"/>
        <circle cx="16" cy="18" r="3.5" fill="${b.color}"/>
        <text x="27" y="21.5" font-family="${FONT}" font-size="11.5" fill="${t.muted}">${esc(b.label)}</text>
        <text x="16" y="41" font-family="${MONO}" font-size="16" font-weight="700" fill="${t.ink}">${esc(b.value)}</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="184" viewBox="0 0 420 184" role="img" aria-label="Estadísticas de GitHub">
  <rect x="0.5" y="0.5" width="419" height="183" rx="14" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <text x="20" y="30" font-family="${MONO}" font-size="11" font-weight="600" letter-spacing="0.06em" fill="${t.accent}">GITHUB STATS</text>
  <text x="400" y="30" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.faint}">@${esc(LOGIN)}</text>
  ${cells}
</svg>`;
}

function renderLanguages(t, data) {
  const barW = 380;
  let curX = 20;
  const segments = data.languages
    .map((l, i) => {
      const w = Math.max(6, Math.round((l.pct / 100) * barW));
      const drawW = i === data.languages.length - 1 ? Math.max(4, 20 + barW - curX) : w;
      const rect = `<rect x="${curX}" y="52" width="${drawW}" height="12" fill="${l.color}"/>`;
      curX += drawW;
      return rect;
    })
    .join("");

  const legend = data.languages
    .map((l, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 20 + col * 195;
      const y = 92 + row * 28;
      return `
      <g transform="translate(${x}, ${y})">
        <circle cx="5" cy="-4" r="4.5" fill="${l.color}"/>
        <text x="17" y="0" font-family="${FONT}" font-size="12.5" font-weight="500" fill="${t.ink}">${esc(l.name)}</text>
        <text x="178" y="0" text-anchor="end" font-family="${MONO}" font-size="11.5" fill="${t.muted}">${l.pct.toFixed(1)}%</text>
      </g>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="184" viewBox="0 0 420 184" role="img" aria-label="Lenguajes más usados">
  <defs>
    <clipPath id="lb"><rect x="20" y="52" width="380" height="12" rx="6"/></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="419" height="183" rx="14" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <text x="20" y="30" font-family="${MONO}" font-size="11" font-weight="600" letter-spacing="0.06em" fill="${t.accent}">LENGUAJES</text>
  <text x="400" y="30" text-anchor="end" font-family="${MONO}" font-size="10.5" fill="${t.faint}">repos propios</text>
  <rect x="20" y="52" width="380" height="12" rx="6" fill="${t.cardAlt}"/>
  <g clip-path="url(#lb)">${segments}</g>
  ${legend}
</svg>`;
}

function renderFooter(t, data) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="50" viewBox="0 0 860 50" role="img" aria-label="Pie de perfil">
  <rect x="0.5" y="0.5" width="859" height="49" rx="12" fill="${t.card}" stroke="${t.line}" stroke-width="1"/>
  <circle cx="24" cy="25" r="4" fill="${t.accent}"/>
  <text x="38" y="29" font-family="${MONO}" font-size="11.5" fill="${t.muted}">Renderizado automáticamente con Node.js + GitHub Actions · Sin servicios externos</text>
  <text x="838" y="29" text-anchor="end" font-family="${MONO}" font-size="11" fill="${t.faint}">${esc(data.updatedLabel)}</text>
</svg>`;
}

async function main() {
  const data = await fetchGitHubData();
  const theme = THEME;

  mkdirSync(theme.dir, { recursive: true });
  writeFileSync(`${theme.dir}/header.svg`, renderHeader(theme));
  writeFileSync(`${theme.dir}/typing.svg`, renderTyping(theme));
  for (const p of PROJECTS) {
    writeFileSync(`${theme.dir}/work-${p.slug}.svg`, renderProjectCard(theme, p));
  }
  writeFileSync(`${theme.dir}/now.svg`, renderNow(theme, data));
  writeFileSync(`${theme.dir}/marquee.svg`, renderMarquee(theme));
  writeFileSync(`${theme.dir}/stats.svg`, renderStats(theme, data));
  writeFileSync(`${theme.dir}/languages.svg`, renderLanguages(theme, data));
  writeFileSync(`${theme.dir}/footer.svg`, renderFooter(theme, data));

  console.log(`Rendered dark profile cards for @${LOGIN} (${data.publicRepos} repos, ${data.languages.length} langs).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
