/* ── PRODUCT DATA ── */
const PRODUCTS = [
  {
    mode: 'attack',
    rgb: '230,53,53',
    lPT: 'MODO ATAQUE — ANÁLISE DE AMEAÇAS',
    lEN: 'ATTACK MODE — THREAT ANALYSIS',
    catPT: 'MATERIAL DIDÁTICO',
    catEN: 'STUDY MATERIAL',
    title: 'APPSEC IRON MAN',
    subPT: '// O LIVRO',
    subEN: '// THE BOOK',
    dPT: 'Segurança de aplicações pelo olhar do Homem de Ferro. Threat Modeling, DevSecOps, Vulnerability Management e muito mais — da armadura Mark I ao nanotech. Download gratuito.',
    dEN: 'Application security through the lens of Iron Man. Threat Modeling, DevSecOps, Vulnerability Management and more — from the Mark I armor to nanotech. Free download.',
    sPT: ['PDF GRATUITO', 'PT-BR + EN', '~50 PÁGINAS'],
    sEN: ['FREE PDF', 'PT-BR + EN', '~50 PAGES'],
    ctas: [
      { labelPT: 'BAIXAR EM PORTUGUÊS', labelEN: 'DOWNLOAD IN PORTUGUESE', url: 'https://cassiodeveloper.com.br/assets/downloads/AppSec%20-%20Homem%20de%20Ferro.pdf', primary: true },
      { labelPT: 'DOWNLOAD IN ENGLISH', labelEN: 'DOWNLOAD IN ENGLISH', url: 'https://cassiodeveloper.com.br/en/assets/downloads/AppSec-Iron-Man.pdf', primary: false }
    ],
    ghost: 'B',
    blPT: 'PROTOCOLO: LEITURA',   blEN: 'PROTOCOL: READING',
    brPT: 'THREAT LVL: ALPHA',    brEN: 'THREAT LVL: ALPHA'
  },
  {
    mode: 'jarvis',
    rgb: '0,204,255',
    lPT: 'PROTOCOLO JARVIS — ANÁLISE DE SOFTWARE',
    lEN: 'JARVIS PROTOCOL — SOFTWARE ANALYSIS',
    catPT: 'FERRAMENTA INTERATIVA',
    catEN: 'INTERACTIVE TOOL',
    title: 'IRON SOFTWARE',
    subPT: '// ANÁLISE DE APPSEC',
    subEN: '// APPSEC ANALYSIS',
    dPT: 'AppSec Software de Ferro — análise interativa de segurança de aplicações com temática Iron Man. Explore conceitos, frameworks e práticas de AppSec em formato visual e dinâmico.',
    dEN: 'AppSec Iron Software — interactive application security analysis with Iron Man theme. Explore AppSec concepts, frameworks and practices in a visual and dynamic format.',
    sPT: ['INTERATIVO', 'WEB', 'GRATUITO'],
    sEN: ['INTERACTIVE', 'WEB', 'FREE'],
    ctas: [
      { labelPT: 'ACESSAR IRON SOFTWARE', labelEN: 'ACCESS IRON SOFTWARE', url: 'https://cassiodeveloper.com.br/IronSoftware/', primary: true }
    ],
    ghost: 'S',
    blPT: 'ANÁLISE: INICIALIZADA', blEN: 'ANALYSIS: INITIALIZED',
    brPT: 'MÓDULOS: ONLINE',       brEN: 'MODULES: ONLINE'
  },
  {
    mode: 'archive',
    rgb: '240,165,0',
    lPT: 'INTEL SCAN — ACESSO À APRESENTAÇÃO',
    lEN: 'INTEL SCAN — PRESENTATION ACCESS',
    catPT: 'APRESENTAÇÃO',
    catEN: 'PRESENTATION',
    title: 'APPSEC IRONMAN',
    subPT: '// A APRESENTAÇÃO',
    subEN: '// THE PRESENTATION',
    dPT: 'A experiência completa AppSec Iron Man no browser. Threat Modeling, DevSecOps, VM e Monitoring em interface temática interativa com slide deck navegável. PT-BR e EN-US.',
    dEN: 'The full AppSec Iron Man experience in the browser. Threat Modeling, DevSecOps, VM and Monitoring in an interactive themed interface with navigable slide deck. PT-BR and EN-US.',
    sPT: ['GRATUITO', 'PT-BR + EN', 'WEB'],
    sEN: ['FREE', 'PT-BR + EN', 'WEB'],
    ctas: [
      { labelPT: 'ABRIR APRESENTAÇÃO', labelEN: 'OPEN PRESENTATION', url: 'https://cassiodeveloper.com.br/AppSec-IronMan', primary: true }
    ],
    ghost: 'P',
    blPT: 'ARQUIVOS: CARREGADOS', blEN: 'FILES: LOADED',
    brPT: 'ACESSO: AUTORIZADO',   brEN: 'ACCESS: AUTHORIZED'
  }
];

