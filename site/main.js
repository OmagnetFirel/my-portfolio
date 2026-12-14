// Language switch (PT/EN) and a scroll-reveal fallback for browsers without
// CSS scroll-driven animations. Portuguese text is the HTML itself.

const EN = {
  navLabel: 'Main', langLabel: 'Language',
  navProjects: 'Projects', navAbout: 'About', navContact: 'Contact',
  kicker: '// software developer',
  headline: 'Victor Mouza builds apps that play music, tell stories and solve real problems.',
  intro: 'Information Systems student at CEFET/RJ, Brazil. I work from front end to native: TypeScript, Svelte and React on the interface; Rust, Java and Python underneath.',
  ctaProjects: 'See projects', ctaContact: 'Get in touch',
  statusNow: 'now', statusThesis: 'thesis', statusBase: 'based in', wip: 'in progress',
  featured: 'Featured projects', desktopApp: 'desktop app', webApp: 'web app · local AI',
  musDesc: 'Opens a PDF score and plays it on any instrument. Follows along through the microphone while you practice, tracks your progress and teaches theory with interactive lessons. 100% offline, no telemetry.',
  musF1: 'PDF to score with optical music recognition (OMR)',
  musF2: 'Practice mode with real-time score following',
  musF3: 'Chord charts, practice metrics and theory lessons',
  viewCode: 'View code', tryLive: 'Try it live', playing: 'playing · bar 12',
  capDesc: 'Real-time automatic captions for streams, classes and meetings, from the microphone or a tab\'s audio. Whisper runs inside the browser, on the GPU: audio never leaves the computer and it costs nothing.',
  capF1: 'Local Whisper on WebGPU, with WASM as a fallback',
  capF2: 'Custom voice activity detection and provisional captions while people speak',
  capF3: 'Chroma-key window for OBS, SRT and TXT export',
  capF4: '"What did I miss?" mode: stepped away from a meeting or stream? When you come back, get a summary of what was said',
  capF5: "Summaries by Chrome's built-in AI, with an extractive summary as a fallback",
  thesisTag: 'Thesis · CEFET/RJ',
  tccTitle: 'Interactive video with branching narrative',
  tccDesc: 'My undergraduate thesis: a system to create, manage and publish videos where the viewer chooses the path of the story. I am building it right now — more here soon.',
  tccStack: 'TypeScript · Information Systems capstone',
  others: 'Other projects',
  starDesc: 'The beginnings of a compiler in Java: the lexer already turns source code into tokens.',
  about: 'About',
  aboutText: 'I like projects that mix code with everyday life: music, video, accessibility. I started on the web and now go all the way to native apps, audio and AI running in the browser.',
  contactTitle: "Let's build something together?",
  footer: 'handmade · hosted on GitHub Pages',
};

const TITLES = {
  pt: 'Victor Mouza — Desenvolvedor de software',
  en: 'Victor Mouza — Software developer',
};

const KEY = 'portfolio-lang';
const PT = {};

function capturePortuguese() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    PT[el.dataset.i18n] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    PT[key] = el.getAttribute(attr);
  });
}

function setLang(lang) {
  const dict = lang === 'en' ? EN : PT;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text != null) el.textContent = text;
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    if (dict[key] != null) el.setAttribute(attr, dict[key]);
  });
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  document.title = TITLES[lang];
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  try { localStorage.setItem(KEY, lang); } catch { /* private mode */ }
}

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl === 'en' || fromUrl === 'pt') return fromUrl;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch { /* ignore */ }
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

function revealFallback() {
  if (CSS.supports('animation-timeline: view()')) return;
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-reveal');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('shown');
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
}

capturePortuguese();
setLang(initialLang());
document.querySelectorAll('[data-lang]').forEach((b) => {
  b.addEventListener('click', () => setLang(b.dataset.lang));
});
revealFallback();
