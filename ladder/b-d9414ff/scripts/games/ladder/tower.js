// @ts-check
// The tower's solid parts, in tower units: one set of landmarks for the debris (thin walls) and the ragdoll (boxes).
import {FLOOR_SHIFT, PLAYER_BASE_Y, floorY} from './round_runner.js';

/** @typedef {{ax: number, ay: number, bx: number, by: number}} Wall */
/** @typedef {{left: number, top: number, right: number, bottom: number}} Box */

const LEFT = 119, RIGHT = 605;              // the inside of the outer walls, measured on floor.png
const PASSAGE_LEFT = 301, PASSAGE_RIGHT = 409; // the ladder's hole in every floor
const SLAB_DEPTH = 60;
/** The camera does not follow the dead knight: this is as far as he fell in the original, to land on its screen. */
export const MAX_FALL_STOREYS = 5;

/** The ground has no hole, and there is a ceiling: nothing thrown leaves. @param {number} floors @returns {Wall[]} */
export function buildDebrisWalls(floors) {
  const ground = PLAYER_BASE_Y, top = floorY(floors);
  const walls = [
    {ax: LEFT, ay: top, bx: LEFT, by: ground}, {ax: RIGHT, ay: top, bx: RIGHT, by: ground},
    {ax: LEFT, ay: top, bx: RIGHT, by: top}, {ax: LEFT, ay: ground, bx: RIGHT, by: ground}];
  for (let i = 1; i < floors; i++) {
    const y = ground - i * FLOOR_SHIFT;
    walls.push({ax: LEFT, ay: y, bx: PASSAGE_LEFT, by: y}, {ax: PASSAGE_RIGHT, ay: y, bx: RIGHT, by: y});
  }
  return walls;
}

/** What is around a knight who dies on `floor`. The floor that must stop him has no hole; or, when something else closes it
 * from below, one `plug` deep. @param {number} floor @param {number} [lowest] @param {number} [plug] @returns {Box[]} */
export function buildTowerBoxes(floor, lowest = Math.max(0, floor - MAX_FALL_STOREYS), plug = 0) {
  /** @type {Box[]} */
  const boxes = [];
  for (let i = floor; i >= lowest; i--) {
    const top = floorY(i), bottom = top + SLAB_DEPTH;
    if (i === lowest && !plug) boxes.push({left: LEFT, top, right: RIGHT, bottom});
    else boxes.push({left: LEFT, top, right: PASSAGE_LEFT, bottom}, {left: PASSAGE_RIGHT, top, right: RIGHT, bottom});
  }
  if (plug) boxes.push({left: PASSAGE_LEFT, top: floorY(lowest) + plug, right: PASSAGE_RIGHT, bottom: floorY(lowest) + plug + SLAB_DEPTH});
  const top = floorY(floor), bottom = floorY(lowest) + SLAB_DEPTH;
  boxes.push({left: LEFT - SLAB_DEPTH, top, right: LEFT, bottom}, {left: RIGHT, top, right: RIGHT + SLAB_DEPTH, bottom});
  return boxes;
}
