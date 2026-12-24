// @ts-check
// The knight's death: twelve rigid parts jointed as his skeleton is, thrown at the ladder shaft and dropped down it.
// Ported from wengine's knightRagdoll.ts and engine/physics/verlet.ts. The original measures the parts off the live
// animation; he always dies at the same instant of the swing, so here that pose is baked (knight_rig.js).
// Works in the knight's own units, y down.
import {FLOOR_Y, PARTS} from './knight_rig.js';

/** @typedef {import('./tower.js').Box} Box */
/** @typedef {{x: number, y: number, px: number, py: number}} Point its velocity is x - px, per step */
/** @typedef {{o: Point, t: Point, radius: number, angle: number, x: number, y: number, rotation: number}} Part a bone's two ends, and where to draw it */

const STEP_MS = 1000 / 60, MAX_ACCUMULATED = 250;
const DAMPING = .985, ITERATIONS = 20;
/** The original's fall floats, and sticks to the edges of the floors; ours is quicker and slides off them. */
const ORIGINAL = {gravity: 900, friction: .6}, OURS = {gravity: 2000, friction: .15};
/** The throw, units/s at full strength: enough to carry him from an outer place to the shaft. */
const IMPULSE = 900;
/** The head gets this much more of it than the feet, so he topples. */
const TOPPLE = 1.8, BODY_HEIGHT = 300;
export const PART_NAMES = Object.keys(PARTS);

/** A tower box in the units of a knight standing at (x, y): mirrored with him, and lowered to the soles of his boots.
 * @param {Box} box @param {number} x @param {number} y @param {number} scaleX @param {number} scaleY @returns {Box} */
export function toKnight(box, x, y, scaleX, scaleY) {
  const a = (box.left - x) / scaleX, b = (box.right - x) / scaleX;
  return {left: Math.min(a, b), right: Math.max(a, b), top: (box.top - y) / scaleY + FLOOR_Y, bottom: (box.bottom - y) / scaleY + FLOOR_Y};
}

/** @typedef {{x: number, y: number, rotation: number}} Pose */
/** @param {Box[]} boxes in his units @param {number} throwX its sign the direction (his x), its size the strength
 * @param {boolean} [original] he falls as in the original, for the tests that hold him to its recording, and meets the
 * boxes once a frame; otherwise once a step, so that he falls alike at any frame rate */
