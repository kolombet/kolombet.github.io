// Draws the Android-style XMB (xmb_style.js has the numbers) with engine nodes: the gradient and PS3 wave behind, the category row with its glowing icons, the item column.
// build() adds the nodes to a container; apply() places them for the current state, every frame. The CRT filter stays on the container above all of this.
import {STRAND_COUNT, barStyle, columnStyle, rowStyle, strand, strandOffset, theme, waveShift} from './xmb_style.js';

export const ASSETS = {
  vectors: {xmb: {json: 'assets/vectors/xmb.json', slug: 'assets/vectors/xmb.slug'}},
  fonts: {sans: {slug: 'assets/fonts/sans.slug'}, sansMedium: {slug: 'assets/fonts/sans_medium.slug'}},
};

// The wave is two sprite batches of the engine's soft radial gradient (white in the middle, black at the edge: added to the picture, black adds nothing): a thin bright
// line of small overlapping dots, and a wide faint glow of big ones. One setSprites() call each per frame.
const DOT = 'generated_linear/gradient_radial_gray.png', DOT_NATIVE = 130, STRIDE = 6;
const CORE_STEP = 1, CORE_SIZE = 6, SOFT_STEP = 8, SOFT_SIZE = 22;
export const ROWS = 12; // the item rows that exist at once: those around the selected one
const ICON_GRADIENT = {type: 'linear', color0: 0xffffff, color1: 0xc9d1dd, from: [0, .08], to: [0, .92]}; // the XMB icon's white, a little cooler towards the bottom

/**
 * @param root a container builder
 * @param {ReturnType<typeof import('./xmb_style.js').layout>} L
 * @param {{label: string, shape: string}[]} categories shape: a name in the xmb vector atlas
 * @param {Date} [now] picks the month's gradient
 */
let waveSoft = null, waveCore = null;

/** Just the gradient and light patch (the screens that are not the menu: no wave, nothing to animate). */
export function backdrop(root, L, now = new Date()) {
  const th = theme(now.getMonth(), now.getHours());
  // background: the month's gradient, and the soft light patch top left
  root.vector('xBg', 'xmb', 'rect', {width: L.W, height: L.H, gradient: {type: 'linear', color0: th.top, color1: th.bottom, from: [0, 0], to: [0, 1]}}).position(0, 0).end();
  const rx = .81 * L.W, ry = .94 * L.W;
  root.vector('xLight', 'xmb', 'disc', {width: 2 * rx, height: 2 * ry, color: 0xffffff, gradient: {type: 'radial', color0: 0xffffff, color1: 0xffffff, alpha0: .12, alpha1: 0, from: [.5, .5], to: [1, .5]}})
    .position(.28 * L.W - rx, .375 * L.W - ry).end();
  graticule(root, L);
}

// An oscilloscope tube's graticule: 10 x 8 divisions, the centre axes brighter with a tick every fifth of a division.
const GRID_X = 10, GRID_Y = 8;
function graticule(root, L) {
  const line = (name, x, y, w, h, alpha) => root.vector(name, 'xmb', 'rect', {width: Math.max(w, 1), height: Math.max(h, 1), color: 0xffffff}).position(x, y).alpha(alpha).end();
  const t = Math.max(1, Math.round(L.dp * .6));
  for (let i = 0; i <= GRID_X; i++) line(`xGv${i}`, Math.min(L.W - t, i * L.W / GRID_X), 0, t, L.H, i === GRID_X / 2 ? .34 : .17);
  for (let j = 0; j <= GRID_Y; j++) line(`xGh${j}`, 0, Math.min(L.H - t, j * L.H / GRID_Y), L.W, t, j === GRID_Y / 2 ? .34 : .17);
  const tw = 5 * L.dp, cx = L.W / 2, cy = L.H / 2;
  for (let i = 1; i < GRID_X * 5; i++) if (i % 5) line(`xTh${i}`, i * L.W / (GRID_X * 5) - t / 2, cy - tw / 2, t, tw, .34);
  for (let j = 1; j < GRID_Y * 5; j++) if (j % 5) line(`xTv${j}`, cx - tw / 2, j * L.H / (GRID_Y * 5) - t / 2, tw, t, .34);
}