/* ── STATE ── */
let cur  = 0;
let lang = 'pt';
let busy = false;

/* ── DOM REFS ── */
const cw       = document.getElementById('cw');
const cb       = document.getElementById('cb');
const mc       = document.getElementById('mc');
const ml       = document.getElementById('ml');
const dotsEl   = document.getElementById('dotsEl');
const sw       = document.getElementById('sw');
const pcCur    = document.getElementById('pcCur');
const pcTot    = document.getElementById('pcTot');

/* ── BUILD TICK MARKS ── */
function buildTicks() {
  const el = document.getElementById('ticksEl');
  const n  = 24;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('div');
    d.className = 'tick';
    const r = 44; // half of 88vmin
    d.style.cssText = `left:50%;top:50%;margin-left:${r}vmin;transform-origin:left center;transform:rotate(${(i/n)*360}deg) translateY(-50%)`;
    el.appendChild(d);
  }
}

/* ── BUILD DOTS ── */
function buildDots() {
  dotsEl.innerHTML = '';
  PRODUCTS.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot hb' + (i === 0 ? ' on' : '');
    d.setAttribute('role', 'tab');
    d.setAttribute('aria-label', `Produto ${i + 1}`);
    d.addEventListener('click', () => go(i, i > cur ? 1 : -1));
    dotsEl.appendChild(d);
  });
}

/* ── RENDER CARD ── */
function renderCard(p) {
  const l = lang;

  const stats = (l === 'pt' ? p.sPT : p.sEN)
    .map(s => `<span class="stt hc hb hbg">${s}</span>`)
    .join('');

  const ctasHtml = (p.ctas || []).map(c => {
    const lbl = l === 'pt' ? c.labelPT : c.labelEN;
    if (c.primary) {
      return `<a href="${c.url}" target="_blank" rel="noopener" class="card-cta hb">
        <div class="cta-fill"></div>
        <span class="cta-txt">${lbl}</span>
      </a>`;
    } else {
      return `<a href="${c.url}" target="_blank" rel="noopener" class="card-cta card-cta-ghost hb">
        <div class="cta-fill"></div>
        <span class="cta-txt">${lbl}</span>
      </a>`;
    }
  }).join('');

  mc.innerHTML = `
    <div class="ctlb hb"></div>
    <div class="cbrb hb"></div>
    <div class="card-top-line"></div>
    <div class="card-scan"></div>
    <div class="card-ghost">${p.ghost}</div>
    <div class="card-cat hc"><div class="cat-dot"></div>${l === 'pt' ? p.catPT : p.catEN}</div>
    <div class="card-title">${p.title}</div>
    <div class="card-sub hc hb">${l === 'pt' ? p.subPT : p.subEN}</div>
    <div class="card-desc">${l === 'pt' ? p.dPT : p.dEN}</div>
    <div class="card-stats">${stats}</div>
    <div class="card-ctas">${ctasHtml}</div>
  `;
}

