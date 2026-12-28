/* ==========================================================================
   SPLATBOX v4 — Sunny 2000s Nickelodeon × Nesquik Interactive Engine
   Live Muted CatDog TV Preview + 116 Full 22m Episodes by Season & Episode
   ========================================================================== */

const CONFIG = {
  HANDLE: "0xsdy",
  SITE_URL: "https://splatbox.online",
  GATE_ENABLED: true,
  VERIFY_SECONDS: 4,
  PASS_HOURS: 24,
};

const HERO_DEFAULT = window.SPLATBOX_HERO_DEFAULT || null;
const SERIES = window.SPLATBOX_SERIES || [];
const CATALOG = window.SPLATBOX_CATALOG || [];

const $ = (id) => document.getElementById(id);

const LIVE_BLOCKS = [
  { ch: "CH 01", name: "FAIRLY ODDPARENTS", color: "#FF4FD8", slugs: ["fairly-oddparents"] },
  { ch: "CH 02", name: "TURTLE POWER", color: "#5FD100", slugs: ["tmnt"] },
  { ch: "CH 03", name: "TOTALLY SPIES! 24/7", color: "#FF2E88", slugs: ["totally-spies"] },
  { ch: "CH 04", name: "WINX CLUB MARATHON", color: "#9B4DFF", slugs: ["winx-club"] },
  { ch: "CH 05", name: "GARFIELD MORNINGS", color: "#FF8C00", slugs: ["garfield"] },
  { ch: "CH 06", name: "CODE LYOKO & 2000s HITS", color: "#00A8FF", slugs: ["code-lyoko", "nick-cn-vault"] },
];

const QUIZ_QUESTIONS = [
  {
    q: "It's 8:00 AM on Saturday with a bowl of Nesquik. What goes on TV first?",
    opts: [
      { title: "The Fairly OddParents wish chaos", sub: "Cosmo, Wanda & Timmy Turner", slug: "fairly-oddparents" },
      { title: "Teenage Mutant Ninja Turtles", sub: "Pizza & Shredder showdowns", slug: "tmnt" },
      { title: "Totally Spies! gadgets & missions", sub: "Pure 2000s Jetix morning energy", slug: "totally-spies" },
      { title: "Garfield & Friends comedy", sub: "Lasagna & classic cozy humor", slug: "garfield" },
    ],
  },
  {
    q: "Pick your dream 2000s cartoon gadget:",
    opts: [
      { title: "A Compowder from WOOHP", sub: "Laser lipstick + jetpack boots", slug: "totally-spies" },
      { title: "Fairy magic wand", sub: "Infinite wishes (Da Rules apply)", slug: "fairly-oddparents" },
      { title: "Supercomputer portal to Lyoko", sub: "Virtualize into cyber sectors", slug: "code-lyoko" },
      { title: "Enchantix / Bloomix fairy wings", sub: "Alfea Magic Dimension power", slug: "winx-club" },
    ],
  },
  {
    q: "Choose your ultimate 2000s hangout:",
    opts: [
      { title: "The NYC Sewer Arcade Lair", sub: "Skateboards & pepperoni pizza", slug: "tmnt" },
      { title: "Alfea College for Fairies", sub: "Spells & Magix adventures", slug: "winx-club" },
      { title: "Kadic Academy Factory", sub: "Secret scanners & saving the world", slug: "code-lyoko" },
      { title: "Jon's couch with a pan of lasagna", sub: "Zero stress, maximum chill", slug: "garfield" },
    ],
  },
  {
    q: "How do you binge a series?",
    opts: [
      { title: "Season 1 Episode 1 in strict order", sub: "Never skip a single 22-minute episode", slug: "winx-club" },
      { title: "Jump to Halloween & Holiday specials", sub: "Peak cozy seasonal episodes", slug: "garfield" },
      { title: "Back-to-back spy & action episodes", sub: "High pace from minute one", slug: "totally-spies" },
      { title: "Iconic boss battles & crossovers", sub: "Avatar, Loud House & iCarly crossovers", slug: "nick-cn-vault" },
    ],
  },
  {
    q: "Which 2000s villain gave you the best episodes?",
    opts: [
      { title: "Mr. Crocker yelling FAIRY GODPARENTS!", sub: "Unmatched comedic chaos", slug: "fairly-oddparents" },
      { title: "Shredder & Krang in the Technodrome", sub: "Classic Saturday-morning rivalry", slug: "tmnt" },
      { title: "XANA hacking the real world", sub: "Genuinely tense 2000s sci-fi", slug: "code-lyoko" },
      { title: "The Trix witches at Cloud Tower", sub: "Iconic 2004 magic battles", slug: "winx-club" },
    ],
  },
  {
    q: "Someone triggers the green Slime button on screen:",
    opts: [
      { title: "Laugh and hit it three more times", sub: "True 2000s Kids' Choice energy", slug: "fairly-oddparents" },
      { title: "Dodge it with ninja flips", sub: "Turtle Power reflexes", slug: "tmnt" },
      { title: "Analyze it with a WOOHP scanner", sub: "Mission ready", slug: "totally-spies" },
      { title: "Stay on the couch eating cereal", sub: "Garfield mode unlocked", slug: "garfield" },
    ],
  },
];

const QUIZ_PERSONAS = {
  "fairly-oddparents": { name: "The 2004 Nesquik & Nicktoons Kid", desc: "Bright Saturday mornings, Cosmo & Wanda wish disasters, and zero chill." },
  tmnt: { name: "The Sewer Pizza Strategist", desc: "You grew up on 22-minute action intros, martial arts, and pizza boxes on the floor." },
  "totally-spies": { name: "The Jetix Morning Legend", desc: "Compowders, wild 2000s fashion, and non-stop episodic adventures from S01E01." },
  "winx-club": { name: "The Alfea Season-1 Completionist", desc: "You watch full arcs in order and know every transformation theme by heart." },
  garfield: { name: "The Cozy Cereal-Bowl Philosopher", desc: "No alarms, warm Nesquik, and timeless 24-minute classic cartoons all morning." },
  "code-lyoko": { name: "The 2000s Cyber-World Night Owl", desc: "You loved cartoons with real stakes, sci-fi lore, and unforgettable theme songs." },
  "nick-cn-vault": { name: "The Golden-Era Channel Flipper", desc: "Nickelodeon, Cartoon Network, Jetix — you knew every single prime-time crossover." },
};

// Preview playlist starts on CATDOG as requested!
const PREVIEW_REEL_ITEMS = [
  HERO_DEFAULT,
  ...SERIES.map((s) => ({
    slug: s.slug,
    title: s.title,
    year: s.year,
    network: s.network,
    genre: s.genre,
    color: s.color,
    tagline: s.tagline,
    previewYtId: s.previewYtId,
    previewStart: s.previewStart || 30,
    thumb: s.thumb,
    firstShowSlug: s.slug,
  })),
].filter(Boolean);