export function build(root, L, categories, now = new Date()) {
  backdrop(root, L, now);
  // the wave, added to what is behind: the glow, then the line
  const dots = step => STRAND_COUNT * (Math.ceil(L.W / step) + 1);
  waveSoft = new Float32Array(dots(SOFT_STEP * L.dp) * STRIDE); waveCore = new Float32Array(dots(CORE_STEP * L.dp) * STRIDE);
  root.batch('xWaveSoft', DOT, waveSoft.length / STRIDE).anchor(.5, .5).blending('screen').end();
  root.batch('xWaveCore', DOT, waveCore.length / STRIDE).anchor(.5, .5).blending('screen').end();
  // the category row: a glow under each icon, the icon, its label
  categories.forEach((c, i) => {
    const size = L.catBig, vec = {width: size, height: size, color: 0xffffff};
    root.vector(`xGlow${i}`, 'xmb', c.shape, vec).end();
    root.vector(`xIcon${i}`, 'xmb', c.shape, {...vec, gradient: ICON_GRADIENT}).end();
    root.vectorText(`xCat${i}`, 'sansMedium', c.label, {size: L.catLabelSize, capacity: 24, alignX: .5, shadow: {x: 0, y: L.dp, blur: 3 * L.dp, alpha: .6}}).tint(0xffffff).end();
  });
  // the item column: a pool of rows, each a faint rounded square and a label
  for (let i = 0; i < ROWS; i++) {
    root.vector(`xRowIcon${i}`, 'xmb', 'roundrect', {width: L.iconPx, height: L.iconPx, corner: L.iconPx * .3, color: 0xffffff}).alpha(0).end();
    for (const [k, cap] of [['', 64], ['B', 40], ['C', 24]]) // a row's label, and the cells after it (a label with tabs: see cells())
      root.vectorText(`xRow${k}${i}`, 'sans', '', {size: L.labelSize, capacity: cap, shadow: {x: 0, y: L.dp, blur: 3 * L.dp, alpha: .6}}).tint(0xffffff).alpha(0).end();
  }
}

/** Styles that need the mounted scene (shadows and glows are node properties). */
export function finish(scene, L, categories) {
  categories.forEach((_, i) => {
    scene.node(`xIcon${i}`).setShadow({x: 0, y: 1.6 * L.dp, blur: 2.2 * L.dp, color: 0x000000, alpha: .4});
    scene.node(`xGlow${i}`).setOutline({width: 0, blur: 9 * L.dp, color: 0xffffff, alpha: .9});
  });
}

function place(node, cx, cy, size, base) {
  node.setPivot(base / 2, base / 2).setPosition(cx, cy).setScale(size / base);
}

/**
 * @param scene the mounted scene
 * @param st {catPos, pos (the selected row of the current column, fractional), labels: string[] of that column, prev?: {labels, pos} the column sliding out, t: seconds}
 */
