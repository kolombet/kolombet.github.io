// @ts-check
// How a round plays out over time: walking, climbing, swinging, collecting, the camera. Ported from wengine's
// games/ladder/src/game/roundRunner.ts with its timings and order; no oxy and no drawing, the scene draws `view`.
//
// The original awaits promises. Here the script is a generator that yields once per frame, so a round depends on the
// dt sequence alone, not on when a host runs its microtasks. tests/test_ladder.mjs replays the original's frames.
import {initialLine, REEL_STOP, stepLine} from './replay.js';

/** @typedef {import('./replay.js').Floor} Floor */
/** @typedef {import('./replay.js').Step} Step */
/** @typedef {import('./replay.js').Tier} Tier */
/** @typedef {Generator<void, void, number>} Script yields for the next frame's ms */

// The tower is drawn in its own units, scaled and moved into a 1080x1920 screen whose origin is the centre.
export const STAGE_X = -540, STAGE_Y = -1000, STAGE_SCALE = 1.5;
export const FLOOR_SHIFT = 186;
export const PLAYER_BASE_Y = 932, PLAYER_LADDER_X = 355, PLAYER_SCALE = .3;
export const ENEMY_X_POS = [170, 250, 470, 550];
export const CHEST_Y_OFFSET = -44;
/** A skeleton's ribs: bones thrown from its feet would start inside the floor. */
export const BONE_BURST_Y_OFFSET = -60;
export const EXTRA_FLOORS = 10;
export const COIN_FLY_MS = 900;
/** Long enough to fall down the ladder shaft and settle. */
export const PLAYER_DEATH_MS = 4000;

/** The camera stands still while he climbs this many floors, then goes up by as many: his floor becomes the lowest. */
export const PAGE_FLOORS = 4;
const PAGE_MS = 900;
/** A bonus reel, over the middle of the tower: how long it takes to open, to turn, and to show where it stopped. */
export const REEL_Y = -110;
const REEL_OPEN_MS = 450, REEL_SPIN_MS = 3000, REEL_SHOW_MS = 1500;
const CAMERA_START_FLOOR = 3; // the original's camera: from here on it follows every floor
const SPEED = 3, CLIMB_SPEED = 2 * SPEED, WALK_SPEED = 90 * SPEED * 1.3;
const ENEMY_WIDTH = 60, ENEMY_PIVOT_LEFT = 30, PLAYER_2_ENEMY_DIST = 40;
const SKELETON_EXPLODE_MS = 300;
/** Both swing alike: the blade lands 340 ms in, and the clip has 330 ms more. A heart is lost 200 ms into the knight's
 * swing, so a skeleton starts this much before him to land then, and is itself struck this much after. */
const BLADE_LANDS_MS = 140, STRIKE_REST_MS = 330;
/** The compass before a move: it turns, then quivers on its direction for the last SETTLE_MS of the pause. */
const SETTLE_MS = 260, TURNS = 2, QUIVER = .22;

/** How hard the dying knight is thrown at the shaft: from the inner places he already stands over it. */
const DEATH_THROW_BY_SLOT = [.85, .3, .3, .85];

/**
 * @typedef {object} Entity
 * @property {number} id @property {number} floor @property {number} pos 0..3, left to right
 * @property {'monster' | 'money' | 'shard' | 'bonus'} kind @property {number} value a money chest's score @property {boolean} consumed
 * @property {boolean} striking a monster, swinging at the knight @property {boolean} dying @property {Tier} [shard]
 */
/** @typedef {'idle' | 'walk' | 'climb' | 'swing'} PlayerAnim */
/**
 * @typedef {object} View
 * @property {number} playerX @property {number} playerY @property {number} playerScaleX positive faces left
 * @property {PlayerAnim} playerAnim @property {number} playerAnimSerial grows when the clip starts again
 * @property {number} playerFloor @property {boolean} playerDead
 * @property {number} playerDeadDir the throw: its sign the direction, its size the strength
 * @property {number} page the lowest floor the camera shows, or is on its way to
 * @property {number} currentFloor @property {number} cameraOffset @property {Entity[]} entities @property {Compass} compass
 * @property {Reel | null} reel a bonus chest's, while it is open
 */