const state = {
  view: "episodes",
  heroPreviewIdx: 0, // 0 === CatDog live muted preview on load!
  heroMuted: true,
  activeSeriesSlug: SERIES[0]?.slug || "fairly-oddparents",
  activeSeasonIdx: 0,
  epFilterQuery: "",
  theaterOpen: false,
  theaterEpId: null,
  nightMode: false,
  unlocked: false,
  demoMode: false,
  pendingAction: null,
  followTimer: null,
  vhs: new Set(),
  stats: { watchedIds: [], slimes: 0 },
  quizStep: 0,
  quizScores: {},
  quizDone: false,
};

let toastTimer = null;
let clockTimer = null;

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.remove("is-hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("is-hidden"), 2500);
}

/* ==================== PERSISTENCE ==================== */
function loadState() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "1") {
    state.demoMode = true;
    state.unlocked = true;
  }
  try {
    const pass = JSON.parse(localStorage.getItem("splatbox_pass_v1") || "null");
    if (pass && pass.exp && Date.now() < pass.exp) state.unlocked = true;
  } catch {}
  try {
    const saved = JSON.parse(localStorage.getItem("splatbox_vhs_v4") || "[]");
    if (Array.isArray(saved)) state.vhs = new Set(saved.map(String));
  } catch {}
  try {
    const st = JSON.parse(localStorage.getItem("splatbox_stats_v1") || "null");
    if (st) {
      state.stats.watchedIds = Array.isArray(st.watchedIds) ? st.watchedIds : [];
      state.stats.slimes = Number(st.slimes) || 0;
    }
  } catch {}
  try {
    if (localStorage.getItem("splatbox_theme_v4") === "night") {
      state.nightMode = true;
      document.body.classList.add("night-mode");
      $("themeIcon").textContent = "🌙";
    }
  } catch {}
}

function savePass() {
  try { localStorage.setItem("splatbox_pass_v1", JSON.stringify({ exp: Date.now() + CONFIG.PASS_HOURS * 3600 * 1000 })); } catch {}
}
function saveVhs() {
  try { localStorage.setItem("splatbox_vhs_v4", JSON.stringify([...state.vhs])); } catch {}
  $("vhsCount").textContent = String(state.vhs.size);
}
function saveStats() {
  try { localStorage.setItem("splatbox_stats_v1", JSON.stringify(state.stats)); } catch {}
}

function isFreeEp(ep) {
  if (!CONFIG.GATE_ENABLED || state.unlocked || state.demoMode) return true;
  return Boolean(ep.free);
}
function getSeries(slug) {
  return SERIES.find((s) => s.slug === slug) || SERIES[0];
}
function getEpById(id) {
  const key = String(id);
  const catdogHit = HERO_DEFAULT?.episodes?.find((e) => String(e.id) === key);
  if (catdogHit) return catdogHit;
  return CATALOG.find((e) => String(e.id) === key) || CATALOG[0];
}