export function apply(scene, L, st) {
  // wave
  const cy = L.H / 2; // the graticule's centre axis
  const fill = (buf, step, size, gain) => {
    let n = 0;
    for (let i = 0; i < STRAND_COUNT; i++) {
      const p = strand(i, st.t, L.W, st.impulse || 0, waveShift(st.catPos, L.W));
      for (let x = 0; x <= L.W + step / 2; x += step) {
        const fade = .85 + .15 * Math.sqrt(Math.max(0, (1 - Math.cos(2 * Math.PI * x / L.W)) / 2)); // dimmer towards the screen's edges
        const o = n++ * STRIDE;
        buf[o] = x; buf[o + 1] = cy + strandOffset(p, x, L.W); buf[o + 2] = 0; buf[o + 3] = size / DOT_NATIVE; buf[o + 4] = Math.min(1, p.alpha * fade * gain); buf[o + 5] = 0xffffff;
      }
    }
    return n;
  };
  scene.node('xWaveSoft').setSprites(waveSoft, fill(waveSoft, SOFT_STEP * L.dp, SOFT_SIZE * L.dp, .16));
  scene.node('xWaveCore').setSprites(waveCore, fill(waveCore, CORE_STEP * L.dp, CORE_SIZE * L.dp, .55));
  // category row
  const count = st.categoryCount;
  for (let i = 0; i < count; i++) {
    const b = barStyle(i, st.catPos, L), icon = scene.node(`xIcon${i}`), glow = scene.node(`xGlow${i}`), label = scene.node(`xCat${i}`);
    const visible = b.x > -L.catSpacing && b.x < L.W + L.catSpacing;
    icon.setRenderable(visible); glow.setRenderable(visible && b.glow > .01); label.setRenderable(visible && b.labelAlpha > .01);
    if (!visible) continue;
    place(icon, b.x, L.barY, b.size, L.catBig); icon.setAlpha(b.alpha);
    place(glow, b.x, L.barY, b.size, L.catBig); glow.setAlpha(b.glow * .6);
    label.setPosition(b.x, L.barY + L.catBig / 2 + 26 * L.dp - L.catLabelSize / 2).setAlpha(b.labelAlpha);
  }
  // item column(s)
  const cols = [{ox: 0, alpha: 1, labels: st.labels, pos: st.pos}];
  if (st.prev) {
    const c = columnStyle(st.prev.index, st.catPos, L), cur = columnStyle(st.index, st.catPos, L);
    cols[0] = {ox: cur.ox, alpha: Math.max(0, cur.alpha), labels: st.labels, pos: st.pos};
    cols.push({ox: c.ox, alpha: Math.max(0, c.alpha), labels: st.prev.labels, pos: st.prev.pos});
  }
  let row = 0;
  for (const col of cols) {
    const first = Math.max(0, Math.floor(col.pos) - 4), last = Math.min(col.labels.length - 1, Math.floor(col.pos) + 8);
    for (let i = first; i <= last && row < ROWS; i++) {
      const r = rowStyle(i, col.pos, col.alpha, L);
      const label = scene.node(`xRow${row}`), icon = scene.node(`xRowIcon${row}`), cb = scene.node(`xRowB${row}`), cc = scene.node(`xRowC${row}`);
      if (r.alpha <= .01) { label.setAlpha(0); cb.setAlpha(0); cc.setAlpha(0); icon.setAlpha(0); continue; }
      const cells = col.labels[i].split('\t'), y = r.y - L.labelSize * .62;
      label.text(cells[0]).setPosition(L.textX + col.ox, y).setAlpha(r.alpha);
      cb.text(cells[1] ?? '').setPosition(L.textX + col.ox + cellX(cells.length, 1, L), y).setAlpha(r.alpha * .85);
      cc.text(cells[2] ?? '').setPosition(L.textX + col.ox + cellX(cells.length, 2, L), y).setAlpha(r.alpha * .85);
      place(icon, L.focusX + col.ox, r.y, L.iconPx * r.iconScale, L.iconPx); icon.setAlpha(r.alpha * .1);
      row++;
    }
  }
  for (; row < ROWS; row++) for (const k of ['', 'B', 'C', 'Icon']) scene.node(`xRow${k}${row}`).setAlpha(0);
}

/** Where cell k of a row with n tab-separated cells starts, from the label's left edge: a two-cell row splits at 45% of the column, a three-cell row at 56% and 80%. */
export function cellX(n, k, L) { return L.textMaxW * (n === 2 ? .45 : k === 1 ? .56 : .8); }
/** How wide cell k of an n-cell row may be, as a fraction of the column. */
export function cellFrac(n, k) { return n === 1 ? 1 : n === 2 ? (k === 0 ? .42 : .55) : [.53, .22, .2][k]; }
