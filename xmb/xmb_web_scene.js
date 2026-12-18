// The XMB launcher as a browser demo: the real look (lib/xmb_style.js + lib/xmb_art.js, the CRT filter on top) with made-up
// contents and no system behind it. Built into web/ by tools/build_web.mjs; keys: arrows / WASD / hjkl, Enter, Esc, C toggles the CRT.
import {CRT_COLORS} from './lib/crt_look.js';
import * as art from './lib/xmb_art.js';
import {CAT_SPRING, POS_SPRING, impulse, layout, spring} from './lib/xmb_style.js';

const W = 1280, H = 720, PAD = 80, FOOTER_SIZE = 18, FOOTER_TOP = H - 80;
// the tube as it is set on the handheld
const CRT = {curvature: .1, rgbShift: 0, jitter: .06, bloom: 0, staticNoise: .07, glowingLine: .2, horizontalSync: .1, flickering: .12,
  scanlines: 0, rasterMode: 0, colorPreservation: 0};

const CATEGORIES = [
  {label: 'TERMINAL', shape: 'terminal', items: ['OPEN SHELL', 'CLAUDE', 'CLAUDE --RESUME', 'CLAUDE (ROOT, REMOTE)', 'HTOP']},
  {label: 'PROGRAMS', shape: 'programs', items: ['FILES\tBROWSE AND OPEN', 'GIT\tHISTORY AND DIFFS', 'EDITOR', 'CALCULATOR', 'NETWORK\tCONNECTIONS']},
  {label: 'RUNNING', shape: 'running', items: ['RESUME DEAD CELLS', 'QUIT   DEAD CELLS', 'HOME']},
  {label: 'GAMES', shape: 'games', items: ['1000 GAMES\tIRON GRID, VOID DRIFT, COIL...', 'DEAD CELLS', 'WORLD OF WARCRAFT', 'HOLLOW KNIGHT', 'STARDEW VALLEY']},
  {label: 'AUDIO', shape: 'audio', items: ['> MIDNIGHT CITY', 'NEON HORIZON', 'SIGNAL LOST', 'PHOSPHOR', 'LOW FREQUENCY']},
  {label: 'APPS', shape: 'apps', items: ['CLOCK\tTIME AND DATE', 'TIMER\tCOUNTDOWN WITH ALARM', 'POMODORO\t25 MIN FOCUS / 5 MIN BREAK', 'SCREENSAVER\tBOUNCING CLOCK']},
  {label: 'SYSTEM', shape: 'system', items: ['DISPLAY', 'WIFI', 'BLUETOOTH', 'POWER']},
];
const LABELS = CATEGORIES.map(c => c.items);
const FOOTER = 'LEFT/RIGHT CATEGORY   UP/DOWN SELECT   ENTER CONFIRM   C CRT ON/OFF';

let scene = null, crt = null, L = null, catIndex = 0, itemIndex = 0, notice = '', noticeMs = 0, crtOn = true;
const st = {t: 0, catPos: 0, catVel: 0, pos: 0, vel: 0, prev: null, kickAge: 9, lastCat: 0, lastItem: 0};
const fit = (t, frac = 1) => { const max = Math.floor(frac * L.textMaxW / (L.labelSize * .56)); return t.length > max ? t.slice(0, max - 3) + '...' : t; };
const cells = t => { const c = t.split('\t'); return c.map((s, k) => fit(s, art.cellFrac(c.length, k))).join('\t'); };
const labels = i => LABELS[i].map(cells);

export async function build() {
  dispose();
  await oxy.assets.load({
    fonts: {sans: {slug: 'assets/fonts/sans.slug'}, sansMedium: {slug: 'assets/fonts/sans_medium.slug'}},
    vectors: art.ASSETS.vectors,
    atlases: {gen: {image: 'assets/atlases/generated_linear.png', json: 'assets/atlases/generated_linear.json'}},
  });
  L = layout(W, H);
  const b = oxy.scene(), root = b.container('screen');
  art.build(root, L, CATEGORIES);
  root.vectorText('footer', 'sans', FOOTER, {size: FOOTER_SIZE, capacity: 160}).position(PAD, FOOTER_TOP).tint(0xffffff).alpha(.8).end();
  root.end();
  scene = b.mount();
  art.finish(scene, L, CATEGORIES);
  attachCrt();
  oxy.keyboard.keydown.add(onKey);
  return scene;
}

function attachCrt() {
  scene.node('screen').clearFilters();
  crt = crtOn ? scene.node('screen').filter('crt', {...CRT, fontColor: CRT_COLORS.green, virtualResolution: [W / 2.5, H / 2.5]}) : null;
}

function focusCategory(i) {
  st.prev = {index: catIndex, labels: labels(catIndex), pos: st.pos};
  catIndex = i; itemIndex = 0; st.pos = 0; st.vel = 0;
}
const move = d => { itemIndex = (itemIndex + d + LABELS[catIndex].length) % LABELS[catIndex].length; };

function onKey(e) {
  switch (e.code) {
    case 'ArrowRight': case 'KeyD': case 'KeyL': if (catIndex < CATEGORIES.length - 1) focusCategory(catIndex + 1); break;
    case 'ArrowLeft': case 'KeyA': case 'KeyH': if (catIndex > 0) focusCategory(catIndex - 1); break;
    case 'ArrowDown': case 'KeyS': case 'KeyJ': move(1); break;
    case 'ArrowUp': case 'KeyW': case 'KeyK': move(-1); break;
    case 'Enter': case 'NumpadEnter': case 'Space':
      notice = `DEMO: WOULD OPEN ${LABELS[catIndex][itemIndex].split('\t')[0].replace(/^> /, '')}`; noticeMs = 2200; break;
    case 'KeyC': crtOn = !crtOn; attachCrt(); break;
    default: return;
  }
}

export function update(dtMs) {
  if (!scene) return;
  const dt = Math.min(dtMs / 1000, .05);
  st.t = (st.t + dt) % 3600;
  [st.catPos, st.catVel] = spring(st.catPos, st.catVel, catIndex, CAT_SPRING, dt);
  [st.pos, st.vel] = spring(st.pos, st.vel, itemIndex, POS_SPRING, dt);
  if (st.prev && Math.abs(st.catPos - catIndex) < .02) st.prev = null;
  if (catIndex !== st.lastCat || itemIndex !== st.lastItem) { st.lastCat = catIndex; st.lastItem = itemIndex; st.kickAge = 0; }
  st.kickAge = Math.min(st.kickAge + dt, 9);
  art.apply(scene, L, {t: st.t, catPos: st.catPos, categoryCount: CATEGORIES.length, index: catIndex, pos: st.pos, labels: labels(catIndex), prev: st.prev, impulse: impulse(st.kickAge)});
  if (noticeMs > 0) noticeMs -= dtMs;
  scene.node('footer').text(noticeMs > 0 ? notice : FOOTER);
  crt?.set('time', st.t);
}

export function dispose() {
  scene?.destroy(); scene = null; crt = null;
}