/* ==================== FLOATING DEPTH-OF-FIELD CARTOON ARCHIVE BACKDROP ==================== */
function renderFloatingVault() {
  const host = $("floatingVault");
  if (!host) return;

  // 14 real collectible cartoon VHS / episode covers across left/right margins + subtle blurred center depth
  const coverSpecs = [
    // Left outer margin (larger, sharper, crisp collector shelf feel)
    { yt: "vFfeYR8s7I0", label: "CATDOG · 1998", col: "#FF6B00", x: "-1.2%", w: 146, rot: -9, dur: 44, del: -6, sway: 14, op: 0.62, blur: 0, st: "10vh" },
    { yt: "STA597B7y_E", label: "FAIRLY ODD", col: "#FF4FD8", x: "1.8%", w: 132, rot: 7, dur: 38, del: -24, sway: -16, op: 0.56, blur: 0.3, st: "44vh" },
    { yt: "YDY7Vd9vxGQ", label: "TMNT · 1987", col: "#5FD100", x: "-0.5%", w: 140, rot: -6, dur: 48, del: -37, sway: 12, op: 0.58, blur: 0.2, st: "74vh" },
    { yt: "sxUkje9Hv7Y", label: "TOTALLY SPIES!", col: "#FF2E88", x: "4.6%", w: 118, rot: 10, dur: 52, del: -15, sway: -12, op: 0.44, blur: 0.8, st: "26vh" },
    { yt: "10Oe0BneEwc", label: "AVATAR · TLA", col: "#00B2FF", x: "3.2%", w: 124, rot: -11, dur: 42, del: -31, sway: 18, op: 0.48, blur: 0.5, st: "60vh" },
    // Right outer margin (larger, sharper)
    { yt: "_ENiRpspMhw", label: "WINX CLUB", col: "#9B4DFF", x: "88.5%", w: 146, rot: 8, dur: 45, del: -9, sway: -14, op: 0.62, blur: 0, st: "12vh" },
    { yt: "-eit6R8uuho", label: "GARFIELD · '88", col: "#FF8C00", x: "86.0%", w: 134, rot: -8, dur: 40, del: -27, sway: 16, op: 0.56, blur: 0.3, st: "46vh" },
    { yt: "2GNYXEEmc-I", label: "CODE LYOKO", col: "#00A8FF", x: "89.2%", w: 140, rot: 6, dur: 49, del: -40, sway: -12, op: 0.58, blur: 0.2, st: "76vh" },
    { yt: "X-HRLChOTOA", label: "ED EDD N EDDY", col: "#66DC00", x: "83.5%", w: 118, rot: -10, dur: 54, del: -18, sway: 14, op: 0.44, blur: 0.8, st: "28vh" },
    { yt: "GsgbW6rpMto", label: "LOUD HOUSE", col: "#FF6B00", x: "85.2%", w: 124, rot: 9, dur: 43, del: -33, sway: -16, op: 0.48, blur: 0.5, st: "64vh" },
    // Soft deep background cards passing behind center
    { yt: "CJDBuCBCh_A", label: "TMNT S01", col: "#5FD100", x: "22%", w: 102, rot: -7, dur: 56, del: -12, sway: 10, op: 0.22, blur: 2.0, st: "22vh" },
    { yt: "VbCdyGgY_TA", label: "FAIRLY ODD S03", col: "#FF4FD8", x: "66%", w: 104, rot: 8, dur: 58, del: -34, sway: -10, op: 0.22, blur: 2.0, st: "56vh" },
  ];

  // 8 glossy translucent 2000s Cartoon TV / VHS / Nick Era glass tiles (original icons!)
  const svgIcons = {
    splat: `<svg viewBox="0 0 110 76"><path d="M52 17 C55 8, 64 7, 65 15 C66 21, 72 22, 79 14 C85 8, 95 14, 88 22 C82 28, 84 33, 95 31 C104 29, 106 41, 95 43 C86 45, 83 49, 91 56 C98 62, 88 71, 80 63 C74 57, 68 58, 67 66 C65 74, 54 74, 53 65 C52 57, 45 56, 39 63 C32 70, 21 63, 27 55 C32 49, 28 45, 17 47 C6 49, 4 36, 15 34 C25 32, 26 26, 18 20 C11 14, 21 6, 29 14 C35 20, 41 19, 44 12 C46 7, 51 9, 52 17 Z" fill="currentColor"/><circle cx="98" cy="18" r="4" fill="currentColor"/><circle cx="12" cy="56" r="3.5" fill="currentColor"/></svg>`,
    vhs: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="40" height="26" rx="5"/><circle cx="16" cy="24" r="4.5"/><circle cx="32" cy="24" r="4.5"/><line x1="20.5" y1="24" x2="27.5" y2="24"/><line x1="4" y1="16" x2="44" y2="16"/></svg>`,
    tv: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="13" width="36" height="26" rx="6"/><polyline points="17 6 24 13 31 6"/><rect x="11" y="18" width="19" height="16" rx="3"/><circle cx="36" cy="22" r="2" fill="currentColor"/><circle cx="36" cy="29" r="2" fill="currentColor"/></svg>`,
    bolt: `<svg viewBox="0 0 48 48" fill="currentColor"><polygon points="27 4 10 27 23 27 20 44 38 20 25 20 27 4"/></svg>`,
    slime: `<svg viewBox="0 0 48 48" fill="currentColor"><path d="M24 5 C24 5 10 21 10 31 C10 38.7 16.3 44 24 44 C31.7 44 38 38.7 38 31 C38 21 24 5 24 5 Z"/></svg>`,
    sun: `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><circle cx="24" cy="24" r="8" fill="currentColor"/><line x1="24" y1="5" x2="24" y2="10"/><line x1="24" y1="38" x2="24" y2="43"/><line x1="5" y1="24" x2="10" y2="24"/><line x1="38" y1="24" x2="43" y2="24"/><line x1="10.6" y1="10.6" x2="14.2" y2="14.2"/><line x1="33.8" y1="33.8" x2="37.4" y2="37.4"/><line x1="37.4" y1="10.6" x2="33.8" y2="14.2"/><line x1="14.2" y1="33.8" x2="10.6" y2="37.4"/></svg>`,
  };

  const badgeSpecs = [
    { icon: "splat", tag: "NICK 00s", col: "#FF6B00", x: "5.2%", w: 84, rot: -8, dur: 46, del: -3, sway: 12, op: 0.72, blur: 0, st: "18vh" },
    { icon: "vhs", tag: "VHS '98", col: "#E85500", x: "1.4%", w: 78, rot: 10, dur: 41, del: -20, sway: -14, op: 0.68, blur: 0.2, st: "56vh" },
    { icon: "slime", tag: "SLIME", col: "#52C400", x: "6.4%", w: 74, rot: -6, dur: 50, del: -35, sway: 10, op: 0.62, blur: 0.4, st: "84vh" },
    { icon: "tv", tag: "CH 01", col: "#009CE6", x: "91.6%", w: 84, rot: 9, dur: 44, del: -14, sway: -12, op: 0.72, blur: 0, st: "24vh" },
    { icon: "sun", tag: "SAT 8AM", col: "#E6A100", x: "88.0%", w: 78, rot: -9, dur: 47, del: -30, sway: 14, op: 0.68, blur: 0.2, st: "58vh" },
    { icon: "bolt", tag: "JETIX", col: "#FF2E88", x: "92.2%", w: 74, rot: 7, dur: 52, del: -44, sway: -10, op: 0.64, blur: 0.4, st: "82vh" },
  ];

  const coversHtml = coverSpecs.map((c) => `
    <div class="float-item float-cover" style="left:${c.x};--f-w:${c.w}px;--f-rot:${c.rot}deg;--f-dur:${c.dur}s;--f-delay:${c.del}s;--f-sway:${c.sway}px;--f-opacity:${c.op};--f-blur:${c.blur}px;--f-accent:${c.col};--f-static-top:${c.st}">
      <div class="float-cover-stripe"></div>
      <img src="https://i.ytimg.com/vi/${c.yt}/hqdefault.jpg" alt="" loading="lazy" />
      <div class="float-cover-tag">${c.label}</div>
    </div>
  `).join("");

  const badgesHtml = badgeSpecs.map((b) => `
    <div class="float-item float-badge" style="left:${b.x};--f-w:${b.w}px;--f-rot:${b.rot}deg;--f-dur:${b.dur}s;--f-delay:${b.del}s;--f-sway:${b.sway}px;--f-opacity:${b.op};--f-blur:${b.blur}px;--badge-col:${b.col};--f-static-top:${b.st};color:${b.col}">
      ${svgIcons[b.icon]}
      <span>${b.tag}</span>
    </div>
  `).join("");

  host.innerHTML = coversHtml + badgesHtml;
}

/* ==================== LIVE MUTED CATDOG HERO TV PREVIEW ==================== */
function renderHeroShowcase() {
  const item = PREVIEW_REEL_ITEMS[state.heroPreviewIdx] || PREVIEW_REEL_ITEMS[0];
  const isCatDogDefault = item.slug === "catdog-live";
  const matchedSeries = getSeries(item.firstShowSlug || state.activeSeriesSlug);
  const firstEp = matchedSeries.seasons[0]?.episodes[0] || CATALOG[0];

  const totalSeasons = SERIES.reduce((a, s) => a + s.seasons.length, 0);

  $("heroChTag").textContent = `CH 0${state.heroPreviewIdx + 1} · ${item.title.toUpperCase().slice(0, 18)}`;
  $("heroYearTag").textContent = `EST. ${item.year}`;
  $("specNetPill").textContent = item.network;
  $("specTitle").textContent = item.title;
  $("specDesc").textContent = item.tagline;
  $("specYear").textContent = item.year;
  $("specSeasons").textContent = isCatDogDefault ? `${totalSeasons} Seasons` : `${matchedSeries.seasons.length} Seasons`;
  $("specGenre").textContent = item.genre;
  $("specEpisodes").textContent = isCatDogDefault ? `${HERO_DEFAULT.episodes.length} CatDog + ${CATALOG.length} Full` : `${matchedSeries.totalEpisodes} Full Eps`;
  $("heroWatchBtnText").textContent = isCatDogDefault
    ? "WATCH CATDOG NOW"
    : `WATCH ${firstEp.code} (${firstEp.runtime})`;

  updateHeroMuteUI();
  mountHeroVideoEmbed(item);
}

function updateHeroMuteUI() {
  const forcedMute = new URLSearchParams(window.location.search).get("mute") === "1";
  const muted = forcedMute || state.heroMuted;
  $("heroMuteBtn").textContent = muted ? "🔇 Unmute" : "🔊 Mute";
  $("heroSoundTag").innerHTML = `<span class="live-pulse"></span>${muted ? "PLAYING · MUTED" : "PLAYING · SOUND ON"}`;
}