/* ── UPDATE HUD ── */
function updHUD(p) {
  const l = lang;
  const t = new Date().toTimeString().slice(0, 8);

  document.getElementById('hTL').innerHTML =
    `SISTEMA: JARVIS v4.1<br>STATUS: ATIVO<br>ENERGIA: 94%<br>${l === 'pt' ? p.blPT : p.blEN}`;
  document.getElementById('hTR').innerHTML =
    `${l === 'pt' ? 'ALVO' : 'TARGET'}: ${p.title}<br>48.9°N 19.7°E<br>ALT: 0m<br>${t} UTC`;
  document.getElementById('hBL').innerHTML =
    `CPU: 99%<br>MEM: 4096 TB<br>BUILD: MK-VII<br>VER: 4.0.1`;
  document.getElementById('hBR').innerHTML =
    `${l === 'pt' ? p.brPT : p.brEN}<br>SHIELD: ACTIVE<br>REACTORS: 3/3<br>@cassiodeveloper`;

  ml.textContent = l === 'pt' ? p.lPT : p.lEN;
  ml.classList.remove('blink');
  void ml.offsetWidth;
  ml.classList.add('blink');
}

/* ── UPDATE DOTS ── */
function updDots(i) {
  document.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('on', j === i));
  pcCur.textContent = String(i + 1).padStart(2, '0');
}

/* ── SWEEP FLASH ── */
function flash(rgb) {
  sw.style.background = `rgba(${rgb}, .18)`;
  sw.classList.remove('go');
  void sw.offsetWidth;
  sw.classList.add('go');
}

/* ── NAVIGATE ── */
function go(ni, dir) {
  if (busy || ni === cur) return;
  busy = true;

  cb.classList.remove('floating');
  cw.style.transition = 'transform .38s ease, opacity .38s ease';
  cw.style.transform  = dir > 0 ? 'translateX(-140%)' : 'translateX(140%)';
  cw.style.opacity    = '0';

  setTimeout(() => {
    const p = PRODUCTS[ni];
    document.body.dataset.mode = p.mode;
    flash(p.rgb);
    renderCard(p);
    updHUD(p);
    updDots(ni);
    cur = ni;

    cw.style.transition = 'none';
    cw.style.transform  = dir > 0 ? 'translateX(140%)' : 'translateX(-140%)';
    cw.style.opacity    = '0';

    requestAnimationFrame(() => requestAnimationFrame(() => {
      cw.style.transition = 'transform .44s cubic-bezier(.15,0,.1,1), opacity .44s ease';
      cw.style.transform  = 'translateX(0)';
      cw.style.opacity    = '1';
      setTimeout(() => { cb.classList.add('floating'); busy = false; }, 460);
    }));
  }, 390);
}

/* ── LANG ── */
function setLang(l) {
  lang = l;
  document.getElementById('bPT').classList.toggle('on', l === 'pt');
  document.getElementById('bEN').classList.toggle('on', l === 'en');
  document.getElementById('bPT').setAttribute('aria-pressed', l === 'pt');
  document.getElementById('bEN').setAttribute('aria-pressed', l === 'en');
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en-US';
  renderCard(PRODUCTS[cur]);
  updHUD(PRODUCTS[cur]);
}

/* ── KEYBOARD ── */
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') go((cur + 1) % PRODUCTS.length, 1);
  if (e.key === 'ArrowLeft')  go((cur - 1 + PRODUCTS.length) % PRODUCTS.length, -1);
});

/* ── TOUCH / SWIPE ── */
let touchStartX = 0;
window.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
window.addEventListener('touchend', e => {
  const delta = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(delta) > 55) {
    delta > 0
      ? go((cur + 1) % PRODUCTS.length, 1)
      : go((cur - 1 + PRODUCTS.length) % PRODUCTS.length, -1);
  }
}, { passive: true });

/* ── LIVE CLOCK ── */
setInterval(() => {
  if (busy) return;
  const el = document.getElementById('hTR');
  if (!el) return;
  const lines = el.innerHTML.split('<br>');
  if (lines.length >= 4) {
    lines[3] = new Date().toTimeString().slice(0, 8) + ' UTC';
    el.innerHTML = lines.join('<br>');
  }
}, 1000);

/* ── NAV BUTTONS ── */
document.getElementById('pb').addEventListener('click', () =>
  go((cur - 1 + PRODUCTS.length) % PRODUCTS.length, -1));
document.getElementById('nb').addEventListener('click', () =>
  go((cur + 1) % PRODUCTS.length, 1));

/* ── INIT ── */
buildTicks();
buildDots();
renderCard(PRODUCTS[0]);
updHUD(PRODUCTS[0]);
pcTot.textContent = String(PRODUCTS.length).padStart(2, '0');