/** @typedef {Tier | 'bonus'} Treasure what a stage is worth watching for */
/** @typedef {{places: import('./replay.js').Prize[], at: number, landed: boolean}} Reel `at` the place in the middle, and parts of one */
/** @typedef {{shown: boolean, landed: boolean, angle: number}} Compass where he goes next: 0 up, a quarter turn right, minus one left */
/** @typedef {{lives: number, cash: number, jackpots: import('./replay.js').Jackpots}} Hud */
/** @typedef {{tier: Tier, x: number, y: number, scale: number, fromReel?: boolean}} CoinFlight in screen units */
/**
 * @typedef {object} Host
 * @property {(hud: Hud) => void} setHud @property {(line: string) => void} [log]
 * @property {(flight: CoinFlight) => void} coinFlight
 * @property {(kind: 'coins' | 'bones', x: number, y: number) => void} debris in tower units
 */

/** @param {number} outcome @returns {number} */
export const outcomeToPos = outcome => outcome < 0 ? outcome + 2 : outcome + 1;
/** @param {number} floor */
export const floorY = floor => PLAYER_BASE_Y - floor * FLOOR_SHIFT;
/** The tier coins are drawn smaller than the plain one, which also stands for `max`. @param {Tier} [shard] */
export const coinScale = shard => shard && shard !== 'max' ? 1 : .5;
/** @param {number} x @param {number} y @param {number} cameraOffset */
export const toScreen = (x, y, cameraOffset) => ({x: STAGE_X + STAGE_SCALE * x, y: STAGE_Y + STAGE_SCALE * (y + cameraOffset)});

/** @param {Floor[]} floors @returns {Entity[]} */
export function buildEntities(floors) {
  return floors.flatMap(f => f.cells.map(c => {
    /** @type {Entity} */
    const e = {id: c.cellId, floor: f.floorIndex, pos: outcomeToPos(c.position), kind: 'monster', value: 0, consumed: false, striking: false, dying: false};
    if (c.chestType === 'money') { e.kind = 'money'; e.value = c.value ?? 0; }
    if (c.chestType === 'bonus') e.kind = 'bonus';
    if (c.chestType === 'shard') { e.kind = 'shard'; e.shard = c.shard; }
    return e;
  }));
}

/** @param {Entity[]} entities @returns {View} */
export const createView = entities => ({playerX: PLAYER_LADDER_X, playerY: PLAYER_BASE_Y, playerScaleX: PLAYER_SCALE,
  playerAnim: 'idle', playerAnimSerial: 0, playerFloor: 0, playerDead: false, playerDeadDir: 1, currentFloor: 0,
  page: 0, cameraOffset: 0, entities, compass: {shown: false, landed: false, angle: 0}, reel: null});

/** @param {number} ms @returns {Script} */
function* delay(ms) {
  let elapsed = 0;
  do elapsed += yield; while (elapsed < ms);
}
/** @param {number} from @param {number} to @param {number} ms @param {(v: number) => void} set @returns {Script} */
function* tween(from, to, ms, set) {
  if (ms <= 0) { set(to); return; }
  let t = 0, elapsed = 0;
  do {
    elapsed += yield;
    t = Math.min(elapsed / ms, 1);
    set(from + (to - from) * t);
  } while (t < 1);
}
/** Runs both until both are over. @param {Script} a @param {Script} b @returns {Script} */
function* together(a, b) {
  let aDone = a.next().done, bDone = b.next().done;
  while (!aDone || !bDone) {
    const dt = yield;
    if (!aDone) aDone = a.next(dt).done;
    if (!bDone) bDone = b.next(dt).done;
  }
}

/**
 * @param {View} view @param {import('./replay.js').Replay} replay @param {Host} host
 * @param {boolean} [originalCamera] as the original's, for the tests that hold a round to its recording
 * @returns {{done: boolean, update: (dtMs: number) => void}}
 */