function mountHeroVideoEmbed(item) {
  const mount = $("heroVideoMount");
  if (!item) return;

  // Keep instant HD cartoon poster behind the embed; pause live embed whenever Theater modal or another tab is open
  if (state.theaterOpen || state.view !== "episodes") {
    mount.innerHTML = `<img class="hero-poster-bg" src="${item.thumb}" alt="${escapeHtml(item.title)}" />`;
    return;
  }

  const forcedMute = new URLSearchParams(window.location.search).get("mute") === "1";
  const muteParam = (forcedMute || state.heroMuted) ? 1 : 0;
  const ytId = item.previewYtId;
  const start = item.previewStart || 16;
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&mute=${muteParam}&controls=0&loop=1&playlist=${encodeURIComponent(ytId)}&start=${start}&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`;

  mount.innerHTML = `
    <img class="hero-poster-bg" src="${item.thumb}" alt="${escapeHtml(item.title)}" />
    <iframe src="${src}" title="${escapeHtml(item.title)} live preview" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
  `;
}

function triggerSlime(layerId) {
  const layer = $(layerId);
  if (!layer) return;
  layer.classList.remove("is-sliming");
  void layer.offsetWidth;
  layer.classList.add("is-sliming");
  state.stats.slimes += 1;
  saveStats();
  showToast("SLIMED! 2000s Kids' Choice mode");
}

/* ==================== SHOWS STRIP + SEASON & FULL 22m EPISODE BROWSER ==================== */
function selectSeries(slug, resetSeason = true, syncHero = true) {
  state.activeSeriesSlug = slug;
  if (resetSeason) state.activeSeasonIdx = 0;
  state.epFilterQuery = "";
  $("epSearchInput").value = "";
  if (syncHero) {
    const pIdx = PREVIEW_REEL_ITEMS.findIndex((p) => p.slug === slug);
    if (pIdx >= 0) {
      state.heroPreviewIdx = pIdx;
      state.heroMuted = true;
      renderHeroShowcase();
    }
  }
  renderShowStrip();
  renderSeasonBrowser();
}

function renderShowStrip() {
  const totalSeasons = SERIES.reduce((a, s) => a + s.seasons.length, 0);
  $("showsSummary").textContent = `${SERIES.length} Shows · ${totalSeasons} Seasons · ${CATALOG.length} Complete 22m Episodes`;

  $("showCardsStrip").innerHTML = SERIES.map((s) => {
    const active = s.slug === state.activeSeriesSlug;
    return `
      <button class="show-card ${active ? "is-active" : ""}" data-slug="${s.slug}" type="button">
        <div class="show-thumb">
          <img src="${s.thumb}" alt="${escapeHtml(s.title)}" loading="lazy" />
          <span class="show-yr-pill">${escapeHtml(s.year)}</span>
          ${active ? `<span class="show-active-dot">SELECTED</span>` : ""}
        </div>
        <div class="show-card-body">
          <strong>${escapeHtml(s.title)}</strong>
          <span>${s.seasons.length} ${s.seasons.length === 1 ? "Season" : "Seasons"} · ${s.totalEpisodes} Full Eps</span>
        </div>
      </button>
    `;
  }).join("");

  $("showCardsStrip").querySelectorAll(".show-card").forEach((btn) => {
    btn.addEventListener("click", () => selectSeries(btn.dataset.slug, true, true));
  });
}

function renderSeasonBrowser() {
  const s = getSeries(state.activeSeriesSlug);
  if (state.activeSeasonIdx >= s.seasons.length) state.activeSeasonIdx = 0;
  const season = s.seasons[state.activeSeasonIdx];

  $("browserEyebrow").textContent = `${s.network} · FULL 22-MINUTE EPISODES`;
  $("browserTitle").textContent = `${s.title} — ${season.label}`;

  $("showSelect").innerHTML = SERIES.map((x) => `<option value="${x.slug}" ${x.slug === s.slug ? "selected" : ""}>${escapeHtml(x.title)} (${x.totalEpisodes})</option>`).join("");
  $("seasonSelect").innerHTML = s.seasons.map((sn, i) => `<option value="${i}" ${i === state.activeSeasonIdx ? "selected" : ""}>${escapeHtml(sn.label)} (${sn.episodes.length})</option>`).join("");

  $("seasonTabs").innerHTML = s.seasons.map((sn, i) => `
    <button class="season-tab-btn ${i === state.activeSeasonIdx ? "is-active" : ""}" data-sidx="${i}" role="tab" aria-selected="${i === state.activeSeasonIdx}" type="button">
      <span>${escapeHtml(sn.label)}</span>
      <span class="season-cnt">${sn.episodes.length}</span>
    </button>
  `).join("");

  $("seasonTabs").querySelectorAll(".season-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSeasonIdx = Number(btn.dataset.sidx);
      renderSeasonBrowser();
    });
  });

  const q = state.epFilterQuery.trim().toLowerCase();
  const pool = q
    ? s.seasons.flatMap((sn) => sn.episodes).filter((e) => `${e.code} ${e.title} ${e.seasonLabel}`.toLowerCase().includes(q))
    : season.episodes;

  if (!pool.length) {
    $("episodeGrid").innerHTML = `<div class="quiz-card" style="grid-column:1/-1;text-align:center"><p class="view-sub" style="margin:0 auto">No episodes matched "${escapeHtml(state.epFilterQuery)}" in ${escapeHtml(s.title)}.</p></div>`;
    return;
  }

  $("episodeGrid").innerHTML = pool.map(buildEpisodeCardHtml).join("");
  bindCardEvents($("episodeGrid"));
}

function buildEpisodeCardHtml(ep) {
  const free = isFreeEp(ep);
  const saved = state.vhs.has(String(ep.id));
  return `
    <article class="ep-card" data-eid="${ep.id}">
      <button class="ep-thumb-btn" data-watch-eid="${ep.id}" type="button" aria-label="Watch ${escapeHtml(ep.code)} ${escapeHtml(ep.title)}">
        <img src="${ep.thumb}" alt="${escapeHtml(ep.title)}" loading="lazy" />
        <span class="ep-hover-play"><span class="ep-hover-circle">▶</span></span>
        <span class="b-epnum">${ep.code}</span>
        <span class="b-status ${free ? "is-free" : "is-pass"}">${free ? "FREE" : "PASS"}</span>
        <span class="b-dur">${ep.runtime}</span>
      </button>
      <div class="ep-body">
        <h3 class="ep-title" data-watch-eid="${ep.id}">${escapeHtml(ep.title)}</h3>
        <div class="ep-foot">
          <span class="ep-ch">${escapeHtml(ep.seasonLabel)} · ✓ ${escapeHtml(ep.channel)}</span>
          <button class="ep-vhs-btn ${saved ? "is-saved" : ""}" data-vhs-eid="${ep.id}" type="button">${saved ? "✓ VHS" : "+ VHS"}</button>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(root) {
  root.querySelectorAll("[data-watch-eid]").forEach((el) => {
    el.addEventListener("click", () => openTheater(getEpById(el.dataset.watchEid), 0));
  });
  root.querySelectorAll("[data-vhs-eid]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleVhs(btn.dataset.vhsEid);
    });
  });
}

