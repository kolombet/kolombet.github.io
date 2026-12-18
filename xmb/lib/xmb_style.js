// The look of the XMB, ported from the Android launcher (github.com/Anded116/android-xmb: XmbView.kt, WaveShader.kt, Categories.kt) and its PS3-player
// ancestor (r3ii-xmb): the layout of the category row and the item column, the spring motion, the month-and-hour gradient, and the PS3 "bundle" of seven wave lines.
// Everything here is pure (numbers in, numbers out); xmb_art.js draws it with engine nodes.

// ---- layout -------------------------------------------------------------------------------------------------------------------------------------
// The Android landscape layout on a 360 dp tall screen; `dp` is how many stage pixels one dp is, so one number scales the whole thing.
export function layout(W, H, {dp = H / 400} = {}) {
  const barY = H * .24;
  const iconPx = 32 * dp; // an item's icon box (a placeholder where the item has no art)
  const focusX = W * .24;
  return {
    W, H, dp,
    focusX,
    catSpacing: Math.min(W * .22, 150 * dp),
    catBig: 60 * dp, catSmall: 42 * dp,
    barY, selY: barY + 84 * dp, aboveY: barY - 60 * dp,
    itemH: 52 * dp, iconPx,
    textX: focusX + iconPx / 2 + 16 * dp,
    textMaxW: W - (focusX + iconPx / 2 + 16 * dp) - 20 * dp,
    labelSize: 18 * dp, subSize: 13 * dp, catLabelSize: 15 * dp,
  };
}

export const ABOVE_ALPHA = .55, BELOW_ALPHA = .82, SEL_GROW = .14;

/** Centre of an item `d` rows from the selected one: below the bar in a column, above it, and a pass through the bar between. */
export function itemY(d, L) {
  if (d >= 0) return L.selY + d * L.itemH;
  if (d > -1) return L.aboveY + (d + 1) * (L.selY - L.aboveY);
  return L.aboveY + (d + 1) * L.itemH;
}

const clamp01 = v => Math.min(1, Math.max(0, v));

/** Items fade out as they fly through the category row, under the top edge and at the bottom. */
export function edgeAlpha(y, L) {
  let a = clamp01((Math.abs(y - L.barY) - 44 * L.dp) / (30 * L.dp));
  a *= clamp01((y - 16 * L.dp) / (36 * L.dp));
  a *= clamp01((L.H * 0.86 - y) / (L.itemH / 2));
  return a;
}

/** One row of a column: where it is, how opaque, how big its icon. `colAlpha` is the whole column's (it fades while the categories slide). */
export function rowStyle(i, pos, colAlpha, L) {
  const d = i - pos, y = itemY(d, L), near = Math.max(0, 1 - Math.abs(d));
  const base = d < -.5 ? ABOVE_ALPHA : BELOW_ALPHA;
  return {y, alpha: colAlpha * (base + (1 - base) * near) * edgeAlpha(y, L), iconScale: 1 + SEL_GROW * near, near};
}

/** One category icon: its centre x, its size, how strong its glow, its opacity and its label's opacity. */
export function barStyle(i, catPos, L) {
  const d = Math.abs(i - catPos), t = Math.min(d, 1);
  return {
    x: L.focusX + (i - catPos) * L.catSpacing,
    size: L.catBig + (L.catSmall - L.catBig) * t,
    glow: d < 1 ? 1 - d : 0,
    alpha: 1 - .45 * t,
    labelAlpha: clamp01(1 - d * 1.8),
  };
}

/** A column's offset and opacity while the category row slides (the two columns around catPos are drawn). */
export function columnStyle(c, catPos, L) {
  return {ox: (c - catPos) * L.catSpacing, alpha: 1 - Math.abs(c - catPos) * 1.3};
}

// ---- springs --------------------------------------------------------------------------------------------------------------------------------------
export const CAT_SPRING = {k: 240, c: 27}, POS_SPRING = {k: 150, c: 24};

/** One step of a damped spring toward `target`; returns [pos, vel, moving]. Sub-steps keep it stable on a long frame. */
export function spring(pos, vel, target, {k, c}, dt) {
  const n = Math.max(1, Math.ceil(dt / .008)), h = dt / n;
  for (let i = 0; i < n; i++) { vel += (k * (target - pos) - c * vel) * h; pos += vel * h; }
  if (Math.abs(target - pos) < .0005 && Math.abs(vel) < .002) return [target, 0, false];
  return [pos, vel, true];
}

