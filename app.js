/* ==========================================================================
   SPLATBOX v6 — OpenSea-Style Dark/Light Cartoon Vault
   - Panoramic auto-swapping Hero Carousel with curated action clips (muted, no subs)
   - Right compact leaderboard directory + All 23 Shows Grid -> Dedicated Season/Episode Page
   - YouTube IFrame API custom bottom-left controls + 45% comfortable default volume
   ========================================================================== */

const CONFIG = {
  HANDLE: "0xsdy",
  SITE_URL: "https://splatbox.online",
  GATE_ENABLED: true,
  VERIFY_SECONDS: 4,
  PASS_HOURS: 24,
};

const SERIES = window.SPLATBOX_SERIES || [];
const CATALOG = window.SPLATBOX_CATALOG || [];

// Hand-picked borderless panoramic 13.5s continuous story scenes (preloaded in background, NO looping, zero YouTube pause UI!)
const FEATURED_SLIDES = [
  { slug: "catdog",            video: "assets/previews/catdog.mp4",            poster: "assets/previews/catdog.jpg",            note: "Classic CatDog Chaos" },
  { slug: "spongebob",         video: "assets/previews/spongebob.mp4",         poster: "assets/previews/spongebob.jpg",         note: "Bikini Bottom & Kamp Koral" },
  { slug: "loud-house",        video: "assets/previews/loud-house.mp4",        poster: "assets/previews/loud-house.jpg",        note: "Royal Woods Full Episodes" },
  { slug: "fairly-oddparents", video: "assets/previews/fairly-oddparents.mp4", poster: "assets/previews/fairly-oddparents.jpg", note: "18 Full 22-Minute Episodes" },
  { slug: "tmnt",              video: "assets/previews/tmnt.mp4",              poster: "assets/previews/tmnt.jpg",              note: "1987 & 2012 Ninja Action" },
  { slug: "totally-spies",     video: "assets/previews/totally-spies.mp4",     poster: "assets/previews/totally-spies.jpg",     note: "Season 1–7 Full HD Episodes" },
];
const CAROUSEL_MS = 11800;