/* ==================== FULL EPISODE THEATER MODAL ==================== */
function openTheater(ep, startSec = 0) {
  if (!ep) return;
  if (!isFreeEp(ep)) {
    state.pendingAction = () => openTheater(ep, startSec);
    openPassModal(`${ep.show} ${ep.code}`);
    return;
  }

  state.theaterOpen = true;
  state.theaterEpId = ep.id;

  // Pause hero live preview embed cleanly while Theater is open
  mountHeroVideoEmbed(PREVIEW_REEL_ITEMS[state.heroPreviewIdx]);

  if (!state.stats.watchedIds.includes(String(ep.id))) {
    state.stats.watchedIds.push(String(ep.id));
    saveStats();
  }

  const isCatDog = ep.seriesSlug === "catdog-live";
  const s = isCatDog
    ? { title: "CatDog", color: "#FF6B00", seasons: [{ number: 1, label: "CatDog Classics", episodes: HERO_DEFAULT.episodes }] }
    : getSeries(ep.seriesSlug);
  const seasonIdx = Math.max(0, s.seasons.findIndex((sn) => sn.episodes.some((x) => String(x.id) === String(ep.id))));
  const season = s.seasons[seasonIdx];

  $("thCode").textContent = `${ep.code} · ${ep.runtime}`;
  $("thShow").textContent = s.title;
  $("thShow").style.background = s.color;
  $("thTitle").textContent = ep.title;
  $("thStripLabel").textContent = `${s.title.toUpperCase()} · ${season.label.toUpperCase()}`;

  $("thSeasonSelect").innerHTML = s.seasons.map((sn, i) => `<option value="${i}" ${i === seasonIdx ? "selected" : ""}>${escapeHtml(sn.label)}</option>`).join("");
  $("thEpSelect").innerHTML = season.episodes.map((e) => `<option value="${e.id}" ${String(e.id) === String(ep.id) ? "selected" : ""}>${e.code} (${e.runtime}) — ${escapeHtml(e.title.slice(0, 30))}</option>`).join("");

  $("thVhsBtn").textContent = state.vhs.has(String(ep.id)) ? "✓ VHS" : "+ VHS";

  $("thEpStrip").innerHTML = season.episodes.map((e) => `
    <button class="th-ep-chip ${String(e.id) === String(ep.id) ? "is-active" : ""}" data-thep="${e.id}" type="button">
      ${e.code} (${e.runtime})${!isFreeEp(e) ? " 🔒" : ""} · ${escapeHtml(e.title.slice(0, 24))}
    </button>
  `).join("");
  $("thEpStrip").querySelectorAll("[data-thep]").forEach((b) => {
    b.addEventListener("click", () => openTheater(getEpById(b.dataset.thep), 0));
  });

  const forceMute = new URLSearchParams(window.location.search).get("mute") === "1" ? "&mute=1" : "";
  const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ep.ytId)}?autoplay=1&rel=0&modestbranding=1${forceMute}${startSec > 5 ? `&start=${Math.floor(startSec)}` : ""}`;
  $("thYtMount").innerHTML = `<iframe src="${src}" title="${escapeHtml(ep.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;

  $("theaterModal").classList.remove("is-hidden");
  $("theaterModal").setAttribute("aria-hidden", "false");
  document.body.classList.add("theater-open");
  document.body.style.overflow = "hidden";
}

function closeTheater() {
  state.theaterOpen = false;
  $("thYtMount").innerHTML = "";
  $("theaterModal").classList.add("is-hidden");
  $("theaterModal").setAttribute("aria-hidden", "true");
  document.body.classList.remove("theater-open");
  document.body.style.overflow = "";
  mountHeroVideoEmbed(PREVIEW_REEL_ITEMS[state.heroPreviewIdx]);
}

function stepTheaterEpisode(delta) {
  const cur = getEpById(state.theaterEpId);
  const all = cur.seriesSlug === "catdog-live"
    ? HERO_DEFAULT.episodes
    : getSeries(cur.seriesSlug).seasons.flatMap((sn) => sn.episodes);
  const idx = all.findIndex((e) => String(e.id) === String(cur.id));
  const next = all[(idx + delta + all.length) % all.length];
  if (next) openTheater(next, 0);
}

/* ==================== VIEW 2: LIVE TV GUIDE ==================== */
function getBlockNow(block) {
  const pool = CATALOG.filter((ep) => block.slugs.includes(ep.seriesSlug));
  if (!pool.length) return null;
  const totalSec = pool.reduce((sum, ep) => sum + (ep.durationSec || 1320), 0);
  const nowSec = Math.floor(Date.now() / 1000) % totalSec;
  let acc = 0;
  for (let i = 0; i < pool.length; i++) {
    const dur = pool[i].durationSec || 1320;
    if (nowSec < acc + dur) {
      const elapsed = nowSec - acc;
      return { current: pool[i], next: pool[(i + 1) % pool.length], elapsed, pct: Math.min(100, Math.round((elapsed / dur) * 100)) };
    }
    acc += dur;
  }
  return { current: pool[0], next: pool[1] || pool[0], elapsed: 0, pct: 0 };
}