// ---- theme ----------------------------------------------------------------------------------------------------------------------------------------
// Top and bottom of the gradient for each month (the player's themes), and how much quieter the background is at night.
const THEMES = [
  0x3a4250, 0x8d97a8, 0x5a4512, 0xb59a3e, 0x2b4a14, 0x7aa83a, 0x5a2742, 0xc77aa0,
  0x0f4a2a, 0x3fae6b, 0x3a1f5c, 0x9a6fd0, 0x0b4a52, 0x35b5c0, 0x0d2a5e, 0x4f86d8,
  0x4a1f5a, 0xa35cc0, 0x5a3a08, 0xc98f2a, 0x4a2a16, 0x9a6844, 0x5a0f14, 0xc4373e,
];
const HOUR_BRIGHTNESS = [.72, .72, .72, .72, .72, .76, .82, .9, .96, 1, 1, 1, 1, 1, 1, 1, 1, .98, .94, .9, .85, .8, .76, .74];

/** {top, bottom} 0xRRGGBB for a month (0..11) and an hour (0..23). */
export function theme(month, hour) {
  const k = HOUR_BRIGHTNESS[hour], dim = rgb => (Math.round((rgb >> 16 & 255) * k) << 16) | (Math.round((rgb >> 8 & 255) * k) << 8) | Math.round((rgb & 255) * k);
  return {top: dim(THEMES[month * 2]), bottom: dim(THEMES[month * 2 + 1])};
}

// ---- the wave -------------------------------------------------------------------------------------------------------------------------------------
// The PS3 bundle of the HiBy player: seven thin lines in two layers (four flowing right, three flowing left and twisting more), each
// y = cy + off + A1 sin(k1 theta + P1) + A2 sin(k2 theta + P2), theta = 2 pi x / W, the phases drifting with time (thr_calc of the player).
// [offset, amplitude, waves across the width, speed px/s, phase, phase wobble Hz, brightness 0..255], in the player's 320 px wide units.
const STRANDS = [ // one signal drawn as nested pure sines, all phase-locked to the same sweep: they cross zero together and differ only in height; softer the smaller
  [0, 20, 2.5, 0, 0, 0, 150, 0], [0, 17, 2.5, 0, 0, 0, 120, 0], [0, 14, 2.5, 0, 0, 0, 95, 0], [0, 11, 2.5, 0, 0, 0, 75, 0],
  [0, 8, 2.5, 0, 0, 0, 55, 0], [0, 14.5, 2.5, 0, 0, 0, 40, 0], [0, 5, 2.5, 0, 0, 0, 40, 0],
];
const PLAYER_W = 320, AMP_SCALE = 1.5, BRIGHTNESS = .42, TAU = 2 * Math.PI;
const turns = x => (x - Math.floor(x)) * TAU;

export const STRAND_COUNT = STRANDS.length;

/** The parameters of strand i at time t seconds on a screen W wide (the wave slid `shift` px to the left): {off, a1, a2, p1, p2, k1, k2, alpha} (pixels, radians). */
export function strand(i, t, W, impulse = 0, shift = 0) {
  const [off, amp, cyc, v, ph, wd, alpha, harm] = STRANDS[i], s = W / PLAYER_W * AMP_SCALE;
  const sh = -v * t / PLAYER_W, pd = ph / TAU + .04 * Math.sin(TAU * wd * t);
  const a1 = amp * (1 + .3 * Math.sin(.5 * t) + .18 * impulse); // impulse: a decaying wobble after input, see impulse()
  return {off: off * s, a1: a1 * s, a2: a1 * harm * s, p1: turns(cyc * sh + pd) + TAU * cyc * shift / W, p2: turns((2 * cyc + 1) * sh - 1.7 * pd), k1: cyc, k2: 2 * cyc + 1, alpha: alpha / 255 * BRIGHTNESS};
}

/** The y offset from the wave's centre line of strand `p` at x on a screen W wide. */
export function strandOffset(p, x, W) {
  const th = TAU * x / W;
  return p.off + p.a1 * Math.sin(p.k1 * th + p.p1) + p.a2 * Math.sin(p.k2 * th + p.p2);
}

/** A thin ribbon along strand `p` as mesh geometry: `n` points, `thick` px wide; vertices [x, y, ...] in the stage, centre line at y = cy. */
export function ribbon(p, W, cy, n, thick) {
  const vertices = [], uvs = [], indices = [];
  for (let j = 0; j < n; j++) {
    const x = j * W / (n - 1), y = cy + strandOffset(p, x, W);
    vertices.push(x, y - thick / 2, x, y + thick / 2);
    uvs.push(.1, .5, .1, .5);
    if (j) { const a = 2 * (j - 1); indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  return {vertices, uvs, indices};
}

/** The wobble the traces get when the selection moves: 1 at the input, swinging and dying out over about a second. */
export const impulse = age => Math.exp(-3 * age) * Math.cos(11 * age);

/** How far the wave slides per category step: one half period of the traces (W / 5), which flips the sine and so lands the zero crossings on the grid again. */
export const waveShift = (catPos, W) => catPos * W / 5;