export function createRound(view, replay, host, originalCamera = false) {
  /** @param {PlayerAnim} name */
  const animate = name => { view.playerAnim = name; view.playerAnimSerial++; };
  /** @param {import('./replay.js').Standing} s */
  const showStanding = s => host.setHud({lives: s.livesAfter, cash: s.cashBalanceAfter, jackpots: {...s.jackpotsCollectedAfter}});
  /** @param {Step} step */
  const sync = step => { showStanding(step); host.log?.(stepLine(step)); };

  /** @param {number} x @returns {Script} */
  function* walkTo(x) {
    view.playerScaleX = x > view.playerX ? -PLAYER_SCALE : PLAYER_SCALE;
    animate('walk');
    yield* tween(view.playerX, x, Math.abs(x - view.playerX) / WALK_SPEED * 1000, v => { view.playerX = v; });
  }
  /** @returns {Script} */
  function* climb() {
    animate('climb');
    yield* delay(500 / CLIMB_SPEED);
    yield* tween(view.playerY, view.playerY - FLOOR_SHIFT, 2000 / CLIMB_SPEED - 33, v => { view.playerY = v; });
    yield* delay(500 / CLIMB_SPEED);
    view.playerFloor++;
    animate('idle');
  }
  /** Up to the next floors, once he stands on the last of these. @returns {Script} */
  function* turnPage() {
    view.currentFloor++;
    if (view.playerFloor < view.page + PAGE_FLOORS) return;
    const from = view.cameraOffset;
    view.page = view.playerFloor;
    yield* tween(0, 1, PAGE_MS, t => { view.cameraOffset = from + PAGE_FLOORS * FLOOR_SHIFT * t * t * (3 - 2 * t); });
  }
  /** The original's: it waits until he is a few floors up. @returns {Script} */
  function* scroll() {
    if (view.currentFloor >= CAMERA_START_FLOOR)
      yield* tween(view.cameraOffset, view.cameraOffset + FLOOR_SHIFT, 1500 / SPEED, v => { view.cameraOffset = v; });
    view.currentFloor++;
  }
  /** @param {Entity} monster @param {number} wait never longer than the knight's walk @returns {Script} */
  function* strike(monster, wait) {
    if (wait > 0) yield* delay(wait);
    monster.striking = true;
  }
  /** @param {Entity} monster @param {Step} step @returns {Script} */
  function* fight(monster, step) {
    /** @param {number} ms @param {() => void} then @returns {Script} */
    function* after(ms, then) { yield* delay(ms); then(); }
    animate('swing');
    yield* delay(600 / SPEED);
    sync(step);
    if (step.livesAfter <= 0) { // the last heart: the monster stays, the knight comes apart
      view.playerDeadDir = (view.playerX > PLAYER_LADDER_X ? -1 : 1) * DEATH_THROW_BY_SLOT[monster.pos];
      view.playerDead = true;
      yield* together(delay(PLAYER_DEATH_MS), after(STRIKE_REST_MS, () => { monster.striking = false; }));
      return;
    }
    yield* together(delay(SKELETON_EXPLODE_MS), after(BLADE_LANDS_MS, () => { monster.dying = true; }));
    host.debris('bones', ENEMY_X_POS[monster.pos], floorY(monster.floor) + BONE_BURST_Y_OFFSET);
    yield* delay(800 - SKELETON_EXPLODE_MS);
    monster.consumed = true;
    yield* delay(200 / SPEED);
    animate('idle');
  }
  /** What he wins counts once the reel has stopped. @param {Step} step @returns {Script} */
  function* spinReel(step) {
    const places = step.event?.reel ?? [], prize = places[REEL_STOP];
    /** @type {Reel} */
    const reel = {places, at: 1, landed: false};
    view.reel = reel;
    yield* delay(REEL_OPEN_MS);
    yield* tween(0, 1, REEL_SPIN_MS, t => { reel.at = REEL_STOP - (REEL_STOP - 1) * (1 - t) ** 3; });
    reel.at = REEL_STOP;
    reel.landed = true;
    if (prize.kind === 'coin') host.coinFlight({tier: prize.tier, x: 0, y: REEL_Y, scale: 1.7, fromReel: true});
    sync(step);
    yield* delay(REEL_SHOW_MS);
    view.reel = null;
  }
  /** @param {Entity} chest @param {Step} step @returns {Script} */
  function* collect(chest, step) {
    animate('swing');
    yield* delay(800 / SPEED);
    if (chest.kind === 'bonus') {
      chest.consumed = true;
      yield* delay(400 / SPEED);
      animate('idle');
      yield* spinReel(step);
      return;
    }
    sync(step);
    chest.consumed = true;
    const x = ENEMY_X_POS[chest.pos], y = floorY(chest.floor) + CHEST_Y_OFFSET;
    if (chest.shard) host.coinFlight({tier: chest.shard, ...toScreen(x, y, view.cameraOffset), scale: coinScale(chest.shard) * STAGE_SCALE});
    else host.debris('coins', x, y);
    yield* delay(400 / SPEED);
    animate('idle');
    if (chest.shard) yield* delay(COIN_FLY_MS); // it lands in the HUD before the next step
  }
  /** @param {Step} step @returns {Script} */
  function* play(step) {
    if (step.outcome === 0) {
      if (Math.abs(PLAYER_LADDER_X - view.playerX) >= 1) { yield* walkTo(PLAYER_LADDER_X); animate('idle'); }
      if (originalCamera) yield* together(climb(), scroll());
      else { yield* climb(); yield* turnPage(); }
      sync(step);
      return;
    }
    const pos = outcomeToPos(step.outcome);
    const target = view.entities.find(e => e.floor === view.playerFloor && e.pos === pos && !e.consumed);
    if (!target) { sync(step); return; }
    const left = ENEMY_X_POS[pos] - ENEMY_PIVOT_LEFT;
    const x = left < view.playerX ? left + ENEMY_WIDTH + PLAYER_2_ENEMY_DIST : left - PLAYER_2_ENEMY_DIST;
    if (target.kind !== 'monster') { yield* walkTo(x); yield* collect(target, step); return; }
    const early = Math.abs(x - view.playerX) / WALK_SPEED * 1000 - BLADE_LANDS_MS;
    yield* together(walkTo(x), strike(target, early));
    yield* fight(target, step);
  }
  /** Waits, while the compass finds out where he goes next. @param {number} ms @param {Step | undefined} next @returns {Script} */
  function* pause(ms, next) {
    if (!next) { yield* delay(ms); return; }
    const {compass} = view, to = Math.sign(next.outcome) * Math.PI / 2, spin = ms - SETTLE_MS;
    const from = compass.angle % (2 * Math.PI) - TURNS * 2 * Math.PI;
    compass.shown = true; compass.landed = false; compass.angle = from;
    let elapsed = 0;
    do {
      elapsed += yield;
      compass.landed = elapsed >= spin;
      const settling = Math.min((elapsed - spin) / SETTLE_MS, 1);
      compass.angle = compass.landed ? to + QUIVER * Math.sin(settling * Math.PI * 3) * (1 - settling)
        : to + (from - to) * (1 - elapsed / spin) ** 2;
    } while (elapsed < ms);
    compass.angle = to;
    compass.shown = false;
  }
  /** @returns {Script} */
  function* script() {
    yield* pause(800, replay.steps[0]);
    for (const [i, step] of replay.steps.entries()) { yield* play(step); yield* pause(1000, replay.steps[i + 1]); }
  }

  showStanding(replay.initial);
  host.log?.(initialLine(replay.initial));
  const running = script();
  const round = {done: Boolean(running.next().done), update(/** @type {number} */ dtMs) {
    if (!round.done) round.done = Boolean(running.next(dtMs).done);
  }};
  return round;
}