function fmtMin(sec) {
  return `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
}

function renderLiveBlocks() {
  $("studioClock").textContent = new Date().toTimeString().slice(0, 8);
  $("blocksGrid").innerHTML = LIVE_BLOCKS.map((blk, idx) => {
    const info = getBlockNow(blk);
    if (!info) return "";
    return `
      <article class="block-card">
        <div class="block-top" style="background:${blk.color}">
          <span class="block-ch-name">${escapeHtml(blk.name)}</span>
          <span class="block-ch-num">${blk.ch}</span>
        </div>
        <div class="block-body">
          <div class="block-now-row">
            <img src="${info.current.thumb}" alt="${escapeHtml(info.current.title)}" loading="lazy" />
            <div>
              <span class="block-now-label">● ON NOW · ${info.current.code} (${info.current.runtime}) · ${fmtMin(info.elapsed)} IN</span>
              <h3 class="block-now-title">${escapeHtml(info.current.title)}</h3>
              <div class="block-progress-track"><div class="block-progress-fill" style="width:${info.pct}%"></div></div>
            </div>
          </div>
          <div class="block-upnext"><strong>UP NEXT:</strong> ${info.next.code} — ${escapeHtml(info.next.title)} (${info.next.runtime})</div>
          <button class="gloss-cta-btn" style="padding:11px 16px;font-size:15.5px" data-tune-idx="${idx}" type="button">Tune In Live (${blk.ch}) ↗</button>
        </div>
      </article>
    `;
  }).join("");

  $("blocksGrid").querySelectorAll("[data-tune-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = getBlockNow(LIVE_BLOCKS[Number(btn.dataset.tuneIdx)]);
      if (info) openTheater(info.current, info.elapsed);
    });
  });
}

/* ==================== VIEW 3: 2000s QUIZ ==================== */
function renderQuiz() {
  const box = $("quizBox");
  if (state.quizDone) {
    let topSlug = "fairly-oddparents", best = -1;
    Object.entries(state.quizScores).forEach(([k, v]) => { if (v > best) { best = v; topSlug = k; } });
    const persona = QUIZ_PERSONAS[topSlug] || QUIZ_PERSONAS["fairly-oddparents"];
    const picks = getSeries(topSlug).seasons.flatMap((sn) => sn.episodes).slice(0, 3);

    box.innerHTML = `
      <div class="quiz-result-head">
        <div>
          <span class="eyebrow">YOUR 2000s MORNING TV ARCHETYPE</span>
          <h3 class="quiz-persona">${escapeHtml(persona.name)}</h3>
          <p class="view-sub">${escapeHtml(persona.desc)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="gloss-btn-sm gloss-slime" id="quizShareBtn" type="button">Post Result to X ↗</button>
          <button class="gloss-btn-sm" id="quizRetryBtn" type="button">Retake Quiz</button>
        </div>
      </div>
      <div class="episode-grid">${picks.map(buildEpisodeCardHtml).join("")}</div>
    `;
    bindCardEvents(box);
    $("quizRetryBtn").addEventListener("click", () => { state.quizStep = 0; state.quizScores = {}; state.quizDone = false; renderQuiz(); });
    $("quizShareBtn").addEventListener("click", () => {
      const txt = `I took the SPLATBOX 2000s Morning TV Quiz and got:\n"${persona.name}"\n\n116 full 22-minute official cartoon episodes by Season & Episode via @${CONFIG.HANDLE}\n${CONFIG.SITE_URL}`;
      window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
    });
    return;
  }

  const item = QUIZ_QUESTIONS[state.quizStep];
  box.innerHTML = `
    <div class="quiz-progress">
      <span class="eyebrow">QUESTION ${state.quizStep + 1} OF ${QUIZ_QUESTIONS.length}</span>
      <span class="catalog-meta">${Math.round((state.quizStep / QUIZ_QUESTIONS.length) * 100)}% COMPLETE</span>
    </div>
    <h3 class="quiz-q">${escapeHtml(item.q)}</h3>
    <div class="quiz-options">
      ${item.opts.map((o, i) => `<button class="quiz-opt" data-qopt="${i}" type="button"><strong>${escapeHtml(o.title)}</strong><span>${escapeHtml(o.sub)}</span></button>`).join("")}
    </div>
  `;
  box.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = item.opts[Number(btn.dataset.qopt)];
      state.quizScores[chosen.slug] = (state.quizScores[chosen.slug] || 0) + 1;
      state.quizStep += 1;
      if (state.quizStep >= QUIZ_QUESTIONS.length) state.quizDone = true;
      renderQuiz();
    });
  });
}

/* ==================== VIEW 4: ORANGE VHS SHELF + PNG STUDIO ==================== */
function toggleVhs(idStr) {
  const key = String(idStr);
  if (state.vhs.has(key)) {
    state.vhs.delete(key);
    showToast("Removed from Orange VHS Shelf");
  } else {
    state.vhs.add(key);
    showToast("Saved to Orange VHS Shelf!");
  }
  saveVhs();
  if (state.theaterOpen && String(state.theaterEpId) === key) {
    $("thVhsBtn").textContent = state.vhs.has(key) ? "✓ VHS" : "+ VHS";
  }
  renderSeasonBrowser();
  if (state.view === "vhs") renderVhsView();
}

function getTop4Tapes() {
  const allPool = [...(HERO_DEFAULT?.episodes || []), ...CATALOG];
  const saved = [...state.vhs].map((id) => allPool.find((e) => String(e.id) === id)).filter(Boolean);
  const usedIds = new Set(saved.map((e) => String(e.id)));
  const defaults = SERIES.map((s) => s.seasons[0]?.episodes[0]).filter((e) => e && !usedIds.has(String(e.id)));
  return [...saved, ...defaults].slice(0, 4);
}

function drawOrangeVhsCard() {
  const canvas = $("vhsCanvas");
  const W = 1200, H = 675;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Sunny 2000s warm cream & tangerine Nesquik/Nick backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#FFF6DE");
  bgGrad.addColorStop(0.55, "#FFE38C");
  bgGrad.addColorStop(1, "#FFBE66");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Soft decorative 2000s circles
  ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
  ctx.beginPath(); ctx.arc(1080, 110, 120, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(110, 580, 95, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#FF6B00";
  ctx.font = '700 16px "Space Mono", monospace';
  ctx.fillText(($("vhsLabelInput").value || "TAPE STACK BY @0XSDY").toUpperCase(), 62, 76);

  ctx.fillStyle = "#2B1508";
  ctx.font = '700 44px "Fredoka", sans-serif';
  ctx.fillText("My 2000s Orange VHS Starter Pack", 62, 130);

  const top4 = getTop4Tapes();
  const cardW = 248, cardH = 385, gap = 28, startX = 62, startY = 168;

  top4.forEach((ep, i) => {
    const x = startX + i * (cardW + gap);
    // Soft warm drop shadow
    ctx.fillStyle = "rgba(130, 52, 0, 0.22)";
    ctx.beginPath(); ctx.roundRect(x + 6, startY + 10, cardW, cardH, 20); ctx.fill();

    // Glossy 2000s Orange VHS plastic shell
    const tapeGrad = ctx.createLinearGradient(x, startY, x, startY + cardH);
    tapeGrad.addColorStop(0, "#FF8F24");
    tapeGrad.addColorStop(1, "#F05900");
    ctx.fillStyle = tapeGrad;
    ctx.beginPath(); ctx.roundRect(x, startY, cardW, cardH, 20); ctx.fill();

    // Top cocoa window
    ctx.fillStyle = "#2B1508";
    ctx.beginPath(); ctx.roundRect(x + 14, startY + 14, cardW - 28, 42, 10); ctx.fill();
    ctx.fillStyle = "#FFD400";
    ctx.font = '700 12px "Space Mono", monospace';
    ctx.fillText(`0${i + 1} · ${ep.show.toUpperCase().slice(0, 16)}`, x + 24, startY + 40);

    // Cream paper sticker label
    ctx.fillStyle = "#FFFDF7";
    ctx.beginPath(); ctx.roundRect(x + 14, startY + 70, cardW - 28, 240, 12); ctx.fill();
    ctx.fillStyle = ep.color || "#66DC00";
    ctx.beginPath(); ctx.roundRect(x + 14, startY + 70, cardW - 28, 12, [12, 12, 0, 0]); ctx.fill();

    ctx.fillStyle = "#2B1508";
    ctx.font = '700 22px "Fredoka", sans-serif';
    const words = ep.title.replace(/[^\x20-\x7E]/g, "").trim().split(/\s+/);
    let line = "", y = startY + 124, lines = 0;
    words.forEach((w) => {
      if (lines >= 5) return;
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > cardW - 56 && line) {
        ctx.fillText(line, x + 26, y); line = w; y += 28; lines += 1;
      } else { line = test; }
    });
    if (line && lines < 5) ctx.fillText(line, x + 26, y);

    ctx.fillStyle = "#765642";
    ctx.font = '700 12px "Space Mono", monospace';
    ctx.fillText(`${ep.code} · FULL ${ep.runtime}`, x + 26, startY + 292);

    ctx.fillStyle = "#2B1508";
    ctx.beginPath(); ctx.roundRect(x + 14, startY + 324, cardW - 28, 42, 10); ctx.fill();
    ctx.fillStyle = "#8DF522";
    ctx.font = '700 12px "Space Mono", monospace';
    ctx.fillText(`SPLATBOX · ${ep.era}`, x + 26, startY + 350);
  });

  ctx.fillStyle = "#5A3822";
  ctx.font = '700 14px "Space Mono", monospace';
  ctx.fillText(`SPLATBOX · ${CATALOG.length} FULL 22-MINUTE 2000s CARTOON EPISODES · FREE IN BROWSER`, 62, H - 44);
}

function renderVhsView() {
  $("vhsStatsRow").innerHTML = `
    <div class="stat-tile"><strong>${state.stats.watchedIds.length}</strong><span>FULL EPS WATCHED</span></div>
    <div class="stat-tile"><strong>${state.vhs.size}</strong><span>ORANGE TAPES SAVED</span></div>
    <div class="stat-tile"><strong style="color:#48B800">${state.stats.slimes}</strong><span>SLIMES DROPPED</span></div>
    <div class="stat-tile"><strong>${CATALOG.length}</strong><span>FULL 22m EPISODES</span></div>
  `;
  drawOrangeVhsCard();

  const allPool = [...(HERO_DEFAULT?.episodes || []), ...CATALOG];
  const saved = [...state.vhs].map((id) => allPool.find((e) => String(e.id) === id)).filter(Boolean);
  if (!saved.length) {
    const picks = SERIES.slice(0, 3).map((s) => s.seasons[0].episodes[0]);
    $("savedVhsGrid").innerHTML = `
      <div class="quiz-card" style="grid-column:1/-1;text-align:center">
        <p class="view-sub" style="margin:0 auto 14px">Your Orange VHS shelf is empty. Click <strong>+ VHS</strong> on any 22-minute episode to build your starter pack.</p>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
          ${picks.map((e) => `<button class="gloss-btn-sm" data-quick-vhs="${e.id}" type="button">+ Add ${escapeHtml(e.show)} ${e.code}</button>`).join("")}
        </div>
      </div>
    `;
    $("savedVhsGrid").querySelectorAll("[data-quick-vhs]").forEach((b) => {
      b.addEventListener("click", () => toggleVhs(b.dataset.quickVhs));
    });
    return;
  }

  $("savedVhsGrid").innerHTML = saved.map(buildEpisodeCardHtml).join("");
  bindCardEvents($("savedVhsGrid"));
}

/* ==================== 2-STEP FREE PASS ==================== */
function openPassModal(epTitle = "") {
  const h = CONFIG.HANDLE;
  $("passHandleTxt").textContent = `@${h}`;
  $("passInput").placeholder = `https://x.com/${h}/status/...`;
  $("passFollowLink").href = `https://x.com/intent/follow?screen_name=${h}`;
  $("passFollowLink").textContent = `Follow @${h} on X ↗`;
  $("passStepLabel").textContent = "STEP 1 OF 2 · $0 FOREVER";
  $("passHeading").textContent = epTitle ? `Unlock ${epTitle} & all ${CATALOG.length} full episodes` : `Unlock all ${CATALOG.length} full 22-minute episodes`;
  $("passStep1").classList.remove("is-hidden");
  $("passStep2").classList.add("is-hidden");
  $("passErr").classList.add("is-hidden");
  $("passModal").classList.remove("is-hidden");
  $("passModal").setAttribute("aria-hidden", "false");
}

function closePassModal() {
  clearInterval(state.followTimer);
  $("passModal").classList.add("is-hidden");
  $("passModal").setAttribute("aria-hidden", "true");
}

function syncPassUI() {
  const full = state.unlocked || !CONFIG.GATE_ENABLED;
  $("passBtn").classList.toggle("is-unlocked", full);
  $("passBtnText").textContent = full ? `All ${CATALOG.length} Unlocked` : "Free Pass ($0)";
  renderSeasonBrowser();
}

function bindPassEvents() {
  $("footerX").textContent = `@${CONFIG.HANDLE}`;
  $("footerX").href = `https://x.com/${CONFIG.HANDLE}`;
  $("vhsLabelInput").value = `TAPE STACK BY @${CONFIG.HANDLE.toUpperCase()}`;

  const openOrToast = () => {
    if (state.unlocked || !CONFIG.GATE_ENABLED) showToast(`All ${CATALOG.length} full 22-minute episodes are unlocked!`);
    else openPassModal();
  };
  $("passBtn").addEventListener("click", openOrToast);
  $("specUnlockBtn").addEventListener("click", openOrToast);
  $("passCloseBtn").addEventListener("click", closePassModal);
  $("passModal").addEventListener("click", (e) => { if (e.target === $("passModal")) closePassModal(); });

  $("passPasteBtn").addEventListener("click", async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (txt) $("passInput").value = txt.trim();
    } catch { $("passInput").focus(); showToast("Paste your X post URL (Ctrl+V)"); }
  });

  const step1 = () => {
    const val = $("passInput").value.trim();
    const re = new RegExp(`^https?:\\/\\/(www\\.)?(x\\.com|twitter\\.com)\\/${CONFIG.HANDLE}\\/status\\/\\d{5,}`, "i");
    if (!re.test(val)) {
      $("passErr").textContent = `Paste a valid https://x.com/${CONFIG.HANDLE}/status/... link.`;
      $("passErr").classList.remove("is-hidden");
      return;
    }
    $("passErr").classList.add("is-hidden");
    $("passStepLabel").textContent = "STEP 2 OF 2 · ALMOST READY";
    $("passStep1").classList.add("is-hidden");
    $("passStep2").classList.remove("is-hidden");
  };
  $("passNextBtn").addEventListener("click", step1);
  $("passInput").addEventListener("keydown", (e) => { if (e.key === "Enter") step1(); });
  $("passBackBtn").addEventListener("click", () => {
    clearInterval(state.followTimer);
    $("passStepLabel").textContent = "STEP 1 OF 2 · $0 FOREVER";
    $("passStep2").classList.add("is-hidden");
    $("passStep1").classList.remove("is-hidden");
  });

  $("passFollowLink").addEventListener("click", () => {
    clearInterval(state.followTimer);
    let left = CONFIG.VERIFY_SECONDS;
    $("passTimerTxt").textContent = `Unlocking all ${CATALOG.length} full episodes in ${left}s...`;
    state.followTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearInterval(state.followTimer);
        state.unlocked = true;
        savePass();
        syncPassUI();
        closePassModal();
        showToast(`Free Pass active! All ${CATALOG.length} full episodes unlocked for 24h.`);
        if (state.pendingAction) {
          const fn = state.pendingAction;
          state.pendingAction = null;
          fn();
        }
      } else {
        $("passTimerTxt").textContent = `Unlocking all ${CATALOG.length} full episodes in ${left}s...`;
      }
    }, 1000);
  });
}