const ICO_PLAY = `<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M5.5 3.8L16.2 10 5.5 16.2V3.8z" fill="currentColor"/></svg>`;
const ICO_PAUSE = `<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><rect x="4.5" y="3.8" width="4" height="12.4" rx="1.2" fill="currentColor"/><rect x="11.5" y="3.8" width="4" height="12.4" rx="1.2" fill="currentColor"/></svg>`;
const ICO_VOL_ON = `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 7.5h3.5L11 3.8v12.4L6.5 12.5H3z" fill="currentColor"/><path d="M13.8 7.2a3.8 3.8 0 010 5.6M15.8 4.8a7 7 0 010 10.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const ICO_VOL_MUTE = `<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 7.5h3.5L11 3.8v12.4L6.5 12.5H3z" fill="currentColor"/><path d="M13.5 7.5l4 5M17.5 7.5l-4 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>`;
const ICO_WIN_MUTE = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;
const ICO_WIN_SOUND = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="currentColor"/><path d="M15.5 8.5a4.8 4.8 0 010 7M18.3 5.8a8.6 8.6 0 010 12.4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`;
const ICO_MOON = `<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" fill="#FFD400" stroke="#FFD400" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const ICO_SUN = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="#FF7A00"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6" stroke="#FF7A00" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICO_HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

const $ = (id) => document.getElementById(id);

const LIVE_BLOCKS = [
  { ch: "CH 01", name: "NICKELODEON CLASSICS", color: "#FF6B00", slugs: ["catdog", "fairly-oddparents", "spongebob", "danny-phantom", "90s-nicktoons"] },
  { ch: "CH 02", name: "NICK LIVE-ACTION SITCOMS", color: "#EC4899", slugs: ["sam-and-cat", "game-shakers", "henry-danger", "thundermans", "big-time-rush", "nrdd", "victorious", "nickrewind", "drake-zoey"] },
  { ch: "CH 03", name: "MODERN HITS & CARTOONS", color: "#FF7A00", slugs: ["loud-house", "gravity-falls", "adventure-time", "gumball", "casagrandes", "patrick-star", "rock-paper", "big-nate"] },
  { ch: "CH 04", name: "TURTLE POWER & ACTION", color: "#5FD100", slugs: ["tmnt", "ben-10", "sonic", "yugioh", "code-lyoko", "avatar"] },
  { ch: "CH 05", name: "TOTALLY SPIES! & WINX", color: "#FF2E88", slugs: ["totally-spies", "winx-club"] },
  { ch: "CH 06", name: "SLAPSTICK & COMEDY", color: "#F59E0B", slugs: ["garfield", "oggy", "zig-sharko", "inspector-gadget", "cn-classics", "shaun-pink"] },
];

const QUIZ_QUESTIONS = [
  {
    q: "It's Saturday morning with a bowl of Nesquik. What goes on TV first?",
    opts: [
      { title: "CatDog & The Fairly OddParents", sub: "Pure Nickelodeon chaos", slug: "fairly-oddparents" },
      { title: "The Loud House & Casagrandes", sub: "Big family comedy & pranks", slug: "loud-house" },
      { title: "TMNT & Sonic X action", sub: "Fast fights & speed", slug: "tmnt" },
      { title: "Oggy, Garfield & Zig & Sharko", sub: "Non-stop visual slapstick", slug: "oggy" },
    ],
  },
  {
    q: "Pick your dream cartoon item:",
    opts: [
      { title: "WOOHP Compowder gadget", sub: "Totally Spies! missions", slug: "totally-spies" },
      { title: "Millennium Puzzle deck", sub: "It's time to duel!", slug: "yugioh" },
      { title: "Fairy magic wand", sub: "Infinite wishes", slug: "fairly-oddparents" },
      { title: "Inspector Gadget's hat", sub: "Go-Go-Gadget helicopter!", slug: "inspector-gadget" },
    ],
  },
  {
    q: "Choose your favorite cartoon hangout:",
    opts: [
      { title: "Royal Woods Loud House", sub: "11 siblings, zero quiet", slug: "loud-house" },
      { title: "Alfea College for Fairies", sub: "Spells & Magix dimension", slug: "winx-club" },
      { title: "NYC Sewer Arcade Lair", sub: "Pizza & martial arts", slug: "tmnt" },
      { title: "The Four Nations sky bison", sub: "Avatar adventures", slug: "avatar" },
    ],
  },
  {
    q: "Pick the vibe you binge most:",
    opts: [
      { title: "Full 22-minute mystery & sci-fi arcs", sub: "Code Lyoko & Avatar", slug: "code-lyoko" },
      { title: "Pure chaotic comedy episodes", sub: "Rock Paper Scissors & Big Nate", slug: "rock-paper" },
      { title: "Classic 90s/2000s Nicktoons", sub: "CatDog, Rugrats & Hey Arnold!", slug: "catdog" },
      { title: "Old-school Cartoon Network hits", sub: "Powerpuff Girls & Ed Edd n Eddy", slug: "cn-classics" },
    ],
  },
  {
    q: "Who was your favorite cartoon menace?",
    opts: [
      { title: "Shredder & Krang", sub: "Classic 1987 villains", slug: "tmnt" },
      { title: "The Cockroaches (Joey, Dee Dee & Marky)", sub: "Unstoppable slapstick chaos", slug: "oggy" },
      { title: "Mr. Crocker yelling FAIRIES!", sub: "Peak Nickelodeon comedy", slug: "fairly-oddparents" },
      { title: "XANA hacking the real world", sub: "Genuinely intense 2000s sci-fi", slug: "code-lyoko" },
    ],
  },
  {
    q: "Someone hits the green Slime button on screen:",
    opts: [
      { title: "Slime them right back", sub: "Classic Nickelodeon move", slug: "catdog" },
      { title: "Turn it into a family prank war", sub: "Luan Loud approves", slug: "loud-house" },
      { title: "Dodge it at Sonic speed", sub: "Too fast for slime", slug: "sonic" },
      { title: "Keep eating lasagna on the couch", sub: "Garfield mode", slug: "garfield" },
    ],
  },
];

const QUIZ_PERSONAS = {
  catdog: { name: "The 1998 Orange VHS Legend", desc: "CatDog, Rugrats & Hey Arnold! — pure golden-era Nickelodeon runs in your veins." },
  "fairly-oddparents": { name: "The Nesquik & Nicktoons Kid", desc: "Bright Saturday mornings, Cosmo & Wanda wish disasters, and zero chill." },
  "loud-house": { name: "The Royal Woods Chaos Captain", desc: "You love big-family comedy, pranks, and high-energy modern Nicktoons." },
  tmnt: { name: "The Sewer Pizza Strategist", desc: "Action intros, martial arts, and full 22-minute battles forever." },
  "totally-spies": { name: "The Jetix Morning Legend", desc: "Gadgets, missions, and bingeing straight from Season 1 Episode 1." },
  "winx-club": { name: "The Alfea Season-1 Completionist", desc: "You watch full arcs in order and know every transformation theme by heart." },
  avatar: { name: "The Avatar State Binge Master", desc: "You came for cartoons and stayed for unforgettable storytelling." },
  oggy: { name: "The Non-Stop Slapstick Fan", desc: "Oggy, Zig & Sharko & Garfield — pure visual comedy that never gets old." },
  yugioh: { name: "The Duelist Kingdom Legend", desc: "You still believe in the Heart of the Cards." },
  sonic: { name: "The Supersonic Saturday Runner", desc: "Fast pacing, epic theme songs, and pure 2000s action energy." },
  "inspector-gadget": { name: "The Go-Go-Gadget Archivist", desc: "Classic detective cartoons & timeless morning nostalgia." },
  "code-lyoko": { name: "The Cyber-World Night Owl", desc: "Real stakes, 2000s sci-fi lore, and peak episode arcs." },
  "rock-paper": { name: "The Absurd Comedy Connoisseur", desc: "Modern roommate chaos, Big Nate pranks & zero serious moments." },
  "cn-classics": { name: "The Golden-Era Channel Flipper", desc: "Nickelodeon, Cartoon Network, Jetix — you watched every single channel." },
  garfield: { name: "The Cozy Cereal-Bowl Philosopher", desc: "No alarms, warm Nesquik, and timeless classic cartoons all morning." },
};

const state = {
  view: "episodes",
  detailSlug: null,
  slideIdx: 0,
  catFilter: "all",
  sideCat: "all",
  sideSearch: "",
  showSearch: "",
  activeSeasonIdx: 0,
  epSearch: "",
  theaterOpen: false,
  theaterEpId: null,
  playerVol: 45, // Comfortable 45% starting volume!
  playerSpeed: 1,
  captionsOn: false, // Subtitles OFF by default!
  heroSoundOn: false, // Hero preview starts muted; unmuting sets gentle 40% vol & pauses auto-swipe!
  nightMode: true,
  unlocked: false,
  demoMode: false,
  pendingAction: null,
  followTimer: null,
  vhs: new Set(),
  favShows: new Set(),
  stats: { watchedIds: [], slimes: 0 },
  quizStep: 0,
  quizScores: {},
  quizDone: false,
};

let toastTimer = null;
let clockTimer = null;
let carouselTimer = null;
let ytPlayer = null;
let ytPollTimer = null;
let pendingYtMount = null;

window.onYouTubeIframeAPIReady = () => {
  if (typeof pendingYtMount === "function") {
    const fn = pendingYtMount;
    pendingYtMount = null;
    fn();
  }
};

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

function thumbCls(url) {
  // Crop YouTube's legacy 4:3 hqdefault letterbox bars automatically
  return String(url || "").includes("hqdefault.jpg") ? "is-43-crop" : "";
}

/* ==================== THEME & PERSISTENCE ==================== */
function applyTheme(isDark) {
  state.nightMode = isDark;
  document.documentElement.classList.toggle("night-mode", isDark);
  document.body.classList.toggle("night-mode", isDark);
  $("themeIcon").innerHTML = isDark ? ICO_MOON : ICO_SUN;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#110B08" : "#FFF9EE");
}

function loadState() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("demo") === "1") { state.demoMode = true; state.unlocked = true; }
  if (params.get("theme") === "light") applyTheme(false);
  else if (params.get("theme") === "dark") applyTheme(true);
  else {
    try {
      applyTheme(localStorage.getItem("splatbox_theme_v6") !== "day");
    } catch { applyTheme(true); }
  }
  try {
    const pass = JSON.parse(localStorage.getItem("splatbox_pass_v1") || "null");
    if (pass && pass.exp && Date.now() < pass.exp) state.unlocked = true;
  } catch {}
  try {
    const saved = JSON.parse(localStorage.getItem("splatbox_vhs_v5") || "[]");
    if (Array.isArray(saved)) state.vhs = new Set(saved.map(String));
  } catch {}
  try {
    const fshows = JSON.parse(localStorage.getItem("splatbox_favshows_v1") || "[]");
    if (Array.isArray(fshows)) state.favShows = new Set(fshows.map(String));
  } catch {}
  try {
    const st = JSON.parse(localStorage.getItem("splatbox_stats_v1") || "null");
    if (st) {
      state.stats.watchedIds = Array.isArray(st.watchedIds) ? st.watchedIds : [];
      state.stats.slimes = Number(st.slimes) || 0;
    }
  } catch {}
}

function savePass() { try { localStorage.setItem("splatbox_pass_v1", JSON.stringify({ exp: Date.now() + CONFIG.PASS_HOURS * 3600 * 1000 })); } catch {} }
function saveVhs() {
  try { localStorage.setItem("splatbox_vhs_v5", JSON.stringify([...state.vhs])); } catch {}
  try { localStorage.setItem("splatbox_favshows_v1", JSON.stringify([...state.favShows])); } catch {}
  $("vhsCount").textContent = String(state.favShows.size + state.vhs.size);
}
function saveStats() { try { localStorage.setItem("splatbox_stats_v1", JSON.stringify(state.stats)); } catch {} }

function isFreeEp(ep) { return (!CONFIG.GATE_ENABLED || state.unlocked || state.demoMode) ? true : Boolean(ep.free); }
function getSeries(slug) { return SERIES.find((s) => s.slug === slug) || SERIES[0]; }
function getEpById(id) { return CATALOG.find((e) => String(e.id) === String(id)) || CATALOG[0]; }

/* ==================== OPENSEA-STYLE INFINITE HORIZONTAL SWIPE CAROUSEL ==================== */
const carousel = {
  trackPos: 1, // 1..N are real slides; 0 = clone of last, N+1 = clone of first
  sliding: false,
  hoverPaused: false,
  snapTimer: null,
  dragActive: false,
  dragStartX: 0,
  dragDeltaX: 0,
  wasDragged: false,
};

function buildSlideHtml(slide, idx, isClone = false) {
  const s = getSeries(slide.slug);
  const eps = s.seasons.flatMap((sn) => sn.episodes);
  const firstEp = eps[0] || CATALOG[0];
  return `
    <div class="os-slide" data-slide-idx="${idx}" data-clone="${isClone ? "1" : "0"}">
      <div class="os-banner-media">
        <img class="os-bg-img" src="${slide.poster}" alt="${escapeHtml(s.title)}" draggable="false" />
        <video class="os-bg-vid" muted playsinline disablepictureinpicture preload="none" poster="${slide.poster}" data-src="${slide.video}"></video>
      </div>
      <div class="os-banner-scrim" aria-hidden="true"></div>
      <div class="os-banner-bottom">
        <div class="os-banner-info">
          <div class="os-title-row">
            <h1 class="os-banner-title" data-open-slide-show="${s.slug}">${escapeHtml(s.title)}</h1>
          </div>
          <p class="os-banner-by">By ${escapeHtml(s.network)} · ${escapeHtml(s.genre)} · ${escapeHtml(slide.note)}</p>
          <div class="os-stats-box" data-open-slide-show="${s.slug}" style="cursor:pointer">
            <div class="os-stat-cell"><span>SEASONS</span><strong>${s.seasons.length} ${s.seasons.length === 1 ? "Season" : "Seasons"}</strong></div>
            <div class="os-stat-cell"><span>EPISODES</span><strong>${s.totalEpisodes} Episodes</strong></div>
            <div class="os-stat-cell"><span>YEAR</span><strong>${escapeHtml(s.year)}</strong></div>
            <div class="os-stat-cell"><span>EPISODE 1</span><strong>${firstEp.code} · ${firstEp.runtime}</strong></div>
          </div>
        </div>
        <div class="os-mini-thumbs">
          ${eps.slice(0, 3).map((ep) => `
            <button class="os-mini-thumb" data-mini-ep="${ep.id}" type="button" title="${escapeHtml(ep.title)}">
              <img src="${ep.thumb}" class="${thumbCls(ep.thumb)}" alt="${escapeHtml(ep.title)}" draggable="false" />
              <span>${ep.code}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

function initHeroCarousel() {
  const track = $("osCarouselTrack");
  const n = FEATURED_SLIDES.length;
  const html = [
    buildSlideHtml(FEATURED_SLIDES[n - 1], n - 1, true),
    ...FEATURED_SLIDES.map((sl, i) => buildSlideHtml(sl, i, false)),
    buildSlideHtml(FEATURED_SLIDES[0], 0, true),
  ].join("");
  track.innerHTML = html;

  // Bind clicks inside slides (title, glass stats box, 3 mini episode thumbs)
  track.querySelectorAll("[data-open-slide-show]").forEach((el) => {
    el.style.cursor = "pointer";
    el.addEventListener("click", (e) => {
      if (carousel.wasDragged) return;
      e.stopPropagation();
      openShowDetail(el.dataset.openSlideShow, true);
    });
  });
  track.querySelectorAll("[data-mini-ep]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (carousel.wasDragged) return;
      e.stopPropagation();
      openTheater(getEpById(btn.dataset.miniEp), 0);
    });
  });

  // Seamless infinite loop wrap after slide transition ends
  track.addEventListener("transitionend", (e) => {
    if (e.target !== track || e.propertyName !== "transform") return;
    finalizeCarouselSnap();
  });

  // Mouse & touch horizontal finger-swipe drag support (just like OpenSea!)
  const banner = $("osBanner");
  const onPointerDown = (clientX, target) => {
    if (target.closest("button, .os-mini-thumb, .os-stats-box, .os-banner-title")) return;
    finalizeCarouselSnap();
    carousel.dragActive = true;
    carousel.wasDragged = false;
    carousel.dragStartX = clientX;
    carousel.dragDeltaX = 0;
    banner.classList.add("is-dragging");
    track.classList.remove("is-animating");
    clearInterval(carouselTimer);
  };
  const onPointerMove = (clientX) => {
    if (!carousel.dragActive) return;
    carousel.dragDeltaX = clientX - carousel.dragStartX;
    if (Math.abs(carousel.dragDeltaX) > 8) carousel.wasDragged = true;
    // Pre-play whichever neighbor we're pulling into view so both videos move during drag!
    const incomingPos = carousel.dragDeltaX < 0 ? carousel.trackPos + 1 : carousel.trackPos - 1;
    warmSlideAtTrackPos(incomingPos, true);
    track.style.transform = `translate3d(calc(${-carousel.trackPos * 100}% + ${carousel.dragDeltaX}px), 0, 0)`;
  };
  const onPointerUp = () => {
    if (!carousel.dragActive) return;
    carousel.dragActive = false;
    banner.classList.remove("is-dragging");
    const thresh = Math.min(80, banner.clientWidth * 0.14);
    if (carousel.dragDeltaX < -thresh) stepCarousel(1);
    else if (carousel.dragDeltaX > thresh) stepCarousel(-1);
    else {
      track.classList.add("is-animating");
      track.style.transform = `translate3d(${-carousel.trackPos * 100}%, 0, 0)`;
      restartCarouselTimer();
    }
    setTimeout(() => { carousel.wasDragged = false; }, 120);
  };

  banner.addEventListener("mousedown", (e) => onPointerDown(e.clientX, e.target));
  window.addEventListener("mousemove", (e) => onPointerMove(e.clientX));
  window.addEventListener("mouseup", onPointerUp);
  banner.addEventListener("touchstart", (e) => { if (e.touches[0]) onPointerDown(e.touches[0].clientX, e.target); }, { passive: true });
  banner.addEventListener("touchmove", (e) => { if (e.touches[0]) onPointerMove(e.touches[0].clientX); }, { passive: true });
  banner.addEventListener("touchend", onPointerUp);

  banner.addEventListener("mouseenter", () => {
    carousel.hoverPaused = true;
    banner.closest(".os-banner-wrap")?.classList.add("is-paused");
    clearInterval(carouselTimer);
  });
  banner.addEventListener("mouseleave", () => {
    carousel.hoverPaused = false;
    if (!state.heroSoundOn) {
      banner.closest(".os-banner-wrap")?.classList.remove("is-paused");
      restartCarouselTimer();
    }
  });

  // Render indicator bars once and sync initial state
  setTrackPosImmediate(1);
  updateHeroChrome(true);
  // Preload slide 0 immediately, then proactively buffer neighbors (Slide 1 & Last) while Slide 0 plays!
  syncCarouselVideos();
  setTimeout(() => preloadNeighborSlides(), 350);
}

function setTrackPosImmediate(pos) {
  const track = $("osCarouselTrack");
  if (!track) return;
  carousel.trackPos = pos;
  track.classList.remove("is-animating");
  track.style.transform = `translate3d(${-pos * 100}%, 0, 0)`;
}

function finalizeCarouselSnap() {
  clearTimeout(carousel.snapTimer);
  const n = FEATURED_SLIDES.length;
  const track = $("osCarouselTrack");
  carousel.sliding = false;
  if (!track) return;
  if (carousel.trackPos === n + 1) {
    setTrackPosImmediate(1);
    void track.offsetWidth;
  } else if (carousel.trackPos === 0) {
    setTrackPosImmediate(n);
    void track.offsetWidth;
  }
  syncCarouselVideos();
  preloadNeighborSlides();
}

function stepCarousel(delta) {
  const n = FEATURED_SLIDES.length;
  const track = $("osCarouselTrack");
  if (!track) return;
  if (carousel.sliding) finalizeCarouselSnap();

  const targetPos = carousel.trackPos + delta;
  carousel.trackPos = Math.max(0, Math.min(n + 1, targetPos));
  state.slideIdx = (state.slideIdx + delta + n) % n;
  carousel.sliding = true;

  // Start playing the incoming slide BEFORE the horizontal glide begins — ZERO black screen, TWO live cartoons gliding!
  warmSlideAtTrackPos(carousel.trackPos, true);

  track.classList.add("is-animating");
  track.style.transform = `translate3d(${-carousel.trackPos * 100}%, 0, 0)`;
  updateHeroChrome(true);

  clearTimeout(carousel.snapTimer);
  carousel.snapTimer = setTimeout(finalizeCarouselSnap, 740);
}

function goToSlide(targetIdx) {
  const n = FEATURED_SLIDES.length;
  const clamped = ((targetIdx % n) + n) % n;
  if (clamped === state.slideIdx) return;
  const track = $("osCarouselTrack");
  if (!track) return;
  if (carousel.sliding) finalizeCarouselSnap();

  state.slideIdx = clamped;
  carousel.trackPos = clamped + 1;
  carousel.sliding = true;
  warmSlideAtTrackPos(carousel.trackPos, true);

  track.classList.add("is-animating");
  track.style.transform = `translate3d(${-carousel.trackPos * 100}%, 0, 0)`;
  updateHeroChrome(true);

  clearTimeout(carousel.snapTimer);
  carousel.snapTimer = setTimeout(finalizeCarouselSnap, 740);
}

function updateHeroChrome(resetTimer = false) {
  const slide = FEATURED_SLIDES[state.slideIdx] || FEATURED_SLIDES[0];
  const s = getSeries(slide.slug);
  const firstEp = s.seasons[0]?.episodes[0] || CATALOG[0];
  $("osBannerCh").textContent = `${s.network} · LIVE PREVIEW`;
  $("heroWatchBtn").textContent = `▶ Watch ${firstEp.code}`;
  syncHeroSoundUI();

  $("osDots").innerHTML = FEATURED_SLIDES.map((_, i) => `
    <button class="os-dot ${i === state.slideIdx ? "is-active" : ""}" data-sdot="${i}" type="button" aria-label="Slide ${i + 1}">
      <span class="os-dot-fill"></span>
    </button>
  `).join("");
  $("osDots").querySelectorAll("[data-sdot]").forEach((b) => {
    b.addEventListener("click", () => goToSlide(Number(b.dataset.sdot)));
  });

  if (resetTimer) restartCarouselTimer();
}

function syncHeroSoundUI() {
  const btn = $("heroSoundBtn");
  const wrap = $("osBanner")?.closest(".os-banner-wrap");
  if (btn) {
    btn.classList.toggle("is-unmuted", state.heroSoundOn);
    btn.innerHTML = state.heroSoundOn ? ICO_WIN_SOUND : ICO_WIN_MUTE;
    btn.title = state.heroSoundOn
      ? "Sound ON (40%) · Auto-swipe paused — click to mute & resume"
      : "Muted · Click to enable preview sound (40%)";
  }
  if (wrap) {
    wrap.classList.toggle("is-paused", state.heroSoundOn || carousel.hoverPaused);
  }
}

function setHeroSound(on, silent = false) {
  state.heroSoundOn = Boolean(on);
  syncHeroSoundUI();
  syncCarouselVideos();
  if (state.heroSoundOn) {
    clearInterval(carouselTimer);
    if (!silent) showToast("Preview sound ON (40%) · Stay on this show");
  } else {
    restartCarouselTimer();
    if (!silent) showToast("Preview muted · Auto-swipe resumed");
  }
}

function ensureVideoLoaded(vid) {
  if (!vid) return;
  if (!vid.dataset.loaded) {
    vid.dataset.loaded = "1";
    vid.src = vid.dataset.src;
    vid.preload = "auto";
    vid.muted = true;
    const markReady = () => vid.classList.add("is-ready");
    vid.addEventListener("loadeddata", markReady, { once: true });
    vid.addEventListener("playing", markReady, { once: true });
    if (vid.readyState >= 2) markReady();
    vid.load();
  }
}

function warmSlideAtTrackPos(pos, shouldPlay = false) {
  const params = new URLSearchParams(window.location.search);
  const stillMode = params.get("still") === "1";
  const forceMute = params.get("mute") === "1";
  if (stillMode) return;
  const track = $("osCarouselTrack");
  if (!track) return;
  const slideEl = track.children[pos];
  if (!slideEl) return;
  const vid = slideEl.querySelector("video.os-bg-vid");
  if (!vid) return;
  ensureVideoLoaded(vid);
  if (shouldPlay && state.view === "episodes" && state.detailSlug === null && !state.theaterOpen) {
    // If sound is ON, smoothly transfer 40% audio immediately onto the incoming slide while muting old slides!
    if (state.heroSoundOn && !forceMute) {
      [...track.children].forEach((el, i) => {
        if (i !== pos) { const v = el.querySelector("video.os-bg-vid"); if (v) v.muted = true; }
      });
      vid.volume = 0.40;
      vid.muted = false;
      vid.loop = true;
    } else {
      vid.muted = true;
    }
    try { if (vid.currentTime > 11.5 || vid.ended) vid.currentTime = 0; } catch {}
    vid.play().catch(() => {});
  }
}

function preloadNeighborSlides() {
  const stillMode = new URLSearchParams(window.location.search).get("still") === "1";
  if (stillMode) return;
  const n = FEATURED_SLIDES.length;
  // Preload NEXT slide, PREV slide, AND wrap clones while current slide plays so every transition is 0ms instant!
  const nextPos = carousel.trackPos + 1;
  const prevPos = carousel.trackPos - 1;
  if (nextPos <= n + 1) warmSlideAtTrackPos(nextPos, false);
  if (prevPos >= 0) warmSlideAtTrackPos(prevPos, false);
  if (carousel.trackPos === n) warmSlideAtTrackPos(1, false);
  if (carousel.trackPos === 1) warmSlideAtTrackPos(n, false);
}

function syncCarouselVideos() {
  const params = new URLSearchParams(window.location.search);
  const stillMode = params.get("still") === "1";
  const forceMute = params.get("mute") === "1";
  const track = $("osCarouselTrack");
  if (!track) return;
  const activeVisible = !stillMode && state.view === "episodes" && state.detailSlug === null && !state.theaterOpen;
  if (!activeVisible && state.heroSoundOn) {
    state.heroSoundOn = false;
    syncHeroSoundUI();
  }
  [...track.children].forEach((slideEl, idx) => {
    const vid = slideEl.querySelector("video.os-bg-vid");
    if (!vid) return;
    if (activeVisible && idx === carousel.trackPos) {
      ensureVideoLoaded(vid);
      const wantSound = state.heroSoundOn && !forceMute;
      vid.volume = 0.40; // Gentle 40% preview volume — never startles visitors!
      vid.muted = !wantSound;
      vid.loop = state.heroSoundOn; // When sound is ON, stay on this preview continuously without skipping!
      try { if (vid.ended) vid.currentTime = 0; } catch {}
      vid.onended = () => {
        if (!state.heroSoundOn && !carousel.hoverPaused && !carousel.dragActive && state.view === "episodes" && state.detailSlug === null && !state.theaterOpen) {
          stepCarousel(1);
        }
      };
      vid.play().catch(() => {});
    } else {
      vid.onended = null;
      vid.muted = true;
      vid.loop = false;
      try { vid.pause(); } catch {}
    }
  });
}

function renderHeroBanner(resetAuto = false) {
  updateHeroChrome(resetAuto);
  syncCarouselVideos();
  if (resetAuto) preloadNeighborSlides();
}

function mountHeroMedia() {
  syncCarouselVideos();
}

function restartCarouselTimer() {
  clearInterval(carouselTimer);
  const stillMode = new URLSearchParams(window.location.search).get("still") === "1";
  if (stillMode || carousel.hoverPaused || state.heroSoundOn) return;
  carouselTimer = setInterval(() => {
    if (state.view === "episodes" && state.detailSlug === null && !state.theaterOpen && !carousel.dragActive && !carousel.hoverPaused && !state.heroSoundOn) {
      stepCarousel(1);
    }
  }, CAROUSEL_MS);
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

/* ==================== RIGHT COMPACT OPENSEA SIDEBAR (NO CHECKMARKS + LIVE SEARCH!) ==================== */
function renderRightSidebar() {
  const sq = state.sideSearch.trim().toLowerCase();
  const list = SERIES.filter((s) => {
    if (state.sideCat !== "all" && s.category !== state.sideCat) return false;
    if (sq) {
      const hay = `${s.title} ${s.genre} ${s.network} ${s.year}`.toLowerCase();
      if (!hay.includes(sq)) return false;
    }
    return true;
  });

  if (!list.length) {
    $("osSideList").innerHTML = `<div class="hsearch-empty">No shows matched "${escapeHtml(state.sideSearch)}"</div>`;
    return;
  }

  $("osSideList").innerHTML = list.map((s) => `
    <button class="os-side-row" data-side-slug="${s.slug}" type="button">
      <span class="os-side-show">
        <img class="os-side-thumb" src="${s.thumb}" alt="${escapeHtml(s.title)}" loading="lazy" />
        <span class="os-side-name">${escapeHtml(s.title)}</span>
      </span>
      <span class="os-side-s">${s.seasons.length}S</span>
      <span class="os-side-e">${s.totalEpisodes}</span>
    </button>
  `).join("");

  $("osSideList").querySelectorAll("[data-side-slug]").forEach((btn) => {
    btn.addEventListener("click", () => openShowDetail(btn.dataset.sideSlug, true));
  });
}

/* ==================== HOMEPAGE: ALL SHOWS GRID + HOVER HEART FAVORITES ==================== */
function buildShowCardHtml(s) {
  const isFav = state.favShows.has(s.slug);
  return `
    <article class="directory-card" role="button" tabindex="0" data-open-show="${s.slug}">
      <div class="dir-stripe" style="background:${s.color}"></div>
      <div class="dir-thumb">
        <img src="${s.thumb}" class="${thumbCls(s.thumb)}" alt="${escapeHtml(s.title)}" loading="lazy" />
        <span class="dir-yr">${escapeHtml(s.year)}</span>
        <span class="dir-net">${escapeHtml(s.network)}</span>
        <button class="fav-heart-btn ${isFav ? "is-fav" : ""}" data-fav-show="${s.slug}" type="button" title="${isFav ? "Remove from Watchlist" : "Add to Watchlist"}" aria-label="Favorite ${escapeHtml(s.title)}">
          ${ICO_HEART}
        </button>
      </div>
      <div class="dir-body">
        <h3 class="dir-title">${escapeHtml(s.title)}</h3>
        <span class="dir-genre">${escapeHtml(s.genre)}</span>
        <div class="dir-foot">
          <span class="dir-counts">${s.seasons.length} ${s.seasons.length === 1 ? "Season" : "Seasons"} · ${s.totalEpisodes} Eps</span>
          <span class="dir-open-tag">Episodes →</span>
        </div>
      </div>
    </article>
  `;
}

function bindShowCardEvents(root) {
  root.querySelectorAll("[data-open-show]").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-fav-show]")) return;
      openShowDetail(card.dataset.openShow, true);
    });
    card.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.target.closest("[data-fav-show]")) {
        e.preventDefault();
        openShowDetail(card.dataset.openShow, true);
      }
    });
  });
  root.querySelectorAll("[data-fav-show]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavShow(btn.dataset.favShow);
    });
  });
}

function toggleFavShow(slug) {
  const s = getSeries(slug);
  if (state.favShows.has(slug)) {
    state.favShows.delete(slug);
    showToast(`Removed ${s.title} from Watchlist`);
  } else {
    state.favShows.add(slug);
    showToast(`Added ${s.title} to Watchlist!`);
  }
  saveVhs();
  // Sync all heart buttons across the DOM cleanly
  document.querySelectorAll(`[data-fav-show="${slug}"]`).forEach((b) => {
    const on = state.favShows.has(slug);
    b.classList.toggle("is-fav", on);
    b.title = on ? "Remove from Watchlist" : "Add to Watchlist";
  });
  if (state.detailSlug === slug) syncDetailFavBtn();
  if (state.view === "vhs") renderVhsView();
}

function syncDetailFavBtn() {
  const btn = $("detailFavBtn");
  if (!btn || !state.detailSlug) return;
  const on = state.favShows.has(state.detailSlug);
  btn.classList.toggle("is-fav", on);
  $("detailFavTxt").textContent = on ? "In Watchlist" : "Add to Watchlist";
}

function renderAllShowsDirectory() {
  $("catAllCount").textContent = String(SERIES.length);
  const q = state.showSearch.trim().toLowerCase();

  const filtered = SERIES.filter((s) => {
    if (state.catFilter !== "all" && s.category !== state.catFilter) return false;
    if (q) {
      const hay = `${s.title} ${s.genre} ${s.network} ${s.year} ${s.tagline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    $("allShowsGrid").innerHTML = `
      <div class="quiz-card" style="grid-column:1/-1;text-align:center">
        <p class="view-sub" style="margin:0 auto 12px">No shows matched "${escapeHtml(state.showSearch)}".</p>
        <button class="gloss-btn-sm gloss-slime" id="resetShowsBtn" type="button">Show All ${SERIES.length} Shows</button>
      </div>
    `;
    $("resetShowsBtn")?.addEventListener("click", () => {
      state.catFilter = "all"; state.showSearch = ""; $("showSearchInput").value = "";
      $("catPills").querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("is-active", b.dataset.cat === "all"));
      renderAllShowsDirectory();
    });
    return;
  }

  $("allShowsGrid").innerHTML = filtered.map(buildShowCardHtml).join("");
  bindShowCardEvents($("allShowsGrid"));
}