export function createRagdoll(boxes, throwX, original = false) {
  const {gravity, friction} = original ? ORIGINAL : OURS;
  /** @type {Record<string, Part>} */
  const parts = {};
  /** @type {Point[]} */
  const points = [];
  /** @type {{a: Point, b: Point, rest: number}[]} */
  const links = [];
  /** @param {number[]} at @returns {Point} */
  const point = ([x, y]) => {
    const p = {x, y, px: x, py: y};
    p.px -= IMPULSE * throwX * (.4 + TOPPLE * Math.max(0, (FLOOR_Y - y) / BODY_HEIGHT)) / 60;
    points.push(p);
    return p;
  };
  /** @param {Point} a @param {Point} b */
  const link = (a, b) => links.push({a, b, rest: Math.hypot(b.x - a.x, b.y - a.y)});

  for (const name of PART_NAMES) {
    const rig = PARTS[name], o = point(rig.o), t = point(rig.t);
    parts[name] = {o, t, radius: rig.radius, angle: Math.atan2(t.y - o.y, t.x - o.x), x: o.x, y: o.y, rotation: 0};
  }
  // A joint ties a part's origin to both ends of its parent; a rigid one ties the far end too, so it cannot turn.
  // The solver runs the links in order: parents first, as the original's table lists them.
  for (const name of ['chest', 'HEad', 'Rshoulder', 'Rarm', 'Rhand', 'Lshoulder', 'Larm', 'Sword', 'Rleg', 'Rfoot', 'Lleg', 'Lfoot']) {
    const {o, t} = parts[name], {parent, rigid} = PARTS[name];
    link(o, t);
    if (!parent) continue;
    const up = parts[parent];
    link(o, up.o); link(o, up.t);
    if (rigid) { link(t, up.o); link(t, up.t); }
  }

  const step = () => {
    const g = gravity * (STEP_MS / 1000) ** 2;
    for (const p of points) {
      const vx = (p.x - p.px) * DAMPING, vy = (p.y - p.py) * DAMPING;
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + g;
    }
    for (let i = 0; i < ITERATIONS; i++) for (const {a, b, rest} of links) {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6, k = (rest - d) / d / 2;
      a.x -= dx * k; a.y -= dy * k;
      b.x += dx * k; b.y += dy * k;
    }
  };

  const collideAll = () => {
    for (const name of PART_NAMES) {
      const p = parts[name];
      collide(p.o, p.radius, boxes, friction); collide(p.t, p.radius, boxes, friction);
    }
  };
  const place = () => {
    for (const name of PART_NAMES) {
      const p = parts[name];
      p.x = p.o.x; p.y = p.o.y;
      p.rotation = Math.atan2(p.t.y - p.o.y, p.t.x - p.o.x) - p.angle;
    }
  };
  /** @type {Record<string, Pose>} where each part was a step ago, and where to draw it: between there and where it is */
  const before = {}, shown = {};
  for (const name of PART_NAMES) {
    const {x, y, rotation} = parts[name];
    before[name] = {x, y, rotation}; shown[name] = {x, y, rotation};
  }

  let accumulated = original ? 0 : STEP_MS; // he moves from the first frame on
  return {
    parts, shown,
    /** @param {number} dtMs */
    update(dtMs) {
      accumulated = Math.min(accumulated + dtMs, MAX_ACCUMULATED);
      while (accumulated >= STEP_MS) {
        accumulated -= STEP_MS;
        for (const name of PART_NAMES) { const {x, y, rotation} = parts[name]; Object.assign(before[name], {x, y, rotation}); }
        step();
        if (!original) collideAll();
        place();
      }
      if (original) { place(); collideAll(); }
      // The steps are not the screen's frames: drawn as they come, he would stand still in some frames and jump in others.
      const t = accumulated / STEP_MS;
      for (const name of PART_NAMES) {
        const a = before[name], b = parts[name], s = shown[name], turn = b.rotation - a.rotation;
        s.x = a.x + (b.x - a.x) * t; s.y = a.y + (b.y - a.y) * t;
        s.rotation = a.rotation + (turn - 2 * Math.PI * Math.round(turn / (2 * Math.PI))) * t; // the short way round
      }
    },
  };
}

/** Out of every box, losing the speed into it and most of the speed along it. @param {Point} p @param {number} r @param {Box[]} boxes @param {number} friction */
function collide(p, r, boxes, friction) {
  let outX = 0, outY = 0, hit = false;
  for (const box of boxes) {
    const dx = p.x - Math.min(Math.max(p.x, box.left), box.right), dy = p.y - Math.min(Math.max(p.y, box.top), box.bottom);
    const d2 = dx * dx + dy * dy;
    if (d2 > r * r) continue;
    hit = true;
    if (d2 > 1e-9) {
      const d = Math.sqrt(d2);
      outX += dx / d * (r - d); outY += dy / d * (r - d);
      continue;
    }
    // The centre is inside: out through the nearest face.
    const left = p.x - box.left, right = box.right - p.x, top = p.y - box.top, bottom = box.bottom - p.y;
    const nearest = Math.min(left, right, top, bottom);
    if (nearest === top) outY -= top + r;
    else if (nearest === bottom) outY += bottom + r;
    else if (nearest === left) outX -= left + r;
    else outX += right + r;
  }
  if (!hit) return;
  const len = Math.hypot(outX, outY) || 1e-6, nx = outX / len, ny = outY / len;
  let vx = p.x - p.px, vy = p.y - p.py;
  const into = vx * nx + vy * ny;
  if (into < 0) { vx -= into * nx; vy -= into * ny; }
  p.x += outX; p.y += outY;
  p.px = p.x - vx * (1 - friction); p.py = p.y - vy * (1 - friction);
}