/* ==================== NAVIGATION, PARALLAX & GLOBAL EVENTS ==================== */
function switchView(v) {
  state.view = v;
  document.querySelectorAll(".nav-pill").forEach((b) => {
    const on = b.dataset.view === v;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll(".view-pane").forEach((p) => {
    p.classList.toggle("is-active", p.dataset.pane === v);
  });
  mountHeroVideoEmbed(PREVIEW_REEL_ITEMS[state.heroPreviewIdx]);
  if (v === "blocks") renderLiveBlocks();
  if (v === "quiz") renderQuiz();
  if (v === "vhs") renderVhsView();
}

function bindEvents() {
  $("brandBtn").addEventListener("click", () => switchView("episodes"));
  document.querySelectorAll(".nav-pill").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));

  $("themeToggleBtn").addEventListener("click", () => {
    state.nightMode = !state.nightMode;
    document.body.classList.toggle("night-mode", state.nightMode);
    $("themeIcon").textContent = state.nightMode ? "🌙" : "☀️";
    try { localStorage.setItem("splatbox_theme_v4", state.nightMode ? "night" : "day"); } catch {}
    showToast(state.nightMode ? "Late-Night Cocoa TV mode" : "Sunny 2000s Morning mode");
  });

  // Hero controls — Watch CatDog plays actual CatDog; any other show plays its S01E01!
  $("heroWatchBtn").addEventListener("click", () => {
    const item = PREVIEW_REEL_ITEMS[state.heroPreviewIdx];
    if (item?.slug === "catdog-live" && HERO_DEFAULT?.episodes?.length) {
      openTheater(HERO_DEFAULT.episodes[0], 0);
      return;
    }
    const s = getSeries(item?.firstShowSlug || state.activeSeriesSlug);
    const ep = s.seasons[0]?.episodes[0] || CATALOG[0];
    openTheater(ep, 0);
  });
  $("heroMuteBtn").addEventListener("click", () => {
    if (new URLSearchParams(window.location.search).get("mute") === "1") {
      showToast("Muted via URL parameter");
      return;
    }
    state.heroMuted = !state.heroMuted;
    updateHeroMuteUI();
    mountHeroVideoEmbed(PREVIEW_REEL_ITEMS[state.heroPreviewIdx]);
  });
  $("heroSlimeBtn").addEventListener("click", () => triggerSlime("heroSlimeLayer"));
  $("heroCyclePreviewBtn").addEventListener("click", () => {
    state.heroPreviewIdx = (state.heroPreviewIdx + 1) % PREVIEW_REEL_ITEMS.length;
    state.heroMuted = true;
    const item = PREVIEW_REEL_ITEMS[state.heroPreviewIdx];
    if (item && SERIES.some((s) => s.slug === item.slug)) {
      state.activeSeriesSlug = item.slug;
      state.activeSeasonIdx = 0;
      renderShowStrip();
      renderSeasonBrowser();
    }
    renderHeroShowcase();
  });
  $("scrollToCatalogBtn").addEventListener("click", () => {
    $("catalogSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Season & Episode dropdowns
  $("showSelect").addEventListener("change", () => selectSeries($("showSelect").value, true, true));
  $("seasonSelect").addEventListener("change", () => {
    state.activeSeasonIdx = Number($("seasonSelect").value);
    renderSeasonBrowser();
  });
  $("epSearchInput").addEventListener("input", () => {
    state.epFilterQuery = $("epSearchInput").value;
    renderSeasonBrowser();
  });

  // Theater modal controls
  $("thCloseBtn").addEventListener("click", closeTheater);
  $("theaterModal").addEventListener("click", (e) => { if (e.target === $("theaterModal")) closeTheater(); });
  $("thPrevBtn").addEventListener("click", () => stepTheaterEpisode(-1));
  $("thNextBtn").addEventListener("click", () => stepTheaterEpisode(1));
  $("thSlimeBtn").addEventListener("click", () => triggerSlime("thSlimeLayer"));
  $("thVhsBtn").addEventListener("click", () => { if (state.theaterEpId) toggleVhs(state.theaterEpId); });
  $("thSeasonSelect").addEventListener("change", () => {
    const cur = getEpById(state.theaterEpId);
    if (cur.seriesSlug === "catdog-live") return;
    const s = getSeries(cur.seriesSlug);
    const sn = s.seasons[Number($("thSeasonSelect").value)];
    if (sn && sn.episodes[0]) openTheater(sn.episodes[0], 0);
  });
  $("thEpSelect").addEventListener("change", () => openTheater(getEpById($("thEpSelect").value), 0));

  // Orange VHS Card Studio
  $("vhsLabelInput").addEventListener("input", drawOrangeVhsCard);
  $("downloadVhsBtn").addEventListener("click", () => {
    drawOrangeVhsCard();
    const a = document.createElement("a");
    a.download = `splatbox-orange-vhs-${Date.now()}.png`;
    a.href = $("vhsCanvas").toDataURL("image/png");
    a.click();
    showToast("Orange VHS PNG downloaded!");
  });
  $("shareVhsXBtn").addEventListener("click", () => {
    const top4 = getTop4Tapes();
    const txt = `my SPLATBOX 2000s Orange VHS starter pack:\n${top4.map((e, i) => `${i + 1}. ${e.show} (${e.code} · ${e.runtime})`).join("\n")}\n\n116 full 22-minute cartoon episodes free via @${CONFIG.HANDLE}\n${CONFIG.SITE_URL}`;
    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    if (e.shiftKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      state.demoMode = !state.demoMode;
      state.unlocked = state.demoMode;
      syncPassUI();
      showToast(state.demoMode ? `Creator Demo Mode: All ${CATALOG.length} full episodes unlocked` : "Standard preview mode restored");
    } else if (e.key === "Escape") {
      if (!$("passModal").classList.contains("is-hidden")) closePassModal();
      else if (state.theaterOpen) closeTheater();
    }
  });
}

function boot() {
  loadState();
  $("vhsCount").textContent = String(state.vhs.size);
  renderFloatingVault();
  renderShowStrip();
  renderHeroShowcase();
  bindPassEvents();
  bindEvents();
  syncPassUI();

  clearInterval(clockTimer);
  clockTimer = setInterval(() => {
    if (state.view === "blocks") renderLiveBlocks();
  }, 5000);
}

boot();