/* ==================== DEDICATED SHOW DETAIL PAGE (SEASON -> EPISODE PICKER) ==================== */
function openShowDetail(slug, pushHash = true) {
  const s = getSeries(slug);
  state.view = "episodes";
  state.detailSlug = s.slug;
  state.activeSeasonIdx = 0;
  state.epSearch = "";
  $("epSearchInput").value = "";

  document.querySelectorAll(".nav-pill").forEach((b) => {
    const on = b.dataset.view === "episodes";
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll(".view-pane").forEach((p) => {
    p.classList.toggle("is-active", p.dataset.pane === "episodes");
  });

  $("showsHomeView").classList.add("is-hidden");
  $("showDetailView").classList.remove("is-hidden");
  mountHeroMedia(getSeries(FEATURED_SLIDES[state.slideIdx].slug), FEATURED_SLIDES[state.slideIdx]);

  if (pushHash && window.location.hash !== `#show/${s.slug}`) {
    history.pushState(null, "", `#show/${s.slug}`);
  }
  renderShowDetail();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToAllShows(pushHash = true) {
  state.detailSlug = null;
  $("showDetailView").classList.add("is-hidden");
  $("showsHomeView").classList.remove("is-hidden");
  if (pushHash && window.location.hash.startsWith("#show/")) {
    history.pushState(null, "", window.location.pathname + window.location.search);
  }
  renderHeroBanner(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderShowDetail() {
  const s = getSeries(state.detailSlug);
  if (state.activeSeasonIdx >= s.seasons.length) state.activeSeasonIdx = 0;
  const season = s.seasons[state.activeSeasonIdx];
  const firstEp = season.episodes[0] || s.seasons[0].episodes[0];

  $("backToShowsBtn").textContent = `← Back to All ${SERIES.length} Shows`;
  $("detailShowSelect").innerHTML = SERIES.map((x) => `<option value="${x.slug}" ${x.slug === s.slug ? "selected" : ""}>${escapeHtml(x.title)} (${x.totalEpisodes})</option>`).join("");

  $("detailPosterImg").src = s.thumb;
  $("detailPosterImg").className = thumbCls(s.thumb);
  $("detailPosterImg").alt = s.title;
  $("detailNetPill").textContent = s.network;
  $("detailCountsPill").textContent = `${s.seasons.length} ${s.seasons.length === 1 ? "SEASON" : "SEASONS"} · ${s.totalEpisodes} EPISODES`;
  $("detailYearPill").textContent = s.year;
  $("detailTitle").textContent = s.title;
  $("detailDesc").textContent = s.tagline;
  $("detailWatchFirstTxt").textContent = `WATCH ${firstEp.code} (${firstEp.runtime})`;
  syncDetailFavBtn();

  $("browserEyebrow").textContent = `${s.title.toUpperCase()} · SELECT SEASON & EPISODE`;
  $("browserTitle").textContent = season.label;

  $("seasonSelect").innerHTML = s.seasons.map((sn, i) => `<option value="${i}" ${i === state.activeSeasonIdx ? "selected" : ""}>${escapeHtml(sn.label)} (${sn.episodes.length})</option>`).join("");
  $("seasonTabs").innerHTML = s.seasons.map((sn, i) => `
    <button class="season-tab-btn ${i === state.activeSeasonIdx ? "is-active" : ""}" data-sidx="${i}" role="tab" aria-selected="${i === state.activeSeasonIdx}" type="button">
      <span>${escapeHtml(sn.label)}</span>
      <span class="season-cnt">${sn.episodes.length}</span>
    </button>
  `).join("");
  $("seasonTabs").querySelectorAll(".season-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => { state.activeSeasonIdx = Number(btn.dataset.sidx); renderShowDetail(); });
  });

  const q = state.epSearch.trim().toLowerCase();
  const pool = q
    ? s.seasons.flatMap((sn) => sn.episodes).filter((e) => `${e.code} ${e.title} ${e.seasonLabel}`.toLowerCase().includes(q))
    : season.episodes;

  if (!pool.length) {
    $("episodeGrid").innerHTML = `<div class="quiz-card" style="grid-column:1/-1;text-align:center"><p class="view-sub" style="margin:0 auto">No episodes matched "${escapeHtml(state.epSearch)}" in ${escapeHtml(s.title)}.</p></div>`;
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
      <div class="ep-thumb-btn" role="button" tabindex="0" data-watch-eid="${ep.id}" aria-label="Watch ${escapeHtml(ep.code)} ${escapeHtml(ep.title)}">
        <img src="${ep.thumb}" class="${thumbCls(ep.thumb)}" alt="${escapeHtml(ep.title)}" loading="lazy" />
        <span class="ep-hover-play"><span class="ep-hover-circle"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M6 4.2L16.2 10 6 15.8V4.2z" fill="currentColor"/></svg></span></span>
        <span class="b-epnum">${ep.code}</span>
        <span class="b-status ${free ? "is-free" : "is-pass"}">${free ? "FREE" : "PASS"}</span>
        <span class="b-dur">${ep.runtime}</span>
        <button class="fav-heart-btn ${saved ? "is-fav" : ""}" data-vhs-eid="${ep.id}" type="button" title="${saved ? "Remove from Watchlist" : "Add to Watchlist"}" aria-label="Save episode">
          ${ICO_HEART}
        </button>
      </div>
      <div class="ep-body">
        <h3 class="ep-title" data-watch-eid="${ep.id}">${escapeHtml(ep.title)}</h3>
        <div class="ep-foot">
          <span class="ep-ch">${escapeHtml(ep.seasonLabel)} · ${escapeHtml(ep.channel)}</span>
          <button class="ep-vhs-btn ${saved ? "is-saved" : ""}" data-vhs-eid="${ep.id}" type="button">${saved ? "♥ Saved" : "+ Watchlist"}</button>
        </div>
      </div>
    </article>
  `;
}

function bindCardEvents(root) {
  root.querySelectorAll("[data-watch-eid]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-vhs-eid]")) return;
      openTheater(getEpById(el.dataset.watchEid), 0);
    });
  });
  root.querySelectorAll("[data-vhs-eid]").forEach((btn) => {
    btn.addEventListener("click", (e) => { e.stopPropagation(); toggleVhs(btn.dataset.vhsEid); });
  });
}

/* ==================== THEATER MODAL (YOUTUBE IFRAME API + BOTTOM-LEFT CONTROLS + 45% VOL!) ==================== */
function fmtSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

function destroyYtPlayer() {
  clearInterval(ytPollTimer);
  pendingYtMount = null;
  if (ytPlayer && typeof ytPlayer.destroy === "function") {
    try { ytPlayer.destroy(); } catch {}
  }
  ytPlayer = null;
  $("thYtMount").innerHTML = "";
}

function forceDisableCaptions(player) {
  if (!player) return;
  try { player.unloadModule("captions"); } catch {}
  try { player.unloadModule("cc"); } catch {}
  try { player.setOption("captions", "track", {}); } catch {}
  try { player.setOption("cc", "track", {}); } catch {}
}

function syncCcBtn() {
  const btn = $("plCcBtn");
  if (!btn) return;
  btn.classList.toggle("is-on", state.captionsOn);
  btn.title = state.captionsOn ? "Subtitles ON (click to hide)" : "Subtitles OFF (click to enable)";
}

function openTheater(ep, startSec = 0) {
  if (!ep) return;
  if (!isFreeEp(ep)) {
    state.pendingAction = () => openTheater(ep, startSec);
    openPassModal(`${ep.show} ${ep.code}`);
    return;
  }

  state.theaterOpen = true;
  state.theaterEpId = ep.id;
  mountHeroMedia(getSeries(FEATURED_SLIDES[state.slideIdx].slug), FEATURED_SLIDES[state.slideIdx]);

  if (!state.stats.watchedIds.includes(String(ep.id))) {
    state.stats.watchedIds.push(String(ep.id));
    saveStats();
  }

  const s = getSeries(ep.seriesSlug);
  const seasonIdx = Math.max(0, s.seasons.findIndex((sn) => sn.episodes.some((x) => String(x.id) === String(ep.id))));
  const season = s.seasons[seasonIdx];

  $("thCode").textContent = `${ep.code} · ${ep.runtime}`;
  $("thShow").textContent = s.title;
  $("thShow").style.background = s.color;
  $("thTitle").textContent = ep.title;
  $("thStripLabel").textContent = `${s.title.toUpperCase()} · ${season.label.toUpperCase()}`;

  $("thSeasonSelect").innerHTML = s.seasons.map((sn, i) => `<option value="${i}" ${i === seasonIdx ? "selected" : ""}>${escapeHtml(sn.label)}</option>`).join("");
  $("thEpSelect").innerHTML = season.episodes.map((e) => `<option value="${e.id}" ${String(e.id) === String(ep.id) ? "selected" : ""}>${e.code} (${e.runtime}) — ${escapeHtml(e.title.slice(0, 30))}</option>`).join("");
  $("thVhsBtn").textContent = state.vhs.has(String(ep.id)) ? "♥ Saved" : "+ Watchlist";

  $("thEpStrip").innerHTML = season.episodes.map((e) => `
    <button class="th-ep-chip ${String(e.id) === String(ep.id) ? "is-active" : ""}" data-thep="${e.id}" type="button">
      ${e.code} (${e.runtime})${!isFreeEp(e) ? " 🔒" : ""} · ${escapeHtml(e.title.slice(0, 24))}
    </button>
  `).join("");
  $("thEpStrip").querySelectorAll("[data-thep]").forEach((b) => {
    b.addEventListener("click", () => openTheater(getEpById(b.dataset.thep), 0));
  });

  $("theaterModal").classList.remove("is-hidden");
  $("theaterModal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  // Mount YouTube IFrame API player with controls=0, forced captions OFF by default, centered SVG controls, and 45% volume!
  destroyYtPlayer();
  state.captionsOn = false;
  syncCcBtn();
  const forceMute = new URLSearchParams(window.location.search).get("mute") === "1";
  $("plVol").value = String(forceMute ? 0 : state.playerVol);
  $("plMuteBtn").innerHTML = forceMute ? ICO_VOL_MUTE : ICO_VOL_ON;
  $("plPlayBtn").innerHTML = ICO_PAUSE;
  $("plTime").textContent = `0:00 / ${ep.runtime}`;
  $("plSeek").value = "0";

  const mountApiPlayer = () => {
    if (!state.theaterOpen || String(state.theaterEpId) !== String(ep.id)) return;
    $("thYtMount").innerHTML = "";
    const holder = document.createElement("div");
    holder.id = "ytApiNode";
    $("thYtMount").appendChild(holder);
    ytPlayer = new window.YT.Player("ytApiNode", {
      videoId: ep.ytId,
      host: "https://www.youtube-nocookie.com",
      playerVars: {
        autoplay: 1,
        controls: 0,
        cc_load_policy: 0,
        iv_load_policy: 3,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        start: Math.floor(startSec || 0),
        mute: forceMute ? 1 : 0,
      },
      events: {
        onReady: (ev) => {
          if (forceMute) {
            ev.target.mute();
          } else {
            ev.target.unMute();
            ev.target.setVolume(state.playerVol);
          }
          ev.target.setPlaybackRate(state.playerSpeed);
          if (!state.captionsOn) forceDisableCaptions(ev.target);
          ev.target.playVideo();
          startPlayerPoll();
        },
        onApiChange: (ev) => {
          if (!state.captionsOn) forceDisableCaptions(ev.target);
        },
        onStateChange: (ev) => {
          if (ev.data === 1) {
            $("plPlayBtn").innerHTML = ICO_PAUSE;
            if (!state.captionsOn) {
              forceDisableCaptions(ev.target);
              setTimeout(() => { if (!state.captionsOn && ytPlayer) forceDisableCaptions(ytPlayer); }, 500);
              setTimeout(() => { if (!state.captionsOn && ytPlayer) forceDisableCaptions(ytPlayer); }, 1400);
            }
          } else if (ev.data === 2 || ev.data === 0) {
            $("plPlayBtn").innerHTML = ICO_PLAY;
          }
        },
      },
    });
  };

  if (window.YT && window.YT.Player) {
    mountApiPlayer();
  } else {
    pendingYtMount = mountApiPlayer;
    // Fallback iframe only if YouTube API fails to load within 1.8s (e.g. offline/blocked)
    setTimeout(() => {
      if (state.theaterOpen && String(state.theaterEpId) === String(ep.id) && !ytPlayer) {
        if (window.YT && window.YT.Player) {
          pendingYtMount = null;
          mountApiPlayer();
        } else {
          const mParam = forceMute ? "&mute=1" : "";
          const src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ep.ytId)}?autoplay=1&controls=0&rel=0&cc_load_policy=0&iv_load_policy=3&modestbranding=1${mParam}${startSec > 5 ? `&start=${Math.floor(startSec)}` : ""}`;
          $("thYtMount").innerHTML = `<iframe src="${src}" title="${escapeHtml(ep.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
        }
      }
    }, 1800);
  }
}

function startPlayerPoll() {
  clearInterval(ytPollTimer);
  ytPollTimer = setInterval(() => {
    if (!ytPlayer || typeof ytPlayer.getCurrentTime !== "function") return;
    const cur = ytPlayer.getCurrentTime() || 0;
    const dur = ytPlayer.getDuration() || 0;
    if (dur > 0) {
      $("plSeek").value = String(Math.round((cur / dur) * 1000));
      $("plTime").textContent = `${fmtSec(cur)} / ${fmtSec(dur)}`;
    }
  }, 400);
}

function closeTheater() {
  state.theaterOpen = false;
  destroyYtPlayer();
  $("theaterModal").classList.add("is-hidden");
  $("theaterModal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  renderHeroBanner(true);
}

function stepTheaterEpisode(delta) {
  const cur = getEpById(state.theaterEpId);
  const all = getSeries(cur.seriesSlug).seasons.flatMap((sn) => sn.episodes);
  const idx = all.findIndex((e) => String(e.id) === String(cur.id));
  const next = all[(idx + delta + all.length) % all.length];
  if (next) openTheater(next, 0);
}

/* ==================== LIVE TV GUIDE, QUIZ, WATCHLIST ==================== */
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
              <span class="block-now-label">● ON NOW · ${info.current.code} (${info.current.runtime}) · ${fmtSec(info.elapsed)} IN</span>
              <h3 class="block-now-title">${escapeHtml(info.current.show)}: ${escapeHtml(info.current.title)}</h3>
              <div class="block-progress-track"><div class="block-progress-fill" style="width:${info.pct}%"></div></div>
            </div>
          </div>
          <div class="block-upnext"><strong>UP NEXT:</strong> ${escapeHtml(info.next.show)} ${info.next.code} — ${escapeHtml(info.next.title)}</div>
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
          <span class="eyebrow">YOUR CARTOON ARCHETYPE</span>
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
      const txt = `I took the SPLATBOX Cartoon Quiz and got:\n"${persona.name}"\n\n23 cartoon shows & 200 episodes free via @${CONFIG.HANDLE}\n${CONFIG.SITE_URL}`;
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

function toggleVhs(idStr) {
  const key = String(idStr);
  if (state.vhs.has(key)) { state.vhs.delete(key); showToast("Removed from Watchlist"); }
  else { state.vhs.add(key); showToast("Saved to Watchlist!"); }
  saveVhs();
  if (state.theaterOpen && String(state.theaterEpId) === key) {
    $("thVhsBtn").textContent = state.vhs.has(key) ? "✓ Saved" : "+ Save";
  }
  if (state.detailSlug) renderShowDetail();
  if (state.view === "vhs") renderVhsView();
}

function getTop4Tapes() {
  const fromFavShows = [...state.favShows]
    .map((slug) => getSeries(slug)?.seasons[0]?.episodes[0])
    .filter(Boolean);
  const fromSavedEps = [...state.vhs].map((id) => CATALOG.find((e) => String(e.id) === id)).filter(Boolean);
  const seen = new Set();
  const merged = [];
  for (const ep of [...fromFavShows, ...fromSavedEps, ...SERIES.map((s) => s.seasons[0]?.episodes[0]).filter(Boolean)]) {
    if (!seen.has(String(ep.id))) {
      seen.add(String(ep.id));
      merged.push(ep);
    }
    if (merged.length >= 4) break;
  }
  return merged;
}

// Crisp HiDPI 1600x900 Top-4 Card Canvas (zero blurry 360p look!)
function drawOrangeVhsCard() {
  const canvas = $("vhsCanvas");
  const W = 1600, H = 900;
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, "#1D120B");
  bgGrad.addColorStop(1, "#110A06");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(255, 107, 0, 0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(32, 32, W - 64, H - 64);

  ctx.fillStyle = "#FF8B1F";
  ctx.font = '700 22px "Space Mono", monospace';
  ctx.fillText(($("vhsLabelInput").value || "TOP 4 BY @0XSDY").toUpperCase(), 76, 102);

  ctx.fillStyle = "#FFF7EB";
  ctx.font = '700 56px "Fredoka", sans-serif';
  ctx.fillText("My Top-4 Cartoons on SPLATBOX", 76, 174);

  const top4 = getTop4Tapes();
  const cardW = 334, cardH = 516, gap = 36, startX = 76, startY = 224;

  top4.forEach((ep, i) => {
    const x = startX + i * (cardW + gap);
    const tapeGrad = ctx.createLinearGradient(x, startY, x, startY + cardH);
    tapeGrad.addColorStop(0, "#FF8C1E");
    tapeGrad.addColorStop(1, "#E65200");
    ctx.fillStyle = tapeGrad;
    ctx.beginPath(); ctx.roundRect(x, startY, cardW, cardH, 24); ctx.fill();

    ctx.fillStyle = "#140C08";
    ctx.beginPath(); ctx.roundRect(x + 18, startY + 18, cardW - 36, 54, 12); ctx.fill();
    ctx.fillStyle = "#FFD400";
    ctx.font = '700 17px "Space Mono", monospace';
    ctx.fillText(`0${i + 1} · ${ep.show.toUpperCase().slice(0, 16)}`, x + 32, startY + 52);

    ctx.fillStyle = "#FFFDF7";
    ctx.beginPath(); ctx.roundRect(x + 18, startY + 90, cardW - 36, 328, 16); ctx.fill();
    ctx.fillStyle = ep.color || "#66DC00";
    ctx.beginPath(); ctx.roundRect(x + 18, startY + 90, cardW - 36, 16, [16, 16, 0, 0]); ctx.fill();

    ctx.fillStyle = "#1E0F06";
    ctx.font = '700 30px "Fredoka", sans-serif';
    const words = ep.title.replace(/[^\x20-\x7E]/g, "").trim().split(/\s+/);
    let line = "", y = startY + 162, lines = 0;
    words.forEach((w) => {
      if (lines >= 5) return;
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > cardW - 76 && line) {
        ctx.fillText(line, x + 34, y); line = w; y += 38; lines += 1;
      } else { line = test; }
    });
    if (line && lines < 5) ctx.fillText(line, x + 34, y);

    ctx.fillStyle = "#6E513F";
    ctx.font = '700 16px "Space Mono", monospace';
    ctx.fillText(`${ep.code} · ${ep.runtime}`, x + 34, startY + 394);

    ctx.fillStyle = "#140C08";
    ctx.beginPath(); ctx.roundRect(x + 18, startY + 436, cardW - 36, 58, 12); ctx.fill();
    ctx.fillStyle = "#94F628";
    ctx.font = '700 16px "Space Mono", monospace';
    ctx.fillText(`SPLATBOX.ONLINE · ${ep.era}`, x + 32, startY + 471);
  });

  ctx.fillStyle = "#B8A08E";
  ctx.font = '700 18px "Space Mono", monospace';
  ctx.fillText(`SPLATBOX.ONLINE · ${SERIES.length} SHOWS · ${CATALOG.length} EPISODES · $0 FOREVER`, 76, H - 56);
}

function renderVhsView() {
  $("vhsStatsRow").innerHTML = `
    <div class="stat-tile"><strong>${state.favShows.size}</strong><span>FAVORITE SHOWS</span></div>
    <div class="stat-tile"><strong>${state.vhs.size}</strong><span>SAVED EPISODES</span></div>
    <div class="stat-tile"><strong>${state.stats.watchedIds.length}</strong><span>EPISODES WATCHED</span></div>
    <div class="stat-tile"><strong>${SERIES.length}</strong><span>TOTAL SHOWS</span></div>
  `;
  drawOrangeVhsCard();

  const favList = [...state.favShows].map((slug) => SERIES.find((s) => s.slug === slug)).filter(Boolean);
  if (!favList.length) {
    $("favShowsGrid").innerHTML = `
      <div class="quiz-card" style="grid-column:1/-1;text-align:center">
        <p class="view-sub" style="margin:0 auto">Hover any show card and click the <strong>♡ heart</strong> in the bottom-right corner to add it to your Watchlist!</p>
      </div>
    `;
  } else {
    $("favShowsGrid").innerHTML = favList.map(buildShowCardHtml).join("");
    bindShowCardEvents($("favShowsGrid"));
  }

  const saved = [...state.vhs].map((id) => CATALOG.find((e) => String(e.id) === id)).filter(Boolean);
  if (!saved.length) {
    const picks = SERIES.slice(0, 3).map((s) => s.seasons[0].episodes[0]);
    $("savedVhsGrid").innerHTML = `
      <div class="quiz-card" style="grid-column:1/-1;text-align:center">
        <p class="view-sub" style="margin:0 auto 14px">No saved episodes yet. Click the heart or <strong>+ Watchlist</strong> on any episode to bookmark it here.</p>
        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap">
          ${picks.map((e) => `<button class="gloss-btn-sm" data-quick-vhs="${e.id}" type="button">+ Watchlist ${escapeHtml(e.show)} ${e.code}</button>`).join("")}
        </div>
      </div>
    `;
    $("savedVhsGrid").querySelectorAll("[data-quick-vhs]").forEach((b) => b.addEventListener("click", () => toggleVhs(b.dataset.quickVhs)));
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
  $("passHeading").textContent = epTitle ? `Unlock ${epTitle} & all ${CATALOG.length} episodes` : `Unlock all ${SERIES.length} shows & ${CATALOG.length} episodes`;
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
  if (state.detailSlug) renderShowDetail();
}

function bindPassEvents() {
  $("footerX").textContent = `@${CONFIG.HANDLE}`;
  $("footerX").href = `https://x.com/${CONFIG.HANDLE}`;
  $("vhsLabelInput").value = `TOP 4 BY @${CONFIG.HANDLE.toUpperCase()}`;

  const openOrToast = () => {
    if (state.unlocked || !CONFIG.GATE_ENABLED) showToast(`All ${SERIES.length} shows (${CATALOG.length} episodes) are unlocked!`);
    else openPassModal();
  };
  $("passBtn").addEventListener("click", openOrToast);
  $("passCloseBtn").addEventListener("click", closePassModal);
  $("passModal").addEventListener("click", (e) => { if (e.target === $("passModal")) closePassModal(); });

  $("passPasteBtn").addEventListener("click", async () => {
    try { const txt = await navigator.clipboard.readText(); if (txt) $("passInput").value = txt.trim(); }
    catch { $("passInput").focus(); showToast("Paste your X post URL (Ctrl+V)"); }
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
    $("passTimerTxt").textContent = `Unlocking all ${CATALOG.length} episodes in ${left}s...`;
    state.followTimer = setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearInterval(state.followTimer);
        state.unlocked = true;
        savePass(); syncPassUI(); closePassModal();
        showToast(`Free Pass active! All ${SERIES.length} shows unlocked for 24h.`);
        if (state.pendingAction) { const fn = state.pendingAction; state.pendingAction = null; fn(); }
      } else {
        $("passTimerTxt").textContent = `Unlocking all ${CATALOG.length} episodes in ${left}s...`;
      }
    }, 1000);
  });
}

/* ==================== NAVIGATION & CONTROLS ==================== */
function switchView(v) {
  state.view = v;
  if (v === "episodes") {
    state.detailSlug = null;
    $("showDetailView").classList.add("is-hidden");
    $("showsHomeView").classList.remove("is-hidden");
    if (window.location.hash.startsWith("#show/")) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
  }
  document.querySelectorAll(".nav-pill").forEach((b) => {
    const on = b.dataset.view === v;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
  });
  document.querySelectorAll(".view-pane").forEach((p) => p.classList.toggle("is-active", p.dataset.pane === v));
  mountHeroMedia(getSeries(FEATURED_SLIDES[state.slideIdx].slug), FEATURED_SLIDES[state.slideIdx]);
  if (v === "blocks") renderLiveBlocks();
  if (v === "quiz") renderQuiz();
  if (v === "vhs") renderVhsView();
}

function bindEvents() {
  $("brandBtn").addEventListener("click", () => switchView("episodes"));
  document.querySelectorAll(".nav-pill").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));

  $("themeToggleBtn").addEventListener("click", () => {
    applyTheme(!state.nightMode);
    try { localStorage.setItem("splatbox_theme_v6", state.nightMode ? "night" : "day"); } catch {}
    showToast(state.nightMode ? "Dark Mode" : "Light Mode");
  });

  // OpenSea Infinite Horizontal Carousel controls + Interactive Preview Sound (40% vol, pauses auto-swipe!)
  $("osPrevBtn").addEventListener("click", () => stepCarousel(-1));
  $("osNextBtn").addEventListener("click", () => stepCarousel(1));
  $("heroSoundBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    setHeroSound(!state.heroSoundOn);
  });
  $("heroSlimeBtn").addEventListener("click", () => triggerSlime("heroSlimeLayer"));
  $("heroWatchBtn").addEventListener("click", () => {
    const s = getSeries(FEATURED_SLIDES[state.slideIdx].slug);
    openTheater(s.seasons[0].episodes[0], 0);
  });

  // Top-Right Header Instant Search (Shows + Episodes!)
  const renderHeaderSearch = () => {
    const q = $("headerSearchInput").value.trim().toLowerCase();
    const drop = $("headerSearchDrop");
    if (!q) { drop.classList.add("is-hidden"); drop.innerHTML = ""; return; }
    const showHits = SERIES.filter((s) => `${s.title} ${s.genre} ${s.network}`.toLowerCase().includes(q)).slice(0, 6);
    const epHits = CATALOG.filter((e) => `${e.show} ${e.title} ${e.code}`.toLowerCase().includes(q)).slice(0, 5);
    if (!showHits.length && !epHits.length) {
      drop.innerHTML = `<div class="hsearch-empty">Nothing matched "${escapeHtml(q)}"</div>`;
      drop.classList.remove("is-hidden");
      return;
    }
    drop.innerHTML = [
      ...showHits.map((s) => `
        <button class="hsearch-item" data-hs-show="${s.slug}" type="button">
          <img src="${s.thumb}" alt="${escapeHtml(s.title)}" />
          <span class="hsearch-meta"><strong>${escapeHtml(s.title)}</strong><span>SHOW · ${s.seasons.length}S · ${s.totalEpisodes} Eps · ${escapeHtml(s.network)}</span></span>
        </button>
      `),
      ...epHits.map((e) => `
        <button class="hsearch-item" data-hs-ep="${e.id}" type="button">
          <img src="${e.thumb}" alt="${escapeHtml(e.title)}" />
          <span class="hsearch-meta"><strong>${escapeHtml(e.show)} ${e.code}</strong><span>${escapeHtml(e.title)} (${e.runtime})</span></span>
        </button>
      `),
    ].join("");
    drop.classList.remove("is-hidden");
    drop.querySelectorAll("[data-hs-show]").forEach((b) => b.addEventListener("click", () => {
      drop.classList.add("is-hidden");
      $("headerSearchInput").value = "";
      openShowDetail(b.dataset.hsShow, true);
    }));
    drop.querySelectorAll("[data-hs-ep]").forEach((b) => b.addEventListener("click", () => {
      drop.classList.add("is-hidden");
      $("headerSearchInput").value = "";
      openTheater(getEpById(b.dataset.hsEp), 0);
    }));
  };
  $("headerSearchInput").addEventListener("input", renderHeaderSearch);
  $("headerSearchInput").addEventListener("focus", renderHeaderSearch);
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#headerSearchWrap")) $("headerSearchDrop").classList.add("is-hidden");
  });

  // Right Compact Sidebar filter tabs + live search
  $("sideTabs").querySelectorAll(".side-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.sideCat = btn.dataset.scat;
      $("sideTabs").querySelectorAll(".side-tab").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderRightSidebar();
    });
  });
  $("sideSearchInput").addEventListener("input", () => {
    state.sideSearch = $("sideSearchInput").value;
    renderRightSidebar();
  });

  // All-Shows Directory Filters
  $("catPills").querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.catFilter = btn.dataset.cat;
      $("catPills").querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderAllShowsDirectory();
    });
  });
  $("showSearchInput").addEventListener("input", () => { state.showSearch = $("showSearchInput").value; renderAllShowsDirectory(); });

  // Dedicated Show Detail Page Controls
  $("backToShowsBtn").addEventListener("click", () => backToAllShows(true));
  $("detailShowSelect").addEventListener("change", () => openShowDetail($("detailShowSelect").value, true));
  const watchDetailFirst = () => {
    const s = getSeries(state.detailSlug);
    openTheater(s.seasons[state.activeSeasonIdx]?.episodes[0] || s.seasons[0].episodes[0], 0);
  };
  $("detailWatchFirstBtn").addEventListener("click", watchDetailFirst);
  $("detailPosterPlayBtn").addEventListener("click", watchDetailFirst);
  $("detailFavBtn").addEventListener("click", () => { if (state.detailSlug) toggleFavShow(state.detailSlug); });
  $("seasonSelect").addEventListener("change", () => { state.activeSeasonIdx = Number($("seasonSelect").value); renderShowDetail(); });
  $("epSearchInput").addEventListener("input", () => { state.epSearch = $("epSearchInput").value; renderShowDetail(); });

  // Theater modal + Classic Bottom-Left YouTube-Style Controls
  $("thCloseBtn").addEventListener("click", closeTheater);
  $("theaterModal").addEventListener("click", (e) => { if (e.target === $("theaterModal")) closeTheater(); });
  $("thPrevBtn").addEventListener("click", () => stepTheaterEpisode(-1));
  $("thNextBtn").addEventListener("click", () => stepTheaterEpisode(1));
  $("thSlimeBtn").addEventListener("click", () => triggerSlime("thSlimeLayer"));
  $("thVhsBtn").addEventListener("click", () => { if (state.theaterEpId) toggleVhs(state.theaterEpId); });
  $("thSeasonSelect").addEventListener("change", () => {
    const cur = getEpById(state.theaterEpId);
    const sn = getSeries(cur.seriesSlug).seasons[Number($("thSeasonSelect").value)];
    if (sn && sn.episodes[0]) openTheater(sn.episodes[0], 0);
  });
  $("thEpSelect").addEventListener("change", () => openTheater(getEpById($("thEpSelect").value), 0));

  $("plPlayBtn").addEventListener("click", () => {
    if (!ytPlayer || typeof ytPlayer.getPlayerState !== "function") return;
    if (ytPlayer.getPlayerState() === 1) ytPlayer.pauseVideo();
    else ytPlayer.playVideo();
  });
  $("plMuteBtn").addEventListener("click", () => {
    if (!ytPlayer || typeof ytPlayer.isMuted !== "function") return;
    if (ytPlayer.isMuted()) {
      ytPlayer.unMute();
      ytPlayer.setVolume(state.playerVol || 45);
      $("plVol").value = String(state.playerVol || 45);
      $("plMuteBtn").innerHTML = ICO_VOL_ON;
    } else {
      ytPlayer.mute();
      $("plVol").value = "0";
      $("plMuteBtn").innerHTML = ICO_VOL_MUTE;
    }
  });
  $("plVol").addEventListener("input", () => {
    const v = Number($("plVol").value);
    state.playerVol = v;
    if (ytPlayer && typeof ytPlayer.setVolume === "function") {
      if (v === 0) { ytPlayer.mute(); $("plMuteBtn").innerHTML = ICO_VOL_MUTE; }
      else { ytPlayer.unMute(); ytPlayer.setVolume(v); $("plMuteBtn").innerHTML = ICO_VOL_ON; }
    }
  });
  $("plCcBtn").addEventListener("click", () => {
    state.captionsOn = !state.captionsOn;
    syncCcBtn();
    if (ytPlayer) {
      if (state.captionsOn) {
        try { ytPlayer.loadModule("captions"); } catch {}
        try { ytPlayer.setOption("captions", "track", { languageCode: "en" }); } catch {}
        showToast("Subtitles ON");
      } else {
        forceDisableCaptions(ytPlayer);
        showToast("Subtitles OFF");
      }
    }
  });
  $("plSeek").addEventListener("input", () => {
    if (ytPlayer && typeof ytPlayer.getDuration === "function") {
      const dur = ytPlayer.getDuration() || 0;
      if (dur > 0) ytPlayer.seekTo((Number($("plSeek").value) / 1000) * dur, true);
    }
  });
  $("plSpeedBtn").addEventListener("click", () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    state.playerSpeed = speeds[(speeds.indexOf(state.playerSpeed) + 1) % speeds.length];
    $("plSpeedBtn").textContent = `${state.playerSpeed}×`;
    if (ytPlayer && typeof ytPlayer.setPlaybackRate === "function") ytPlayer.setPlaybackRate(state.playerSpeed);
  });
  $("plFsBtn").addEventListener("click", () => {
    const st = $("theaterStage");
    if (!document.fullscreenElement) st.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  });

  // Top-4 Watchlist PNG Studio
  $("vhsLabelInput").addEventListener("input", drawOrangeVhsCard);
  $("downloadVhsBtn").addEventListener("click", () => {
    drawOrangeVhsCard();
    const a = document.createElement("a");
    a.download = `splatbox-top4-${Date.now()}.png`;
    a.href = $("vhsCanvas").toDataURL("image/png");
    a.click();
    showToast("HD Top-4 PNG downloaded!");
  });
  $("shareVhsXBtn").addEventListener("click", () => {
    const top4 = getTop4Tapes();
    const txt = `my SPLATBOX Top 4 cartoons:\n${top4.map((e, i) => `${i + 1}. ${e.show} (${e.code})`).join("\n")}\n\n23 cartoon shows & 200 episodes free via @${CONFIG.HANDLE}\n${CONFIG.SITE_URL}`;
    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  });

  window.addEventListener("popstate", () => {
    const m = window.location.hash.match(/^#show\/([a-z0-9-]+)$/i);
    if (m && SERIES.some((s) => s.slug === m[1])) openShowDetail(m[1], false);
    else if (state.detailSlug) backToAllShows(false);
  });

  window.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    if (e.shiftKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      state.demoMode = !state.demoMode; state.unlocked = state.demoMode; syncPassUI();
      showToast(state.demoMode ? `Creator Demo Mode: All ${CATALOG.length} episodes unlocked` : "Standard preview mode restored");
    } else if (e.key === "Escape") {
      if (!$("passModal").classList.contains("is-hidden")) closePassModal();
      else if (state.theaterOpen) closeTheater();
      else if (state.detailSlug) backToAllShows(true);
    }
  });
}

function boot() {
  loadState();
  $("vhsCount").textContent = String(state.favShows.size + state.vhs.size);
  renderRightSidebar();
  renderAllShowsDirectory();
  initHeroCarousel();
  bindPassEvents();
  bindEvents();
  syncPassUI();

  const params = new URLSearchParams(window.location.search);
  const initShow = params.get("show");
  const initView = params.get("view");
  const hashMatch = window.location.hash.match(/^#show\/([a-z0-9-]+)$/i);

  if (initShow && SERIES.some((s) => s.slug === initShow)) openShowDetail(initShow, false);
  else if (hashMatch && SERIES.some((s) => s.slug === hashMatch[1])) openShowDetail(hashMatch[1], false);
  else if (initView && ["episodes", "blocks", "quiz", "vhs"].includes(initView)) switchView(initView);

  clearInterval(clockTimer);
  clockTimer = setInterval(() => { if (state.view === "blocks") renderLiveBlocks(); }, 5000);
}

boot();