/** Up to `times` steps at once, no further than to the next stage's first moment, a bonus reel or the knight's death.
 * @param {View} view @param {number} times @param {() => void} step @returns {boolean} whether it can go on like this */
export function fastForward(view, times, step) {
  const {page, playerDead, reel} = view;
  while (times-- > 0) {
    step();
    if (view.page !== page || view.playerDead !== playerDead || (view.reel && !reel)) return false;
  }
  return true;
}

/** The jackpot coins and bonus chests still to be won on the stage he is on: on the floors it began with, from his own up.
 * @param {View} view @returns {Treasure[]} from the lowest */
export function treasuresLeft(view) {
  /** @type {Treasure[]} */
  const left = [];
  for (const e of view.entities) {
    const treasure = treasureOf(e);
    if (treasure && !e.consumed && e.floor >= view.playerFloor && e.floor < view.page + PAGE_FLOORS) left.push(treasure);
  }
  return left;
}

/** @param {Entity} e @returns {Treasure | undefined} */
export const treasureOf = e => e.kind === 'bonus' ? 'bonus' : e.shard;
/** Whether a jackpot coin or a bonus chest has got away: he is climbing off its floor, has left it, or died there. @param {View} view @param {Entity} e */
export const gotAway = (view, e) => Boolean(treasureOf(e)) && !e.consumed
  && (e.floor < view.playerFloor || (e.floor === view.playerFloor && (view.playerDead || view.playerAnim === 'climb')));
