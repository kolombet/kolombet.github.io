// The public API's types, as JSDoc: `npm run types` emits app/web/oxy2.d.ts from them (and from the
// signatures below), and fails if the implementation no longer matches them (`@implements`, `@type {Oxy}`).
// Scripts see them as globals (`OxyNode`, `OxyScene`, ...) and `oxy` itself through app/web/global.d.ts.

/** @typedef {'linear' | 'quadraticIn' | 'quadraticOut' | 'quadratic' | 'cubicIn' | 'cubicOut' | 'cubic' | 'backOut' | 'bounceOut' | 'elasticOut' | 'backIn' | 'backOutSoft'} OxyEasing */
/** A packed 0xRRGGBB. @typedef {number} OxyColor */
/** @typedef {'container' | 'sprite' | 'spine' | 'tentacle' | 'swipeTrail' | 'vector' | 'vectorText'} OxyNodeType */
/** The opaque generation-checked node id, `n:<slot>:<generation>`. @typedef {string} OxyNodeId */
/** @typedef {{x: number, y: number, w: number, h: number}} OxyRect */
/** @typedef {{x: number, y: number, r: number}} OxyCircle */
/** In the node's own local space; `sprite` names another sprite node whose alpha clips. @typedef {{rect: OxyRect} | {circle: OxyCircle} | {sprite: string}} OxyMask */
/** @typedef {{rect: OxyRect} | {circle: OxyCircle}} OxyHitArea */
/** A named profile preset (the engine's). @typedef {string} OxyShapeName */
/** @typedef {number | [number, number] | number[]} OxyFilterValue */
/** @typedef {'linear' | 'nearest'} OxyTextureFilter */

/**
 * @typedef {object} OxyPointerEvent
 * @property {'pointerdown' | 'pointermove' | 'pointerup' | 'click'} type
 * @property {OxyNodeId | null} node
 * @property {number} x
 * @property {number} y
 * @property {number} pointerId
 */
/**
 * @typedef {object} OxyReelEvent
 * @property {'reelwrapped' | 'reelstopped' | 'slotchanged'} type
 * @property {OxyNodeId} node
 * @property {number} index the wrapped carrier's index (`reelwrapped`), else -1
 * @property {OxyNode | null} slot the carrier to refill (`reelwrapped`), else null
 */
/**
 * @typedef {object} OxyNodeEvents
 * @property {OxyPointerEvent} pointerdown
 * @property {OxyPointerEvent} pointermove
 * @property {OxyPointerEvent} pointerup
 * @property {OxyPointerEvent} click
 * @property {OxyReelEvent} reelwrapped
 * @property {OxyReelEvent} slotchanged native slot symbols or phase changed
 * @property {OxyReelEvent} reelstopped
 */
/**
 * @typedef {object} OxyMeshGeometry
 * @property {number[]} vertices [x, y, ...]
 * @property {number[]} uvs [u, v, ...] in the frame's own [0, 1] space, as many as vertices
 * @property {number[]} indices [a, b, c, ...] whole triangles
 */
/**
 * Single-page BMFont JSON metrics; glyph offsets are measured from the line top.
 * @typedef {object} OxyBitmapFontData
 * @property {{size: number}} info
 * @property {{lineHeight: number, base?: number, scaleW: number, scaleH: number, pages?: number, packed?: number}} common
 * @property {{id: number, x: number, y: number, width: number, height: number, xoffset: number, yoffset: number, xadvance: number, page?: number}[]} chars
 * @property {{first: number, second: number, amount: number}[]} [kernings]
 */
/**
 * @typedef {object} OxyBitmapTextOptions
 * @property {number} [capacity] maximum Unicode characters including line breaks, fixed at creation (default 128, maximum 4096)
 * @property {number} [size] pixels, defaults to the exported font size
 * @property {number} [letterSpacing] extra pixels between glyph advances
 * @property {number} [alignX] 0 left, 0.5 center, 1 right, per line
 * @property {number} [alignY] 0 top, 0.5 middle, 1 bottom of the line-height box
 * @property {string} [face] vectorText from a vector atlas: one of the typefaces baked into it (vector_bake.mjs faces); default its own font
 * @property {OxyVectorOutline} [outline] vectorText only: an outline behind the fill
 * @property {OxyVectorShadow} [shadow] vectorText only: a shadow behind the fill (and the outline)
 */
/**
 * A vector node's outline: its fill grown by `width`, drawn behind it in one colour (node alpha fades it, node tint does
 * not colour it). Distances are the node's own pixels (they scale with it); measured from the outlines, not a texture,
 * so sharp at any scale.
 * @typedef {object} OxyVectorOutline
 * @property {number} [width] pixels, 0..256 (default 2)
 * @property {number} [color] RGB (default black)
 * @property {number} [alpha] 0..1 (default 1)
 * @property {number} [blur] pixels the edge fades over, 0..256 (default 0: crisp); a large blur at width 0 is a glow
 */
/**
 * A vector node's shadow: the (outlined) fill moved by x, y, grown by `spread`, feathered over `blur`, behind the
 * outline. Invisible until it has an offset, a blur or a spread.
 * @typedef {object} OxyVectorShadow
 * @property {number} [x] pixels right, -4096..4096 (default 0)
 * @property {number} [y] pixels down, -4096..4096 (default 0)
 * @property {number} [blur] pixels, 0..256 (default 0)
 * @property {number} [spread] pixels the shape grows by before the blur, 0..256 (default 0)
 * @property {number} [color] RGB (default black)
 * @property {number} [alpha] 0..1 (default 1)
 */
/**
 * @typedef {object} OxyTentacleOptions
 * @property {number} [length]
 * @property {number} [width]
 * @property {number} [curl]
 * @property {number} [amplitude]
 * @property {number} [frequency]
 * @property {number} [waves]
 * @property {number} [phase]
 * @property {number} [smoothing]
 * @property {number} [surge]
 * @property {number} [surgePeriod] ms
 * @property {number} [surgeOffset] rad
 * @property {OxyColor} [tint]
 * @property {{width?: OxyShapeName, sway?: OxyShapeName, curl?: OxyShapeName, alpha?: OxyShapeName}} [shape]
 */
/**
 * @typedef {object} OxyTrailOptions
 * @property {number} [minDist]
 * @property {number} [simplifyTolerance]
 * @property {number} [smoothIters]
 * @property {number} [width]
 * @property {number} [lifetime] ms
 * @property {number} [headCap] a round head of this many fan triangles (integer 0..32); 0, the default, a sharp point
 * @property {OxyColor} [tint]
 * @property {{width?: OxyShapeName, alpha?: OxyShapeName}} [shape]
 */
/**
 * DEPRECATED: the C++ reel node (src/scene/reel_strip.h); the reel games drive their own JS reel engine.
 * @typedef {object} OxyReelOptions
 * @property {number} [stepTime]
 * @property {number} [startTime]
 * @property {number} [landTime]
 * @property {OxyEasing} [startEasing]
 * @property {OxyEasing} [landEasing]
 */
/**
 * @typedef {object} OxyFilter
 * @property {string} name
 * @property {(uniform: string, value: OxyFilterValue) => OxyFilter} set a uniform, by name
 */
/**
 * @typedef {object} OxyFilterDef
 * @property {string} name
 * @property {{name: string, type: 'float' | 'color' | 'vec2' | 'texel2' | 'mat4'}[]} uniforms
 */
/**
 * @typedef {object} OxyTransform
 * @property {number} [x]
 * @property {number} [y]
 * @property {number} [scaleX]
 * @property {number} [scaleY]
 * @property {number} [rotation]
 * @property {number} [pivotX]
 * @property {number} [pivotY]
 * @property {number} [alpha]
 * @property {boolean} [visible]
 */
/**
 * @typedef {object} OxyCameraOptions
 * @property {number} [zoom] reference-plane scale; 1 preserves authored composition
 * @property {number} [referenceDepth] positive reference plane distance (default 1000)
 * @property {number} [centerX] zoom center in root-local coordinates
 * @property {number} [centerY]
 * @property {number} [offsetX] additive root-local camera translation/shake
 * @property {number} [offsetY]
 */
/**
 * @typedef {object} OxyNodeInfo
 * @property {OxyNodeId} id
 * @property {OxyNodeType} type
 * @property {string} name
 * @property {boolean} renderable
 * @property {number} depth zero uses the camera reference plane; independent of zIndex
 * @property {Required<OxyCameraOptions> | null} camera
 * @property {boolean} cameraVisible computed near-plane visibility
 * @property {number} zIndex
 * @property {boolean} sortChildren
 * @property {{rect: OxyRect} | {circle: OxyCircle} | {sprite: string | null} | null} mask
 * @property {Required<OxyTransform>} transform
 * @property {{a: number, b: number, c: number, d: number, x: number, y: number, alpha: number}} world
 * @property {OxyNodeInfo[]} children
 * @property {{frameKey: string, anchorX: number, anchorY: number, tint: OxyColor, fill: OxyColor, blending: string}} [sprite]
 * @property {{skeletonKey: string, skin: string | null, tint: OxyColor, tracks: {name: string, track: number, loop: boolean, delay: number}[]}} [spine]
 * @property {Required<Omit<OxyTentacleOptions, 'shape'>> & {segments: number, blending: string}} [tentacle]
 * @property {Required<Omit<OxyTrailOptions, 'shape'>> & {maxPoints: number, pointCount: number, blending: string}} [swipeTrail]
 */
/**
 * A live node of the mounted scene. Every setter returns the node; a stale node throws.
 * @typedef {object} OxyNode
 * @property {(value: string | number) => OxyNode} text updates bitmap text; unknown characters use ? when available
 * @property {() => {width: number, height: number}} textSize advance width and line-height box in local pixels
 * @property {OxyScene} scene
 * @property {OxyNodeId} id the opaque public id (the one inspect() reports), for comparing two refs
 * @property {(on?: boolean) => OxyNode} interactive only an interactive node is hit-tested
 * @property {(on?: boolean) => OxyNode} draggable implies interactive; the drag runs in C++
 * @property {(shape: OxyHitArea | null) => OxyNode} hitArea null goes back to the sprite's own quad
 * @property {<K extends keyof OxyNodeEvents>(type: K, listener: (event: OxyNodeEvents[K]) => void) => OxyNode} on
 * @property {<K extends keyof OxyNodeEvents>(type: K, listener?: (event: OxyNodeEvents[K]) => void) => OxyNode} off
 * @property {(value: number) => OxyNode} setZIndex
 * @property {(value?: boolean) => OxyNode} setSortChildren
 * @property {(x: number, y: number) => OxyNode} setPosition
 * @property {(x: number, y?: number) => OxyNode} setScale
 * @property {(geometry: OxyMeshGeometry) => OxyNode} setGeometry reshapes a mesh during play: no more vertices or triangles than it was built with (nothing is allocated after build)
 * @property {(x: number, y?: number) => OxyNode} scaleTo
 * @property {(radians: number) => OxyNode} setRotation
 * @property {(x: number, y: number) => OxyNode} setPivot
 * @property {(alpha: number) => OxyNode} setAlpha
 * @property {(depth: number) => OxyNode} setDepth direct camera child depth; descendants inherit its projection
 * @property {(options: OxyCameraOptions | null) => OxyNode} setCamera configure a container camera; null disables it
 * @property {(zoom: number) => OxyNode} setZoom set enabled camera zoom
 * @property {(x: number, y: number) => OxyNode} setOffset set enabled camera offset
 * @property {(x: number, y?: number) => OxyNode} setSkew
 * @property {(key: string) => OxyNode} setFrame a sprite's atlas frame; the key must already be loaded
 * @property {(name: string, opts?: {track?: number, loop?: boolean, delay?: number, mix?: number}) => OxyNode} animation a Spine node plays this animation from its start, blending in from the pose it replaces over `mix` seconds
 * @property {(name: string) => {x: number, y: number, rotation: number, scaleX: number, scaleY: number} | null} bone a Spine node's bone as the last update posed it, in the skeleton's space (y up); null without such a bone
 * @property {(visible: boolean) => OxyNode} setVisible
 * @property {(color: OxyColor) => OxyNode} setTint
 * @property {(width: number, height: number, corner?: number) => OxyNode} setVectorSize a vector shape at a new size; `corner` > 0 on a shape baked with a slice keeps its corners that size (nine-slice)
 * @property {(outline: OxyVectorOutline | null) => OxyNode} setOutline a vector shape's or vector text's outline; null removes it
 * @property {(shadow: OxyVectorShadow | null) => OxyNode} setShadow a vector shape's or vector text's shadow; null removes it
 * @property {(color: OxyColor) => OxyNode} setFill
 * @property {(renderable: boolean) => OxyNode} setRenderable not drawn (nor its subtree) but still positioned and inspectable
 * @property {(shape: OxyMask | null) => OxyNode} mask
 * @property {(transform: OxyTransform) => OxyNode} setTransform
 * @property {(x: number, y: number) => OxyNode} moveBy
 * @property {(radians: number) => OxyNode} rotateBy
 * @property {() => OxyNodeInfo} inspect
 * @property {() => {a: number, b: number, c: number, d: number, x: number, y: number}} world this node's world matrix (safe-zone units) as the last frame left it; unlike inspect(), not its subtree
 * @property {(data: Float32Array, count?: number) => OxyNode} setSprites a batch node's whole per-frame update: 6 floats per sprite {x, y, rotation, scale, alpha, tint}
 * @property {(options?: OxyTentacleOptions) => OxyNode} tentacle reconfigures a tentacle node
 * @property {(options?: OxyTrailOptions) => OxyNode} trail reconfigures a trail node
 * @property {(options: OxyParticlePlayback) => OxyParticleHandle} playParticles starts a native effect; paths and arrivals advance without JS
 * @property {(speed: number) => OxyNode} setParticleSpeed 0 pauses all instances in this particle node
 * @property {() => OxyNode} clearParticles cancels every instance and removes its particles immediately
 * @property {() => {alive: number, active: number, speed: number, tailPoints: number, tailVertices: number}} particleState native instance/particle/tail counts
 * @property {(x: number, y: number) => OxyNode} pushPoint a trail's per-frame point, in its PARENT space
 * @property {() => OxyNode} clearPoints drops a trail's points at once, no fade
 * @property {(name: string, params?: Record<string, OxyFilterValue>) => OxyFilter} filter attaches a named built-in filter
 * @property {(list: [name: string, params?: Record<string, OxyFilterValue>][]) => OxyFilter[]} filters replaces the node's filters with a chain, applied in order
 * @property {() => OxyNode} clearFilters
 * @property {(options?: OxyReelOptions) => OxyNode} reel DEPRECATED: the C++ reel node
 * @property {(i: number) => OxyNode} reelSlot DEPRECATED: the C++ reel node
 * @property {(logicalSlot: number) => OxyNode} reelNodeAt DEPRECATED: the C++ reel node
 * @property {() => OxyNode} startSpin DEPRECATED: the C++ reel node
 * @property {(steps: number) => OxyNode} stopSpin DEPRECATED: the C++ reel node
 */
/**
 * @typedef {{x: number, y: number, scale?: number}} OxyParticleOrigin
 * @typedef {object} OxyParticleOptions
 * @property {Record<string, any>} effects baked studio effects, keyed by name
 * @property {{sides: Record<string, number>, frames: Record<string, number>, shaded: string[]}} textures loaded particle atlas metadata
 * @property {number} [maxInstances=32] concurrent effect instances, 1..64; no per-particle scene nodes
 * @property {OxyParticleTailOptions & {maxPoints?: number}} [tail] preallocates native SwipeTrail storage for every instance; requires the generated_linear atlas
 * @typedef {OxyTrailOptions & {alpha?: number, blending?: 'normal' | 'screen' | 'add'}} OxyParticleTailOptions
 * @typedef {object} OxyParticlePlayback
 * @property {string} effect configured effect name
 * @property {number} [seed=1] unsigned 32-bit random seed
 * @property {OxyParticleOrigin} [origin] stationary emitter origin in this node's local space (y down)
 * @property {number} [delay=0] seconds before emission/path starts
 * @property {number} [prewarm=0] stationary simulation to prewarm, seconds (0..60)
 * @property {{from: OxyParticleOrigin, to: OxyParticleOrigin, control?: OxyParticleOrigin, duration: number, easing?: OxyEasing | 'smoothstep'}} [path] linear or quadratic Bézier; engine stops emission at arrival, existing particles live out their lives
 * @property {string} [arrival] effect started at the destination by the engine
 * @property {boolean | OxyParticleTailOptions} [tail] defaults to the node's tail settings; false disables, an object overrides tint/width/alpha/profile for this instance
 * @typedef {object} OxyParticleHandle
 * @property {boolean} done true after particles and the optional polygonal tail expire
 * @property {number} alive current particles, including arrival
 * @property {(x: number, y: number, scale?: number) => OxyParticleHandle} move switches to manual origin; existing particles retain their positions
 * @property {() => OxyParticleHandle} stop cancels path/arrival and stops emission; existing particles expire naturally
 */
/**
 * @typedef {object} OxyScene
 * @property {(options: OxyCameraOptions & {root: OxyNode}) => OxyNode} createCamera enable camera on an existing world container
 * @property {OxyNode} root
 * @property {(name: string) => OxyNode} node a node by its build-time name
 * @property {(id: OxyNodeId | number) => OxyNode} ref a node by the id inspect() reports
 * @property {(id: OxyNodeId | number) => OxyNodeInfo} inspectNode
 * @property {() => {revision: number, root: OxyNodeInfo}} inspect
 * @property {() => void} destroy
 */
/**
 * `oxy.scene()`: builds the tree, then mount() makes it the live scene.
 * @typedef {object} OxyBuilder
 * @property {(name: string, font: string, text?: string | number, options?: OxyBitmapTextOptions) => OxyBuilderNode<OxyBuilder>} bitmapText
 * @property {(name: string, atlas: string, shape: string, options?: OxyVectorOptions) => OxyBuilderNode<OxyBuilder>} vector named filled vector shape
 * @property {(name: string, font: string, text?: string | number, options?: OxyBitmapTextOptions) => OxyBuilderNode<OxyBuilder>} vectorText Slug vector text from a `slug` font (or a vector atlas baked with one, which then draws text and shapes in one call), bitmapText's options and layout; `size` is pixels per em (default 32)
 * @property {(name: string) => OxyBuilderNode<OxyBuilder>} container
 * @property {(name: string, frame: string) => OxyBuilderNode<OxyBuilder>} sprite
 * @property {(name: string, frame: string, geometry: OxyMeshGeometry) => OxyBuilderNode<OxyBuilder>} mesh a sprite node drawn with its own geometry
 * @property {(name: string, skeleton: string) => OxyBuilderNode<OxyBuilder>} spine
 * @property {(name: string, options?: OxyTentacleOptions & {segments?: number}) => OxyBuilderNode<OxyBuilder>} tentacle
 * @property {(name: string, options?: OxyTrailOptions & {maxPoints?: number}) => OxyBuilderNode<OxyBuilder>} trail
 * @property {(name: string, options: OxyReelOptions & {slots: number, cellHeight?: number}) => OxyBuilderNode<OxyBuilder>} reel DEPRECATED: the C++ reel node
 * @property {(name: string, frame: string, capacity: number) => OxyBuilderNode<OxyBuilder>} batch up to `capacity` sprites of one frame, filled per frame with setSprites
 * @property {(name: string, options: OxyParticleOptions) => OxyBuilderNode<OxyBuilder>} particles native baked effects, compact storage allocated at build time
 * @property {() => OxyScene} mount
 * @property {() => void} abort
 */
/**
 * A node being built; `end()` closes it and returns its parent.
 * @template P
 * @typedef {object} OxyBuilderNode
 * @property {(name: string, font: string, text?: string | number, options?: OxyBitmapTextOptions) => OxyBuilderNode<OxyBuilderNode<P>>} bitmapText
 * @property {(name: string, atlas: string, shape: string, options?: OxyVectorOptions) => OxyBuilderNode<OxyBuilderNode<P>>} vector
 * @property {(name: string, font: string, text?: string | number, options?: OxyBitmapTextOptions) => OxyBuilderNode<OxyBuilderNode<P>>} vectorText
 * @property {(value: string | number) => OxyBuilderNode<P>} text
 * @property {(name: string) => OxyBuilderNode<OxyBuilderNode<P>>} container
 * @property {(name: string, frame: string) => OxyBuilderNode<OxyBuilderNode<P>>} sprite
 * @property {(name: string, frame: string, geometry: OxyMeshGeometry) => OxyBuilderNode<OxyBuilderNode<P>>} mesh
 * @property {(name: string, skeleton: string) => OxyBuilderNode<OxyBuilderNode<P>>} spine
 * @property {(name: string, options?: OxyTentacleOptions & {segments?: number}) => OxyBuilderNode<OxyBuilderNode<P>>} tentacle
 * @property {(name: string, options?: OxyTrailOptions & {maxPoints?: number}) => OxyBuilderNode<OxyBuilderNode<P>>} trail
 * @property {(name: string, options: OxyReelOptions & {slots: number, cellHeight?: number}) => OxyBuilderNode<OxyBuilderNode<P>>} reel DEPRECATED: the C++ reel node
 * @property {(name: string, frame: string, capacity: number) => OxyBuilderNode<OxyBuilderNode<P>>} batch
 * @property {(name: string, options: OxyParticleOptions) => OxyBuilderNode<OxyBuilderNode<P>>} particles
 * @property {(i: number) => OxyBuilderNode<OxyBuilderNode<P>>} slot DEPRECATED: descends into a C++ reel node's carrier i
 * @property {(depth: number) => OxyBuilderNode<P>} depth zero uses camera referenceDepth
 * @property {(options?: OxyCameraOptions) => OxyBuilderNode<P>} camera enable camera on this container
 * @property {(x: number, y: number) => OxyBuilderNode<P>} position
 * @property {(x: number, y?: number) => OxyBuilderNode<P>} scale
 * @property {(radians: number) => OxyBuilderNode<P>} rotation
 * @property {(x: number, y: number) => OxyBuilderNode<P>} pivot
 * @property {(x: number, y?: number) => OxyBuilderNode<P>} skew
 * @property {(geometry: OxyMeshGeometry) => OxyBuilderNode<P>} geometry
 * @property {(alpha: number) => OxyBuilderNode<P>} alpha
 * @property {(visible: boolean) => OxyBuilderNode<P>} visible
 * @property {(renderable: boolean) => OxyBuilderNode<P>} renderable
 * @property {(x: number, y: number) => OxyBuilderNode<P>} anchor
 * @property {(color: OxyColor) => OxyBuilderNode<P>} tint
 * @property {(color: OxyColor) => OxyBuilderNode<P>} fill
 * @property {(mode: string) => OxyBuilderNode<P>} blending
 * @property {(name: string, options?: {track?: number, loop?: boolean, delay?: number}) => OxyBuilderNode<P>} animation
 * @property {(name: string) => OxyBuilderNode<P>} skin
 * @property {() => P} end
 */
/**
 * A chain on one (node, property), stepped in C++. Times are milliseconds.
 * @typedef {object} OxyTween
 * @property {(value?: number) => OxyTween} start
 * @property {(value: number, time: number, ease?: OxyEasing) => OxyTween} to
 * @property {(value: number, time: number, ease?: OxyEasing) => OxyTween} by
 * @property {(velocity: number, min: number, max: number) => OxyTween} scroll iOS scroll physics from the current value: decelerate from `velocity` (units/ms; fluid-scroll), springing back to `min`/`max` past them; ends at rest
 * @property {(time: number) => OxyTween} delay
 * @property {(count?: number) => OxyTween} repeat
 * @property {(fn: () => void) => OxyTween} call
 * @property {(name: string) => OxyTween} signal emits `oxy.events` signal `name` at this point of the chain
 * @property {(fn: () => void) => OxyTween} then
 * @property {Promise<void>} done resolves when the chain reaches this point
 * @property {() => OxyTween} stop
 * @property {() => OxyTween} complete
 * @property {boolean} isActive
 */
/** @typedef {Omit<OxyTween, 'to' | 'by'> & {to: (color: OxyColor, time: number, ease?: OxyEasing) => OxyColorTween, by: () => never}} OxyColorTween */
/** A flipbook: each frame key shows for `time`. @typedef {Omit<OxyTween, 'to' | 'by'> & {to: () => never, by: () => never, frames: (keys: string[], time: number, ease?: OxyEasing) => OxyTextureTween}} OxyTextureTween */
/**
 * Tweens by node NAME on the mounted scene.
 * @typedef {object} OxyTweens
 * @property {(node: string) => OxyTween} cameraZoom reference-plane camera zoom
 * @property {(node: string) => OxyTween} cameraOffsetX additive camera translation/shake
 * @property {(node: string) => OxyTween} cameraOffsetY
 * @property {(node: string) => OxyTween} positionX
 * @property {(node: string) => OxyTween} positionY
 * @property {(node: string) => OxyTween} scale
 * @property {(node: string) => OxyTween} scaleX
 * @property {(node: string) => OxyTween} scaleY
 * @property {(node: string) => OxyTween} rotation
 * @property {(node: string) => OxyTween} alpha
 * @property {(node: string) => OxyTween} pivotX
 * @property {(node: string) => OxyTween} pivotY
 * @property {(node: string) => OxyTween} skewX
 * @property {(node: string) => OxyTween} skewY
 * @property {(node: string) => OxyTween} angle degrees, always the short way round
 * @property {(node: string, mix?: 'rgb' | 'hsv') => OxyColorTween} tint
 * @property {(node: string, mix?: 'rgb' | 'hsv') => OxyColorTween} fill
 * @property {(node: string) => OxyTextureTween} texture
 * @property {(node: string, i: number) => OxyTween} vertexX
 * @property {(node: string, i: number) => OxyTween} vertexY
 * @property {() => number} activeCount
 */
/**
 * @typedef {object} OxyEvents
 * @property {() => OxyEvents} pump drains the event queue; both hosts call it before update(dtMs)
 * @property {number} dropped records lost to ring-buffer overflow since the scene started
 * @property {(name: string, listener: (name: string) => void) => OxyEvents} on
 * @property {(name: string, listener?: (name: string) => void) => OxyEvents} off
 * @property {(name: string) => void} emit
 */
/**
 * A sound bank: JSON that names events and the sound files they play, paths relative to the bank file. Shaped after FMOD
 * Studio's concepts (events, parameters, buses) so scenes written against oxy.sound move to FMOD banks unchanged.
 * @typedef {object} OxySoundBankData
 * @property {Record<string, {volume?: number}>} [buses] 'bus:/Music', 'bus:/SFX/UI' (parents are made as needed); 'bus:/' is the master
 * @property {Record<string, {default?: number}>} [parameters] global parameters (oxy.sound.setParameterByName)
 * @property {Record<string, OxySoundEventData>} events 'event:/UI/Click' -> what it plays
 */
/**
 * @typedef {object} OxySoundEventData
 * @property {string | string[]} sound one file, or several: each start picks one by `pick`
 * @property {'random' | 'shuffle' | 'sequence'} [pick] default 'shuffle' (random, never the same twice in a row)
 * @property {string} [bus] default 'bus:/'
 * @property {boolean} [loop]
 * @property {number | [number, number]} [volume] linear gain, or a random range per start (default 1)
 * @property {number | [number, number]} [pitch] rate factor, or a random range per start (default 1)
 * @property {number} [fadeIn] ms
 * @property {number} [fadeOut] ms, used by stop('fadeout')
 * @property {number} [max] instances playing at once (default unlimited)
 * @property {'oldest' | 'none'} [steal] past `max`: stop the oldest, or do not start (default 'oldest')
 * @property {'high' | 'normal' | 'low' | number} [priority] when the bank loads its sounds: the higher first
 *   (high 2, normal 1, low 0; default 'normal'). What the first spin needs is 'high', a long music file or a rare
 *   jackpot 'low'. A start that has to wait for its sound, or event.loadSampleData(), goes ahead of them all
 * @property {Record<string, {default?: number, global?: boolean, volume?: [number, number][], pitch?: [number, number][]}>} [parameters]
 *   by name: `global` reads oxy.sound's value instead of the instance's; `volume`/`pitch` are [value, factor] points,
 *   linear between them and flat past the ends
 */
/** 'starting': started, waiting for its sound to finish loading. @typedef {'starting' | 'playing' | 'stopping' | 'stopped'} OxySoundPlaybackState */
/** FMOD's sample loading states. @typedef {'unloaded' | 'loading' | 'loaded' | 'error'} OxySoundLoadingState */
/** @typedef {'fadeout' | 'immediate'} OxySoundStopMode */
/**
 * An event instance (FMOD's EventInstance): one playback of an event, started and stopped as often as wanted until released.
 * @typedef {object} OxySoundInstance
 * @property {() => OxySoundInstance} start from the beginning (a playing instance restarts). If its sound has not loaded yet it
 *   waits in 'starting' (loading it now if nobody asked before) and plays when it arrives; a one-shot more than 250 ms
 *   late is dropped instead
 * @property {(mode?: OxySoundStopMode) => OxySoundInstance} stop 'fadeout' (default) uses the event's fadeOut
 * @property {() => void} release frees it once it has stopped (now, if it is stopped); it cannot start again
 * @property {() => boolean} isValid false once released and stopped
 * @property {() => OxySoundPlaybackState} getPlaybackState
 * @property {(volume: number) => OxySoundInstance} setVolume
 * @property {() => number} getVolume
 * @property {(pitch: number) => OxySoundInstance} setPitch
 * @property {() => number} getPitch
 * @property {(paused: boolean) => OxySoundInstance} setPaused
 * @property {() => boolean} getPaused
 * @property {(name: string, value: number) => OxySoundInstance} setParameterByName
 * @property {(name: string) => number} getParameterByName
 * @property {() => OxySoundEvent} getDescription
 */
/**
 * An event description (FMOD's EventDescription), from oxy.sound.getEvent.
 * @typedef {object} OxySoundEvent
 * @property {() => string} getPath
 * @property {() => OxySoundInstance} createInstance
 * @property {() => boolean} isOneshot it does not loop
 * @property {() => number} getLength ms, of its first sound
 * @property {() => number} getInstanceCount
 * @property {() => void} releaseAllInstances
 * @property {() => Promise<OxySoundLoadingState>} loadSampleData load its sounds now; resolves once they settle (never rejects)
 * @property {() => OxySoundLoadingState} getSampleLoadingState
 */
/**
 * A mixer bus (FMOD's Bus). Its volume and mute apply to everything routed through it and its child buses.
 * @typedef {object} OxySoundBus
 * @property {() => string} getPath
 * @property {(volume: number) => OxySoundBus} setVolume
 * @property {() => number} getVolume
 * @property {(muted: boolean) => OxySoundBus} setMute
 * @property {() => boolean} getMute
 * @property {(paused: boolean) => OxySoundBus} setPaused
 * @property {() => boolean} getPaused
 * @property {(mode?: OxySoundStopMode) => OxySoundBus} stopAllEvents
 */
/**
 * @typedef {object} OxySoundBank
 * @property {string} path
 * @property {() => string[]} getEventPaths
 * @property {() => Promise<OxySoundLoadingState>} loadSampleData load all its sounds; resolves once they settle (never rejects)
 * @property {() => OxySoundLoadingState} getSampleLoadingState
 * @property {() => void} unload stops and releases its events' instances, frees sounds no other bank uses
 */
/**
 * Sound, both hosts, shaped after FMOD Studio's API (the system, event descriptions and instances, buses, parameters):
 * Web Audio in the browser, miniaudio natively. The browser starts sound only after the first key or pointer press.
 * Sound is presentation: it is not paused or sped up with oxy.pause()/timeScale, and outlives a scene (like FMOD).
 * Sound data never holds a frame up: it loads in the background on both hosts (FMOD's bank metadata vs sample data).
 * @typedef {object} OxySound
 * @property {(url: string, options?: {loadSampleData?: boolean}) => Promise<OxySoundBank>} loadBank JSON (OxySoundBankData). It
 *   resolves once the bank is read, not its sounds: they load in the background (or, with `loadSampleData: false`, when
 *   bank/event.loadSampleData() asks or an event first starts), so a game shows before its audio has arrived
 * @property {(path: string) => OxySoundEvent} getEvent 'event:/UI/Click'; throws for an event no loaded bank has
 * @property {(path: string) => OxySoundBus} getBus 'bus:/' is the master
 * @property {(name: string, value: number) => OxySound} setParameterByName a global parameter
 * @property {(name: string) => number} getParameterByName
 * @property {(path: string, options?: {volume?: number, pitch?: number, parameters?: Record<string, number>}) => OxySoundInstance} play
 *   fire and forget: create, start and release in one call
 * @property {boolean} available false when the host has no sound at all (calls still work, silently)
 */
/**
 * One kind of event, listened to by property (`oxy.keyboard.keydown.add(fn)`) rather than by name, so editors complete
 * it and type its value. Listeners run at events.pump(), in the order added; one that throws is reported, not rethrown.
 * @template T
 * @typedef {object} OxySignal
 * @property {(listener: (value: T) => void) => () => void} add returns a function that removes it again
 * @property {(listener: (value: T) => void) => () => void} once removed before its first call
 * @property {(listener: (value: T) => void) => boolean} remove whether it was there
 * @property {() => void} clear removes every listener
 * @property {number} size listeners now
 */
/**
 * One key going down (OS auto-repeats included, `repeat` true). `code` names the physical key as DOM's
 * KeyboardEvent.code does ('KeyA', 'Enter', 'ArrowLeft', 'Backspace'), whatever the layout.
 * @typedef {object} OxyKeyEvent
 * @property {string} code
 * @property {boolean} shift
 * @property {boolean} ctrl
 * @property {boolean} alt
 * @property {boolean} meta
 * @property {boolean} repeat
 */
/**
 * Typed text after the keyboard layout (and, natively, the IME): one character natively, a whole paste in the
 * browser. Enter, Tab and Backspace are not text: they arrive as keydown only.
 * @typedef {object} OxyTextEvent
 * @property {string} text
 */
/**
 * The keyboard, both hosts (native: SDL keydown/text input; the browser: window keydown and paste), one stream that
 * oxy.key() polls too. Events are delivered at events.pump(), like pointer events, never from inside a DOM handler.
 * In the browser, while any listener is on, the keys a scene would use (Tab, Backspace, Space, the arrows,
 * Ctrl/Cmd+letter but C/V/X/R/W/T/L/Q) do not reach the page, and oxy.shortcuts' digit keys stand down; without one,
 * only Space is kept from scrolling the page. A scene's destroy() clears its signals.
 * @typedef {object} OxyKeyboard
 * @property {OxySignal<OxyKeyEvent>} keydown a key went down (auto-repeats too, `repeat` true)
 * @property {OxySignal<OxyTextEvent>} text text was typed or (in the browser) pasted
 */
/**
 * The pointer over the whole stage, both hosts: every down/move/up wherever it lands (`node` is the topmost interactive
 * node under it, or null), in world units, and `leave` when it leaves the window or canvas. Node listeners
 * (node.on('click')) are for hits; this is for the rest (a camera that follows the mouse, a drag across empty space).
 * Delivered at events.pump(). A scene's destroy() clears its signals.
 * @typedef {object} OxyMouse
 * @property {OxySignal<OxyPointerEvent>} down a pointer went down anywhere on the stage
 * @property {OxySignal<OxyPointerEvent>} move the pointer moved anywhere on the stage
 * @property {OxySignal<OxyPointerEvent>} up a pointer went up anywhere on the stage
 * @property {OxySignal<void>} leave the pointer left the window (native) or the canvas (browser)
 * @property {number} x the last pointer position, world units
 * @property {number} y
 * @property {boolean} over the pointer is over the stage: since its first event, until it leaves
 */
/**
 * One button's state, the W3C Standard Gamepad's shape: `value` is analog (triggers; 0/1 for a digital button),
 * `pressed` both hosts' own threshold on it.
 * @typedef {object} OxyGamepadButton
 * @property {boolean} pressed
 * @property {number} value
 */
/**
 * One gamepad slot's state, read fresh at every oxy.events.pump(). The index space is the W3C Standard Gamepad's
 * (both hosts: SDL_GameController already remaps to it natively, and the browser is skipped unless its own
 * `mapping` is 'standard') -- `buttons` has 21 entries (oxy.gamepad.Button's indices: A B X Y LB RB LT RT Back
 * Start LeftStick RightStick DpadUp DpadDown DpadLeft DpadRight Guide LeftPaddle1 RightPaddle1 LeftPaddle2 RightPaddle2;
 * LT/RT are analog, not digital; the paddles are 0 on pads and hosts without them), `axes` 4
 * (leftX, leftY, rightX, rightY, each -1..1).
 * @typedef {object} OxyGamepadState
 * @property {boolean} connected
 * @property {string} id a human-readable name; '' while disconnected
 * @property {OxyGamepadButton[]} buttons
 * @property {number[]} axes
 */
/**
 * A gamepad slot's button went down/up since the last poll. `button` is one of oxy.gamepad.Button's indices.
 * @typedef {object} OxyGamepadButtonEvent
 * @property {number} index the gamepad slot, 0..3
 * @property {number} button
 */
/**
 * Up to 4 gamepads, polled once per oxy.events.pump() on both hosts (native: SDL_GameController; browser:
 * navigator.getGamepads(), a pad whose `mapping` isn't 'standard' reads disconnected rather than risk a wrong
 * button layout). No gamepad on either host is not an error: every slot just reads disconnected. A scene's
 * destroy() clears connected/disconnected/buttondown/buttonup's listeners.
 * @typedef {object} OxyGamepads
 * @property {(index: number) => OxyGamepadState} get a snapshot of one slot now; disconnected if idle or out of range
 * @property {OxySignal<number>} connected a slot connected, its index
 * @property {OxySignal<number>} disconnected a slot disconnected, its index
 * @property {OxySignal<OxyGamepadButtonEvent>} buttondown
 * @property {OxySignal<OxyGamepadButtonEvent>} buttonup
 * @property {(index: number, strong: number, weak: number, ms: number) => boolean} rumble strong/weak motor
 *   magnitudes 0..1 (SDL's low-/high-frequency motors; the browser's dual-rumble effect); false if the slot is
 *   idle or the host/pad has no haptics
 * @property {Record<string, number>} Button name -> OxyGamepadState.buttons index ('A', 'LT', 'DpadUp', ...)
 */
/**
 * GPU-ready variants of a PNG (tools/ktx2-variants.py): KTX2 files (gzipped or not) of ASTC 4x4 / BC7 / ETC2 RGBA8 blocks, same
 * size and frames as the PNG. The browser takes the first its context supports (astc: phones and Apple GPUs; bc7: desktop
 * GPUs; then etc2) and uploads it as it is (a quarter of the PNG's GPU memory, no CPU decode); native, a context with none
 * of them, or a variant that fails takes the PNG. The prod build (tools/build_prod.mjs) fills `astc` and `bc7` in for every
 * PNG it wrote twins for; scenes do not name them.
 * @typedef {object} OxyCompressedVariants
 * @property {string} [astc]
 * @property {string} [bc7]
 * @property {string} [etc2]
 */
/**
 * A scroll area's shape and behaviour. The viewport's rect is (0, 0, width, height) in its own space; the content scrolls
 * along `axis` from where it was placed (position 0) up to `contentSize - viewport size`.
 * @typedef {object} OxyScrollOptions
 * @property {number} width viewport width, its own units
 * @property {number} height viewport height
 * @property {number} contentSize the content's length along `axis` (until the engine measures layout itself)
 * @property {'x' | 'y'} [axis] default 'y'
 * @property {boolean} [bounce] rubber band past the ends and spring back (default true); false stops hard
 * @property {boolean} [wheel] the mouse wheel scrolls it while the pointer is over it (default true)
 * @property {boolean} [keys] arrows, PageUp/PageDown, Home/End scroll it: the area under the pointer, else the last one used (default true)
 * @property {boolean} [clip] mask the viewport to its rect (default true)
 */
/**
 * A scroll area (oxy.scrollArea). A press past 4 units of movement is a scroll, not a click: the engine cancels the click of
 * a button it started on. A press on an interactive node outside the viewport's subtree (a dialog over the list) does not
 * scroll it, nor does one while it or an ancestor is hidden. The fling and bounce run in C++ (the content's position tween).
 * @typedef {object} OxyScrollArea
 * @property {number} position how far it is scrolled: 0 at the start, `range` at the end (beyond either while bouncing)
 * @property {number} range how far it can scroll: contentSize - viewport size, at least 0
 * @property {(size: number) => OxyScrollArea} setContentSize a new content length; settles back inside if now past the end
 * @property {(position: number, time?: number, ease?: OxyEasing) => OxyScrollArea} scrollTo clamped to 0..range; animated over `time` ms (default 0: at once)
 * @property {() => void} destroy stops listening (a scene's destroy() does this for every area)
 */
/**
 * @typedef {object} OxyVectorOptions
 * @property {number} [width] view-box width in stage units; with only one dimension, preserves the source aspect ratio
 * @property {number} [height]
 * @property {number} [color] solid RGB fill (default white); node tint multiplies the fill
 * @property {number} [corner] a shape baked with a `slice` (vector_bake.mjs) as a nine-slice: its corners this many stage units, edges and middle stretched
 * @property {{type: 'linear' | 'radial', color0: number, color1: number, alpha0?: number, alpha1?: number, from?: [number, number], to?: [number, number]}} [gradient] two-stop fill; points in normalized view-box coordinates, y down; radial from=center, to=radius endpoint; alpha0/alpha1 (0..1, default 1) each end's opacity, for a fade to clear
 * @property {OxyVectorOutline} [outline] an outline behind the fill
 * @property {OxyVectorShadow} [shadow] a shadow behind the fill (and the outline)
 */
/**
 * @typedef {object} OxyAssetSpec
 * @property {Record<string, string | {url: string, filter?: OxyTextureFilter} & OxyCompressedVariants>} [images]
 * @property {Record<string, {image: string, json: string, filter?: OxyTextureFilter} & OxyCompressedVariants>} [atlases]
 * @property {Record<string, {json: string, frame: string} | {slug: string}>} [fonts] BMFont JSON plus an already loaded whole-page image/frame key, or a tools/slug_bake.mjs file (vector text)
 * @property {Record<string, {json: string, slug: string}>} [vectors] named shape manifest and curve atlas from tools/vector_bake.mjs
 * @property {Record<string, {json: string, atlasJson: string, prefix?: string}>} [spine] `atlasJson` is the key of an atlas loaded in this call or earlier; `prefix` its frames' folder ('knight/')
 */
/**
 * Native straight or curved reel presentation. Bindings are prepared at initialization;
 * C++ owns motion and filler; the game supplies every result and cascade refill.
 * @typedef {object} OxyNativeSlotOptions
 * @property {OxyNode[]} nodes one sprite per slot (spawn plus visible rows)
 * @property {OxyNode[]} [rigs] optional prepared rig per slot
 * @property {boolean} [motionOnly] move container carriers; child art keeps game effect transforms
 * @property {OxyNode[]} [art] child sprites for motionOnly carriers
 * @property {number} [speed] presentation speed, 0..100 (positive)
 * @property {number} [rigSymbol] symbol id represented by those rigs
 * @property {number} rows visible rows, 1..71
 * @property {number} [fillSymbols] scrolling fillers before the result
 * @property {number} [stepTime] seconds, positive
 * @property {number} seed explicit uint32 filler seed
 * @property {string} [path] absolute SVG M/C path
 * @property {number[]} [stops] path boundaries (rows + 2)
 * @property {boolean} [bonus] persistent bonus reel; replaces only its first symbol per spin
 * @property {number} [x] horizontal position in the nodes' parent
 * @property {number} [y] spawn-slot position in the nodes' parent
 * @property {number} [pitch] vertical distance per slot
 * @property {Record<number, {frame: string, blur?: string, weight: number, run?: number, rigs?: OxyNode[], rigScale?: number}>} symbols ids 1..31; zero is empty
 */
/**
 * @typedef {object} OxyNativeSlot
 * @property {number[]} symbolIds cached ids refreshed on symbol changes
 * @property {boolean} useProgress free-run phase (blurred art)
 * @property {boolean} isSpinning waiting for supplied result
 * @property {number} speed presentation speed
 * @property {(values: number[]) => void} reset visible rows, top first
 * @property {() => void} start
 * @property {(values: number[]) => Promise<void>} stop supplied result, top first
 * @property {(values: number[]) => Promise<void>} respin supplied refill, top first
 * @property {(rows: number[]) => void} clear visible zero-based rows; idle only
 * @property {{symbolId: number, view: {x: number, y: number, alpha: number, visible: boolean}}[]} animatedSymbols snapshot for round-boundary inspection, not a per-frame transport
 */
/**
 * The engine: the global `oxy`.
 * The drawing area, the same on both hosts (the canvas in the browser, the window natively), in device pixels.
 * Read its size for the aspect the stage is fitted into; `resize` fires at events.pump() after it changed.
 * @typedef {object} OxyView
 * @property {number} width
 * @property {number} height
 * @property {OxySignal<{width: number, height: number}>} resize
 */
/**
 * The page around the game, in the browser only: oxy.page is null natively, so `oxy.page?.emit(...)` is the whole
 * guard. For a page's own controls (a spin button) and its perf readout, never for game logic.
 * @typedef {object} OxyPage
 * @property {(selector: string) => {x: number, y: number, width: number, height: number} | null} rect element box relative to the engine canvas in backing-buffer pixels; null if missing or zero-sized
 * @property {(type: string, detail?: any) => void} emit dispatches a CustomEvent named `type` on window
 * @property {(note: string) => void} note a line for the page's perf readout (window.oxyPerfNote)
 */
/**
 * A pseudo-terminal running a program, natively only: oxy.pty is null in the browser. One per process; the program
 * starts as a login shell (`program -l`) with TERM=xterm-256color. Poll read() and status() from update().
 * @typedef {object} OxyPty
 * @property {(program: string, options?: {cwd?: string, cols?: number, rows?: number}) => boolean} open starts it (cwd '' = the host's; 80x24 by default); false if one is open or it cannot start (always on Windows, for now)
 * @property {() => string} read everything it wrote since the last call ('' if nothing), whole UTF-8 characters only
 * @property {(text: string) => boolean} write queues its input; false once it exited or before open()
 * @property {(cols: number, rows: number) => boolean} resize sets its size (the program gets SIGWINCH); false before open()
 * @property {() => number} status -1 while it runs, then its exit code (128 + signal when killed)
 * @property {() => void} close hangs up on it (SIGHUP) and closes the PTY
 */
/**
 * @typedef {object} Oxy
 * @property {() => OxyBuilder} scene
 * @property {OxyTweens} tween
 * @property {OxyEvents} events
 * @property {OxyKeyboard} keyboard
 * @property {OxyMouse} mouse
 * @property {OxyGamepads} gamepad
 * @property {OxySound} sound
 * @property {(name: string) => OxyNode} node the mounted scene's node by name
 * @property {() => OxyScene | null} mounted the mounted scene, null before mount() and after destroy(): for tools that walk its tree (tweak.js)
 * @property {(type: 'pointerdown' | 'pointermove' | 'pointerup' | 1 | 2 | 3, x: number, y: number, pointerId?: number) => boolean} pointer injects a pointer event in canvas device pixels; whether it hit
 * @property {(code: string) => boolean} key edge-triggered: true at most once per keydown of `code` ('Space', 'KeyP', as
 *   OxyKeyEvent.code), consumed on read; both hosts. For polling from update(); oxy.keyboard is the event form.
 * @property {() => number} wheel the mouse wheel scrolled since the last call, consumed on read, as DOM's deltaY
 *   (positive towards the user, about 100 a notch); both hosts. The page stops scrolling with the wheel over the canvas.
 *   A scroll area under the pointer takes the wheel first.
 * @property {(viewport: OxyNode, content: OxyNode, options: OxyScrollOptions) => OxyScrollArea} scrollArea a clipped,
 *   scrollable list: `content` (a node inside `viewport`) follows a drag, the wheel and the keys, flings and bounces
 * @property {(canvas?: HTMLCanvasElement | null) => Oxy} input wires a canvas' DOM pointer events to pointer(); startOxyScene
 *   already wires its canvas, so a scene need not call it
 * @property {{load: (spec: OxyAssetSpec) => Promise<Record<string, 'png' | keyof OxyCompressedVariants>>, bitmapFont: (name: string, frame: string, data: OxyBitmapFontData) => void, text: (path: string) => Promise<string>, json: (path: string) => Promise<any>}} assets
 *   text/json read a file by the same path assets.load takes (relative to the page; natively, to the asset root)
 * @property {OxyView} view the drawing area and its resizes, both hosts
 * @property {OxyPage | null} page the page around the game, null natively
 * @property {OxyPty | null} pty a pseudo-terminal running a program, null in the browser
 * @property {() => string} clipboard the system clipboard's text natively; '' in the browser (its paste arrives as oxy.keyboard text)
 * @property {{list: () => OxyFilterDef[]}} filters
 * @property {(ms: number) => Promise<void>} time waits `ms` of simulated time
 * @property {(width: number, height: number) => Oxy} setSafeZone a new safe zone (world units) while running, as a
 *   game switching between its screens (`screens.desktop` / `.mobile`) does without a reload; world (0, 0) stays its
 *   top-left, so the scene lays itself out again. The page's `?safezone` outline follows.
 * @property {() => Promise<Oxy>} init resolves once the runtime is up
 * @property {boolean} paused
 * @property {() => Oxy} pause
 * @property {() => Oxy} resume
 * @property {(dtMs?: number) => Oxy} advance one frame of `dtMs`; needs pause() first
 * @property {(options: OxyNativeSlotOptions) => OxyNativeSlot} nativeSlot experimental rectangular native reel runtime
 * @property {number} timeScale
 * @property {number} simTime simulated ms since load
 * @property {() => {width: number, height: number, data: Uint8Array}} readPixels RGBA, top-down; same task as advance()
 * @property {(on?: boolean) => Oxy} shortcuts 1-9 speed, 0 pause
 */
/**
 * @typedef {object} OxyFit
 * @property {() => void} fit
 * @property {() => void} destroy
 */
/**
 * What startOxyScene runs, and how.
 * @typedef {object} OxySceneOptions
 * @property {string} [module] the scene module's URL, relative to the page: it exports build(params) and may export
 *   update(dtMs) and dispose(); without one the engine starts on an empty stage
 * @property {HTMLCanvasElement} [canvas] default: the page's first canvas, else a new one; its id is `canvas` (given if it has none)
 * @property {Record<string, string>} [screens] the safe zone ('WxH') per screen (`desktop`, `mobile`, ...): `params.screen`
 *   picks one; without it the window does (`mobile` when taller than wide, else `desktop`), written back into the URL
 * @property {string} [safe] the safe zone 'WxH', over `screens` (default 640x360)
 * @property {string} [slotSafe] fixed slot safe zone 'WxH', shared by desktop and mobile; `?safezone` centres it in the space the HUD leaves free
 * @property {string} [slotSafeMax] the slot safe zone's largest size on screen, 'WxH' device pixels (CSS pixels times the device pixel ratio, at most 2), as where the slot's art reaches 1:1: beyond it the game stops growing its slot (shrunk about the zone's centre); `?safezone` draws it so
 * @property {boolean} [fit] the canvas fills the window, its backing buffer kept matched (default true)
 * @property {number} [maxDpr] the largest device pixel ratio the backing buffer follows (default 2; above it the browser
 *   stretches the canvas, blurred): a game whose art should stay sharp on a 250% display raises it
 * @property {Record<string, string>} [params] what build(params) gets (default: the page's query)
 * @property {string} [engine] oxy2_app.js's URL (default: beside oxy2.js)
 * @property {boolean} [shortcuts] the speed and pause keys, oxy.shortcuts (default true)
 */

'use strict';

// The public JS façade. It owns ergonomic builders only; node state, rendering, assets, and
// validation remain in C++ behind generation-checked numeric IDs.
/**
 * @param {any} module Emscripten's Module in the browser; the native host's `{files: true, ccall}`
 * @returns {Oxy}
 */
function createOxySceneApi(module) {
  // Emscripten's glue no longer sets `module.calledRun` itself (since 4.x); init() reads it, so the runtime's
  // own callback sets it. The glue loads after this façade, so the callback is in place before it runs.
  if (!module.files) {
    const chained = module.onRuntimeInitialized;
    module.onRuntimeInitialized = function () { module.calledRun = true; chained?.call(this); };
  }
  const c = (n, r, t, a) => module.ccall(n, r, t, a);
  const n = {
    begin: () => c('oxy_scene_begin', 'number', [], []), commit: () => c('oxy_scene_commit', 'number', [], []),
    abort: () => c('oxy_scene_abort', null, [], []), destroy: () => c('oxy_scene_destroy', null, [], []),
    add: (t, p, name, key) => c(`oxy_scene_add_${t}`, 'number', t === 'container' ? ['number','string'] : ['number','string','string'], t === 'container' ? [p,name] : [p,name,key]),
    // `mix`: seconds the new animation blends in from the pose of the one it replaces (an engine built before it cuts).
    spineAnimation: (id,name,track,loop,delay,mix) => c('oxy_scene_spine_set_animation','number',['number','string','number','number','number','number'],[id,name,track,loop?1:0,delay,mix]),
    spineSkin: (id,name) => c('oxy_scene_spine_set_skin','number',['number','string'],[id,name]),
    spineBone: (id,name,f) => c('oxy_scene_spine_bone','number',['number','string','number'],[id,name,f]),
    set: (k, id, ...a) => c(`oxy_scene_set_${k}`, 'number', ['number', ...a.map(() => 'number')], [id, ...a]),
    transform: (id,mask,x,y,sx,sy,rotation,px,py,alpha,visible) => c('oxy_scene_set_transform','number',['number','number','number','number','number','number','number','number','number','number','number'],[id,mask,x,y,sx,sy,rotation,px,py,alpha,visible]),
    tw: (k,id,prop,...a) => c(`oxy_tween_${k}`,'number',['number','number',...a.map(() => 'number')],[id,prop,...a]),
    setString: (k,id,value) => c(`oxy_scene_set_${k}`,'number',['number','string'],[id,value]),
    rev: () => c('oxy_scene_revision', 'number', [], []), size: () => c('oxy_scene_size', 'number', [], []),
    idAt: i => c('oxy_scene_id_at', 'number', ['number'], [i]), childCount: id => c('oxy_scene_child_count', 'number', ['number'], [id]),
    childAt: (id, i) => c('oxy_scene_child_at', 'number', ['number','number'], [id,i]),
    addTentacle: (p,name,segments) => c('oxy_scene_add_tentacle','number',['number','string','number'],[p,name,segments]),
    addBatch: (p,name,key,capacity) => c('oxy_scene_add_batch','number',['number','string','string','number'],[p,name,key,capacity]),
    tentacleSet: (id,field,v) => c('oxy_scene_tentacle_set','number',['number','number','number'],[id,field,v]),
    tentacleShape: (id,slot,name) => c('oxy_scene_tentacle_set_shape','number',['number','number','string'],[id,slot,name]),
    tentacleNumber: (id,f) => c('oxy_scene_tentacle_number','number',['number','number'],[id,f]),
    addReel: (p,name,slots,cellH) => c('oxy_scene_add_reel','number',['number','string','number','number'],[p,name,slots,cellH]),
    reelSlotNode: (id,i) => c('oxy_reel_slot_node','number',['number','number'],[id,i]),
    reelNodeAt: (id,s) => c('oxy_reel_node_at','number',['number','number'],[id,s]),
    reelConfigure: (id,step,start,land,se,le) => c('oxy_reel_configure','number',['number','number','number','number','number','number'],[id,step,start,land,se,le]),
    reelStart: id => c('oxy_reel_start','number',['number'],[id]),
    reelStop: (id,steps) => c('oxy_reel_stop','number',['number','number'],[id,steps]),
    addSwipeTrail: (p,name,maxPoints) => c('oxy_scene_add_swipe_trail','number',['number','string','number'],[p,name,maxPoints]),
    trailSet: (id,field,v) => c('oxy_scene_trail_set','number',['number','number','number'],[id,field,v]),
    trailShape: (id,slot,name) => c('oxy_scene_trail_set_shape','number',['number','number','string'],[id,slot,name]),
    trailPush: (id,x,y) => c('oxy_scene_trail_push','number',['number','number','number'],[id,x,y]),
    trailClear: id => c('oxy_scene_trail_clear','number',['number'],[id]),
    trailNumber: (id,f) => c('oxy_scene_trail_number','number',['number','number'],[id,f]),
    addParticles: (p,name,json) => c('oxy_scene_add_particles','number',['number','string','string'],[p,name,json]),
    particlesPlay: (id,json) => c('oxy_particles_play','number',['number','string'],[id,json]),
    particlesMove: (id,token,x,y,scale) => c('oxy_particles_move','number',['number','number','number','number','number'],[id,token,x,y,scale]),
    particlesStop: (id,token) => c('oxy_particles_stop','number',['number','number'],[id,token]),
    particlesClear: id => c('oxy_particles_clear','number',['number'],[id]),
    particlesSpeed: (id,speed) => c('oxy_particles_speed','number',['number','number'],[id,speed]),
    particlesNumber: (id,token,field) => c('oxy_particles_number','number',['number','number','number'],[id,token,field]),
    particlesError: () => c('oxy_particles_error','string',[],[]),
    info: (id, f) => c('oxy_scene_info_number', 'number', ['number','number'], [id,f]), name: id => c('oxy_scene_name', 'string', ['number'], [id]), assetKey: id => c('oxy_scene_asset_key', 'string', ['number'], [id]), blending: id => c('oxy_scene_blending','string',['number'],[id]), spineString: (id,f) => c('oxy_scene_spine_string','string',['number','number'],[id,f]), spineNumber: (id,f) => c('oxy_scene_spine_number','number',['number','number'],[id,f]),
  };
  const ok = (v, message) => { if (!v) throw new Error(message); return v; };
  /** @type {OxyNodeType[]} */
  const types = ['container', 'sprite', 'spine', 'tentacle', 'swipeTrail', 'vector'];
  const particleJson = value => JSON.stringify(value, (_, v) => {
    if (typeof v === 'number' && !Number.isFinite(v)) throw new Error('particle values must be finite');
    return Array.isArray(v) && v.length && v.every(x => typeof x === 'number') ? Object.fromEntries(v.map((x, i) => [i, x])) : v;
  });
  const particleOptions = opts => {
    const maxInstances = opts.maxInstances ?? 32;
    if (!Number.isInteger(maxInstances) || maxInstances < 1 || maxInstances > 64) throw new Error('particle maxInstances must be an integer 1..64');
    if (!opts.effects || !opts.textures) throw new Error('particles need effects and textures');
    if (opts.tail) trailOptions(Object.fromEntries(Object.entries(opts.tail).filter(([k]) => k !== 'alpha' && k !== 'blending')), true);
    return particleJson({...opts, maxInstances, textures: {...opts.textures,
      shaded: Object.fromEntries(opts.textures.shaded.map(name => [name, true]))}});
  };
  /** @implements {OxyParticleHandle} */
  class ParticleHandle {
    constructor(id, token) { this.id = id; this.token = token; }
    get done() { const active = n.particlesNumber(this.id, this.token, 1); if (active < 0) throw new Error('stale particle node'); return !active; }
    get alive() { const count = n.particlesNumber(this.id, this.token, 0); if (count < 0) throw new Error('stale particle node'); return count; }
    move(x, y, scale = 1) { ok(n.particlesMove(this.id, this.token, x, y, scale), 'invalid particle origin or finished/stale emitter'); return this; }
    stop() { if (!this.done) ok(n.particlesStop(this.id, this.token), 'stale particle emitter'); return this; }
  }
  const playParticles = (id, opts) => {
    if (!Number.isInteger(opts.seed ?? 1) || (opts.seed ?? 1) < 0 || (opts.seed ?? 1) > 0xffffffff) throw new Error('particle seed must be an unsigned 32-bit integer');
    const path = opts.path ? {...opts.path, easing: opts.path.easing === 'smoothstep' ? -1 : easing(opts.path.easing ?? 'linear')} : undefined;
    const tail = opts.tail === undefined ? undefined : typeof opts.tail === 'boolean' ? {enabled: opts.tail} : {...opts.tail, enabled: true};
    if (tail?.enabled) trailOptions(Object.fromEntries(Object.entries(tail).filter(([k]) => !['enabled', 'alpha', 'blending'].includes(k))), false);
    const token = n.particlesPlay(id, particleJson({...opts, seed: String(opts.seed ?? 1), path, tail}));
    ok(token, `cannot play particle effect: ${n.particlesError()}`);
    return new ParticleHandle(id, token);
  };
  let activeScene = null;
  const publicId = id => `n:${id & 0xffff}:${id >>> 16}`;
  const nativeId = id => {
    if (typeof id === 'number') return id;
    const match = /^n:(\d+):(\d+)$/.exec(id);
    if (!match) throw new Error('invalid opaque oxy node id');
    const slot = Number(match[1]), generation = Number(match[2]);
    if (!Number.isInteger(slot) || slot < 1 || slot > 0xffff || !Number.isInteger(generation) || generation < 1 || generation > 0xffff) throw new Error('invalid opaque oxy node id');
    return (generation * 0x10000) + slot;
  };

  // Named built-in filters (the registry is C++: src/app/scene_filters.cpp). JS never supplies GLSL: a filter is a
  // name plus a bag of the uniforms that entry declares. Everything is validated here before it reaches C++, so a
  // typo is a descriptive error at build time, not a silently unfiltered frame.
  let filterList = null;
  const filterDefs = () => filterList ??= Array.from({length: c('oxy_filters_count', 'number', [], [])}, (_, i) => ({
    name: c('oxy_filters_name', 'string', ['number'], [i]),
    uniforms: Array.from({length: c('oxy_filters_uniform_count', 'number', ['number'], [i])}, (_, u) => ({
      name: c('oxy_filters_uniform_name', 'string', ['number', 'number'], [i, u]),
      type: c('oxy_filters_uniform_type', 'string', ['number', 'number'], [i, u]),
    })),
  }));
  const filterDef = name => filterDefs().find(d => d.name === name) ?? (() => { throw new Error(`unknown oxy filter '${name}' (available: ${filterDefs().map(d => d.name).join(', ')})`); })();
  // A value for one uniform -> its two ABI components. float/color take a number; vec2/texel2 a number (both) or [x, y].
  const filterValue = (def, u, value) => {
    const bad = want => { throw new Error(`filter '${def.name}': '${u.name}' (${u.type}) needs ${want}, got ${JSON.stringify(value)}`); };
    const finite = v => Number.isFinite(v);
    if (u.type === 'float') return finite(value) ? [value, 0] : bad('a finite number');
    if (u.type === 'color') return Number.isInteger(value) && value >= 0 && value <= 0xffffff ? [value, 0] : bad('an integer 0xRRGGBB');
    if (u.type === 'mat4') return Array.isArray(value) && value.length === 16 && value.every(finite) ? value : bad('an array of 16 finite numbers');
    if (finite(value)) return [value, value];
    return Array.isArray(value) && value.length === 2 && value.every(finite) ? value : bad('a number or [x, y]');
  };
  /** @implements {OxyFilter} */
  class FilterRef {
    constructor(id, def) { this._id = id; this._def = def; }
    get name() { return this._def.name; }
    // Per-frame updates are two scalar ABI calls: the uniform's index is resolved by name once, in C++.
    set(name, value) {
      const index = c('oxy_filter_uniform_index', 'number', ['number', 'string'], [this._id, name]);
      const u = this._def.uniforms[index];
      if (!u) throw new Error(`filter '${this._def.name}' has no uniform '${name}' (has: ${this._def.uniforms.map(x => x.name).join(', ')})`);
      const values = filterValue(this._def, u, value);
      if (u.type === 'mat4')
        ok(c('oxy_filter_set_matrix4', 'number', ['number', 'number', ...Array(16).fill('number')], [this._id, index, ...values]), `filter '${this._def.name}' is no longer attached (its scene was destroyed)`);
      else
        ok(c('oxy_filter_set', 'number', ['number', 'number', 'number', 'number'], [this._id, index, values[0], values[1]]), `filter '${this._def.name}' is no longer attached (its scene was destroyed)`);
      return this;
    }
  }
  const attachFilter = (nodeId, name, params = {}) => {
    const def = filterDef(name);
    for (const [key, value] of Object.entries(params)) { // validate everything before anything is attached
      const u = def.uniforms.find(x => x.name === key);
      if (!u) throw new Error(`filter '${name}' has no parameter '${key}' (has: ${def.uniforms.map(x => x.name).join(', ') || 'none'})`);
      filterValue(def, u, value);
    }
    const id = ok(c('oxy_scene_add_filter', 'number', ['number', 'string'], [nodeId, name]), `cannot attach filter '${name}': stale node, this node already has 4 filters, or 16 filters are attached`);
    const ref = new FilterRef(id, def);
    for (const [key, value] of Object.entries(params)) ref.set(key, value);
    return ref;
  };
  // A tentacle (or blade of grass/kelp): a fixed-length ribbon the ENGINE animates every frame (wave, smoothing lag, geometry);
  // JS only creates and configures it. `segments` is fixed at creation (1..64). Width/sway/curl/alpha profiles are named
  // presets, since a script cannot hand C++ a function: {shape: {width: 'frond', sway: 'kelp', curl: 'kelp', alpha: 'tip_fade'}}.
  // Needs the generated_linear atlas loaded first (it holds the ribbon's edge ramp). The swell (`surge`, `surgePeriod` ms,
  // `surgeOffset` rad) is added to `curl` inside the engine. Colour/alpha/blending use the ordinary node calls.
  const tentacleFields = {length:0, width:1, curl:2, amplitude:3, frequency:4, waves:5, phase:6, smoothing:7, surge:8, surgePeriod:9, surgeOffset:10};
  const tentacleSlots = {width:0, sway:1, curl:2, alpha:3};
  const tentacleSegments = 11;
  const tentacleOptions = (opts, creating) => {
    for (const [k, v] of Object.entries(opts)) {
      if (k === 'shape') { for (const s of Object.keys(v ?? {})) if (!(s in tentacleSlots)) throw new Error(`tentacle shape slot '${s}' is unknown (has: ${Object.keys(tentacleSlots).join(', ')})`); }
      else if (k === 'tint') { if (!Number.isInteger(v) || v < 0 || v > 0xffffff) throw new Error(`tentacle tint must be an integer 0xRRGGBB, got ${v}`); }
      else if (k === 'segments') { if (!creating) throw new Error('tentacle segments is fixed at creation'); if (!Number.isInteger(v) || v < 1 || v > 64) throw new Error(`tentacle segments must be an integer 1..64, got ${v}`); }
      else if (!(k in tentacleFields)) throw new Error(`unknown tentacle option '${k}' (has: segments, tint, shape, ${Object.keys(tentacleFields).join(', ')})`);
      else if (!Number.isFinite(v)) throw new Error(`tentacle ${k} must be a finite number, got ${v}`);
    }
  };
  /** @param {number} id @param {OxyTentacleOptions & {segments?: number}} opts */
  const configureTentacle = (id, {segments, tint, shape, ...scalars}) => {
    if (tint !== undefined) ok(n.set('tint', id, tint), 'stale or invalid oxy node');
    for (const [k, v] of Object.entries(scalars)) ok(n.tentacleSet(id, tentacleFields[k], v), `tentacle ${k}: rejected value ${v} (or stale node)`);
    for (const [slot, name] of Object.entries(shape ?? {})) ok(n.tentacleShape(id, tentacleSlots[slot], name), `unknown tentacle ${slot} shape '${name}' (or stale node)`);
  };
  // A swipe trail: the ribbon that follows a moving point (wengine's coin-flight tail). Unlike a tentacle, the ENGINE does not
  // move it -- the script calls node.pushPoint(x, y) each frame with a position in the trail's PARENT space, and the engine ages
  // those points out over `lifetime` ms and rebuilds the strip. Leave the node itself at the origin; the geometry is absolute.
  // `maxPoints` is fixed at creation (2..256). Width/alpha profiles are named presets: {shape: {width: 'taper_to_tail', alpha: 'taper_to_tail'}}.
  // Needs the generated_linear atlas loaded first -- it shares the tentacle's edge ramp. Colour/alpha/blending use the ordinary node calls.
  const trailFields = {minDist:0, simplifyTolerance:1, smoothIters:2, width:3, lifetime:4, headCap:7};
  const trailSlots = {width:0, alpha:1};
  const trailMaxPoints = 5, trailPointCount = 6;
  const trailOptions = (opts, creating) => {
    for (const [k, v] of Object.entries(opts)) {
      if (k === 'shape') { for (const s of Object.keys(v ?? {})) if (!(s in trailSlots)) throw new Error(`trail shape slot '${s}' is unknown (has: ${Object.keys(trailSlots).join(', ')})`); }
      else if (k === 'tint') { if (!Number.isInteger(v) || v < 0 || v > 0xffffff) throw new Error(`trail tint must be an integer 0xRRGGBB, got ${v}`); }
      else if (k === 'maxPoints') { if (!creating) throw new Error('trail maxPoints is fixed at creation'); if (!Number.isInteger(v) || v < 2 || v > 256) throw new Error(`trail maxPoints must be an integer 2..256, got ${v}`); }
      else if (!(k in trailFields)) throw new Error(`unknown trail option '${k}' (has: maxPoints, tint, shape, ${Object.keys(trailFields).join(', ')})`);
      else if (!Number.isFinite(v)) throw new Error(`trail ${k} must be a finite number, got ${v}`);
    }
  };
  /** @param {number} id @param {OxyTrailOptions & {maxPoints?: number}} opts */
  const configureTrail = (id, {maxPoints, tint, shape, ...scalars}) => {
    if (tint !== undefined) ok(n.set('tint', id, tint), 'stale or invalid oxy node');
    for (const [k, v] of Object.entries(scalars)) ok(n.trailSet(id, trailFields[k], v), `trail ${k}: rejected value ${v} (or stale node)`);
    for (const [slot, name] of Object.entries(shape ?? {})) ok(n.trailShape(id, trailSlots[slot], name), `unknown trail ${slot} shape '${name}' (or stale node)`);
  };
  // Masks: one per node, clipping the node and its whole subtree, applied outside its filters (core's order: the mask clips the
  // filtered result). rect {x, y, w, h} and circle {x, y, r} are in the node's own local space; {sprite: 'name'} uses another sprite
  // node's alpha (usually hidden with setRenderable(false)). C++ owns the stored copy and validates it again.
  const maskShapes = {rect: [1, ['x', 'y', 'w', 'h']], circle: [2, ['x', 'y', 'r']]};
  const maskOf = id => {
    const kind = n.info(id, 23), v = [24, 25, 26, 27].map(f => n.info(id, f));
    if (kind === 1) return {rect: {x: v[0], y: v[1], w: v[2], h: v[3]}};
    if (kind === 2) return {circle: {x: v[0], y: v[1], r: v[2]}};
    // null once the mask node no longer exists (the mask is then off: the node draws unmasked)
    if (kind === 3) return {sprite: n.name(n.info(id, 29) * 0x10000 + n.info(id, 28)) || null};
    return null;
  };
  // Mesh geometry (task 115): fixed-size arrays uploaded vertex by vertex over the scalar ABI. C++ caps both
  // counts (64) and maps the uvs through the node's atlas frame, so JS never does frame maths.
  const setGeometry = (id, spec) => {
    const {vertices, uvs, indices} = spec ?? {};
    const num = a => Array.isArray(a) && a.length && a.every(Number.isFinite);
    if (!num(vertices) || vertices.length % 2 || !num(uvs) || uvs.length !== vertices.length)
      throw new Error('mesh geometry needs {vertices: [x,y,...], uvs: [u,v,...]} of the same even length');
    if (!Array.isArray(indices) || !indices.length || indices.length % 3 || !indices.every(Number.isInteger))
      throw new Error('mesh geometry needs {indices: [a,b,c,...]} in whole triangles');
    ok(c('oxy_scene_mesh_geometry','number',['number','number','number'],[id, vertices.length/2, indices.length/3]),
      'mesh geometry: not a sprite node, or over the 64 vertex/triangle cap');
    for (let i = 0; i < vertices.length/2; i++)
      ok(c('oxy_scene_mesh_vertex','number',['number','number','number','number','number','number'],[id,i,vertices[i*2],vertices[i*2+1],uvs[i*2],uvs[i*2+1]]),'mesh vertex rejected');
    for (let t = 0; t < indices.length/3; t++)
      ok(c('oxy_scene_mesh_triangle','number',['number','number','number','number','number'],[id,t,indices[t*3],indices[t*3+1],indices[t*3+2]]),`mesh triangle ${t} indexes a vertex that does not exist`);
  };
  // Bulk sprites (task 116): one node holding a fixed-capacity native array of sprites that share
  // its frame, drawn in one pass. `setSprites(Float32Array, count)` is the ENTIRE per-frame update --
  // 6 floats per sprite, {x, y, rotation, scale, alpha, tint} -- because 2 ccalls per sprite per
  // frame costs more than drawing them. Batch members are not nodes: no names, no inspection, no
  // tweens, no hit testing; the batch node itself takes tint/alpha/blending/transform as usual.
  // Two transports, same semantics and the same single call (see oxy_abi.def): the browser copies
  // into the batch's own address in the wasm heap, the native host reads the array's ArrayBuffer.
  const kBatchStride = 6;
  const batchPtr = new Map(); // node id -> its heap address (browser only); cleared with the scene
  const setSprites = (id, data, count) => {
    if (!(data instanceof Float32Array)) throw new Error('setSprites needs a Float32Array of {x, y, rotation, scale, alpha, tint} per sprite');
    if (!Number.isInteger(count) || count < 0 || count * kBatchStride > data.length)
      throw new Error(`setSprites: count ${count} needs ${count * kBatchStride} floats, the array has ${data.length}`);
    let arg = data;
    if (!module.files) {
      let ptr = batchPtr.get(id);
      if (ptr === undefined) batchPtr.set(id, ptr = ok(c('oxy_scene_batch_data', 'number', ['number'], [id]), 'not a sprite batch node'));
      // Read HEAPF32 here, not once: wasm memory growth replaces the view (same rule as staging).
      module.HEAPF32.set(count * kBatchStride === data.length ? data : data.subarray(0, count * kBatchStride), ptr >> 2);
      arg = ptr;
    }
    ok(c('oxy_scene_batch_set', 'number', ['number', 'number', 'number'], [id, arg, count]),
      'setSprites: stale node, not a sprite batch, or count past the capacity it was created with');
  };
  // Events (task 117). C++ never calls into JS from inside a frame: it appends fixed records to a
  // ring buffer and both hosts drain them before script update and after the native step,
  // before rendering. Listeners live here, keyed by the generation-checked
  // node id, so a stale id simply matches nothing. A listener that throws is reported, never
  // rethrown into the frame driver.
  const kEventNames = [null, 'pointerdown', 'pointermove', 'pointerup', 'click', null, 'reelwrapped', 'reelstopped', 'slotchanged'];
  // Reel events are node-keyed like the pointer ones, so they ride the same listener table --
  // `reelwrapped` hands back the carrier container to refill, `reelstopped` ends the spin.
  const nodeEvents = new Set(kEventNames.filter(Boolean));
  const listeners = new Map();   // node id -> Map(type -> Set(fn))
  const signals = new Map();     // signal name -> Set(fn) (tween.signal)
  // ponytail: the token map never shrinks -- a tween.call() per frame would grow it without bound.
  // Evict on tween-slot release if a game ever does that; a scene's fixed set of callbacks does not.
  const callbacks = new Map();   // tween call token -> fn
  let nextToken = 1;
  const timeWaits = [];           // simulated deadlines, advanced by events.pump() on both hosts
  const safely = (fn, what, ...args) => { try { fn(...args); } catch (e) { console.error(`oxy: ${what} listener failed:`, e); } };
  const listen = (id, type, fn, on) => {
    if (!nodeEvents.has(type)) throw new Error(`unknown oxy event '${type}' (has: ${[...nodeEvents].join(', ')})`);
    if (typeof fn !== 'function' && !(fn === undefined && !on)) throw new Error('an oxy event listener must be a function');
    const byType = listeners.get(id) ?? (on ? listeners.set(id, new Map()).get(id) : null);
    if (!byType) return;
    if (!on) { if (fn === undefined) byType.delete(type); else byType.get(type)?.delete(fn); return; }
    (byType.get(type) ?? byType.set(type, new Set()).get(type)).add(fn);
  };
  // Keyboard: native KeyDown (9) / Text (10) records name the key by its USB HID usage id (src/app/event_queue.h);
  // the browser's DOM events are queued in `pendingKeys` and handed out at the same pump.
  const kHidCodes = Object.assign({}, ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((l, i) => ({[4 + i]: 'Key' + l})),
    ...[...'1234567890'].map((d, i) => ({[30 + i]: 'Digit' + d, [89 + i]: 'Numpad' + d})),
    ...Array.from({length: 12}, (_, i) => ({[58 + i]: 'F' + (i + 1)})), {
      40: 'Enter', 41: 'Escape', 42: 'Backspace', 43: 'Tab', 44: 'Space', 45: 'Minus', 46: 'Equal', 47: 'BracketLeft',
      48: 'BracketRight', 49: 'Backslash', 51: 'Semicolon', 52: 'Quote', 53: 'Backquote', 54: 'Comma', 55: 'Period',
      56: 'Slash', 57: 'CapsLock', 70: 'PrintScreen', 71: 'ScrollLock', 72: 'Pause', 73: 'Insert', 74: 'Home',
      75: 'PageUp', 76: 'Delete', 77: 'End', 78: 'PageDown', 79: 'ArrowRight', 80: 'ArrowLeft', 81: 'ArrowDown',
      82: 'ArrowUp', 83: 'NumLock', 84: 'NumpadDivide', 85: 'NumpadMultiply', 86: 'NumpadSubtract', 87: 'NumpadAdd',
      88: 'NumpadEnter', 99: 'NumpadDecimal', 100: 'IntlBackslash', 101: 'ContextMenu', 224: 'ControlLeft',
      225: 'ShiftLeft', 226: 'AltLeft', 227: 'MetaLeft', 228: 'ControlRight', 229: 'ShiftRight', 230: 'AltRight', 231: 'MetaRight',
    });
  // An OxySignal and its emitter, kept apart so scenes can listen but not emit.
  /** @template T @param {string} what @returns {{signal: OxySignal<T>, emit: (value: T) => void}} */
  const makeSignal = what => {
    const fns = new Map(); // listener -> once
    const add = (fn, once) => {
      if (typeof fn !== 'function') throw new Error(`a ${what} listener must be a function`);
      fns.set(fn, once);
      return () => { fns.delete(fn); };
    };
    return {
      signal: {add: fn => add(fn, false), once: fn => add(fn, true), remove: fn => fns.delete(fn), clear: () => fns.clear(), get size() { return fns.size; }},
      emit(value) { for (const [fn, once] of [...fns]) { if (once) fns.delete(fn); safely(fn, what, value); } },
    };
  };
  const keySignals = {keydown: makeSignal('oxy.keyboard.keydown'), text: makeSignal('oxy.keyboard.text')};
  // oxy.view: the canvas size polled at each pump (both hosts resize it: the page's fit, the native window).
  const viewSignals = {resize: makeSignal('oxy.view.resize')};
  let viewWidth = -1, viewHeight = -1;
  const viewPoll = () => {
    const w = c('oxy_canvas_width', 'number', [], []), h = c('oxy_canvas_height', 'number', [], []);
    if (w === viewWidth && h === viewHeight) return;
    const first = viewWidth < 0;
    viewWidth = w; viewHeight = h;
    if (!first) viewSignals.resize.emit({width: w, height: h});
  };
  const pendingKeys = [];         // browser only: [type, event] in arrival order
  const pressedKeys = new Set();  // codes pressed (not auto-repeated) and not yet read by oxy.key()
  const keyboardOn = () => keySignals.keydown.signal.size + keySignals.text.signal.size > 0;
  const emitKey = (type, event) => keySignals[type].emit(event);
  const keyDown = event => { if (!event.repeat) pressedKeys.add(event.code); emitKey('keydown', event); };
  // The stage-wide pointer (oxy.mouse): every pointer record, hit or not, plus `leave` (native record 11, the browser's
  // canvas pointerleave queued in `pendingLeave` and handed out after the C++ queue, a move after it cancelling it).
  const mouseSignals = {down: makeSignal('oxy.mouse.down'), move: makeSignal('oxy.mouse.move'), up: makeSignal('oxy.mouse.up'), leave: makeSignal('oxy.mouse.leave')};
  const mouseState = {x: 0, y: 0, over: false};
  // The wheel, both hosts, as DOM's deltaY: the browser's is listened to from the first wheel() or scroll area on (a scene
  // that never asks keeps the page's own scrolling), the native host's is polled from C++. Taking it consumes it.
  let wheelDelta = 0, wheelListening = false;
  const listenWheel = () => {
    const canvas = typeof document !== 'undefined' ? document.querySelector('canvas') : null;
    if (!canvas || wheelListening) return;
    wheelListening = true;
    // deltaMode 1 is lines, 2 pages: as pixels, roughly, so a notch reads about the same everywhere.
    canvas.addEventListener('wheel', e => { e.preventDefault(); wheelDelta += e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 800 : 1); }, {passive: false});
  };
  const takeWheel = () => { const d = wheelDelta + c('oxy_wheel_delta', 'number', [], []); wheelDelta = 0; return d; };
  let pendingLeave = false;
  const leave = () => { mouseState.over = false; mouseSignals.leave.emit(undefined); };
  const dispatch = (type, id, x, y, token) => {
    if (type === 5) { const fn = callbacks.get(token); if (fn) safely(fn, 'tween call'); return; }
    if (type === 11) { leave(); return; }
    if (type >= 1 && type <= 3) {
      mouseState.x = x; mouseState.y = y; mouseState.over = true;
      mouseSignals[type === 1 ? 'down' : type === 2 ? 'move' : 'up'].emit({type: kEventNames[type], node: id ? publicId(id) : null, x, y, pointerId: token});
    }
    if (type === 9) {
      keyDown({code: kHidCodes[token] ?? 'Unidentified', shift: !!(x & 1), ctrl: !!(x & 2), alt: !!(x & 4), meta: !!(x & 8), repeat: y === 1});
      return;
    }
    if (type === 10) { emitKey('text', {text: String.fromCodePoint(token)}); return; }
    const name = kEventNames[type];
    const set = name && listeners.get(id)?.get(name);
    if (!set) return;
    const event = type >= 6
      ? {type: name, node: publicId(id), index: type === 6 ? x : -1, slot: type === 6 && activeScene ? new NodeRef(activeScene, token) : null}
      : {type: name, node: id ? publicId(id) : null, x, y, pointerId: token};
    for (const fn of [...set]) safely(fn, name, event);
  };
  /** @type {OxyEvents} */
  const events = {
    // Drains the queue before script update and after the native step, before rendering;
    // a script may also call it itself (an extra pump just finds the queue empty).
    pump() {
      for (const [type, event] of pendingKeys.splice(0)) type === 'keydown' ? keyDown(event) : emitKey(type, event);
      soundPump();
      gamepadPoll();
      viewPoll();
      for (let type = c('oxy_event_next', 'number', [], []); type; type = c('oxy_event_next', 'number', [], []))
        dispatch(type, c('oxy_event_node', 'number', [], []), c('oxy_event_x', 'number', [], []),
                 c('oxy_event_y', 'number', [], []), c('oxy_event_token', 'number', [], []));
      if (pendingLeave) { pendingLeave = false; c('oxy_scroll_leave', null, [], []); leave(); }
      if (scrollAreas.size) scrollWheel();
      if (timeWaits.length) {
        const now = c('oxy_sim_time_ms', 'number', [], []);
        for (let i = timeWaits.length - 1; i >= 0; i--)
          if (now >= timeWaits[i].at) timeWaits.splice(i, 1)[0].resolve();
      }
      return this;
    },
    // Records lost to ring-buffer overflow since the scene started (see src/app/event_queue.h).
    get dropped() { return c('oxy_events_dropped', 'number', [], []); },
    // Named tween signals (tween.signal('landed')), the one non-pointer listener kind.
    on(name, fn) { (signals.get(name) ?? signals.set(name, new Set()).get(name)).add(fn); return this; },
    off(name, fn) { if (fn === undefined) signals.delete(name); else signals.get(name)?.delete(fn); return this; },
    emit(name) { for (const fn of [...(signals.get(name) ?? [])]) safely(fn, `signal '${name}'`, name); },
  };
  const clearEvents = () => { listeners.clear(); signals.clear(); callbacks.clear(); scrollAreas.clear(); scrollKeysOn = false;
    for (const {signal} of [...Object.values(keySignals), ...Object.values(mouseSignals), ...Object.values(gamepadSignals), ...Object.values(viewSignals)]) signal.clear();
    events.pump(); pressedKeys.clear();
    gamepadWasConnected.fill(false); for (const was of gamepadWasPressed) was.fill(false); };
  /** @type {OxyMouse} */
  const mouse = {
    down: mouseSignals.down.signal, move: mouseSignals.move.signal, up: mouseSignals.up.signal, leave: mouseSignals.leave.signal,
    get x() { return mouseState.x; },
    get y() { return mouseState.y; },
    get over() { return mouseState.over; },
  };
  // The browser's half of the keyboard: window listeners, added by createOxySceneApi where there is a DOM.
  const editableTarget = e => { const t = e.target; return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); };
  const kPageKeys = new Set(['KeyC', 'KeyV', 'KeyX', 'KeyR', 'KeyW', 'KeyT', 'KeyL', 'KeyQ', 'Tab']); // Ctrl/Cmd+ these stay the browser's
  const onDomKey = e => {
    soundUnlock();
    if (e.isComposing || editableTarget(e)) return;
    const shortcut = (e.ctrlKey && !e.altKey) || e.metaKey; // Ctrl+Alt is AltGr: typing, not a shortcut
    // With keyboard listeners the scene owns the keys; without, only Space's page scroll is stopped (a button keeps its Space).
    if (keyboardOn() ? !(shortcut ? kPageKeys.has(e.code) : /^F\d+$/.test(e.code)) : e.code === 'Space' && e.target?.tagName !== 'BUTTON')
      e.preventDefault();
    pendingKeys.push(['keydown', {code: e.code || 'Unidentified', shift: e.shiftKey, ctrl: e.ctrlKey, alt: e.altKey, meta: e.metaKey, repeat: e.repeat}]);
    // AltGr arrives as Ctrl+Alt on Windows: a character key with both is still text.
    if ([...e.key].length === 1 && !e.metaKey && (!e.ctrlKey || e.altKey)) pendingKeys.push(['text', {text: e.key}]);
  };
  const onDomPaste = e => {
    if (!keyboardOn() || editableTarget(e)) return;
    const text = e.clipboardData?.getData('text/plain');
    if (text) { e.preventDefault(); pendingKeys.push(['text', {text: text.replace(/\r\n?/g, '\n')}]); }
  };
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    window.addEventListener('keydown', onDomKey, true);
    window.addEventListener('paste', onDomPaste, true);
  }
  /** @type {OxyKeyboard} */
  const keyboard = {keydown: keySignals.keydown.signal, text: keySignals.text.signal};
  // ---- Gamepad (oxy.gamepad): native SDL_GameController through the ABI, browser navigator.getGamepads() here.
  // Neither host has per-button/per-axis events (the browser's is poll-only by design), so both are read once per
  // events.pump() and diffed against the previous poll for connected/disconnected/buttondown/buttonup -- the one
  // place oxy2.js tells the two hosts apart for this, same shape either way (see OxyGamepadState above).
  const kGamepadMax = 4, kGamepadButtonCount = 21, kGamepadAxisCount = 4;
  const kGamepadButton = {A: 0, B: 1, X: 2, Y: 3, LB: 4, RB: 5, LT: 6, RT: 7, Back: 8, Start: 9, LeftStick: 10,
    RightStick: 11, DpadUp: 12, DpadDown: 13, DpadLeft: 14, DpadRight: 15, Guide: 16,
    LeftPaddle1: 17, RightPaddle1: 18, LeftPaddle2: 19, RightPaddle2: 20};
  const gamepadSignals = {connected: makeSignal('oxy.gamepad.connected'), disconnected: makeSignal('oxy.gamepad.disconnected'),
    buttondown: makeSignal('oxy.gamepad.buttondown'), buttonup: makeSignal('oxy.gamepad.buttonup')};
  const emptyGamepadState = () => ({connected: false, id: '', buttons: Array.from({length: kGamepadButtonCount}, () => ({pressed: false, value: 0})), axes: new Array(kGamepadAxisCount).fill(0)});
  const gamepadState = Array.from({length: kGamepadMax}, emptyGamepadState);
  let gamepadWasConnected = new Array(kGamepadMax).fill(false), gamepadWasPressed = Array.from({length: kGamepadMax}, () => new Array(kGamepadButtonCount).fill(false));
  const pollGamepadsNative = () => {
    for (let i = 0; i < kGamepadMax; i++) {
      const state = gamepadState[i];
      state.connected = !!c('oxy_gamepad_connected', 'number', ['number'], [i]);
      if (!state.connected) { state.id = ''; for (const b of state.buttons) { b.pressed = false; b.value = 0; } state.axes.fill(0); continue; }
      state.id = c('oxy_gamepad_name', 'string', ['number'], [i]);
      for (let b = 0; b < kGamepadButtonCount; b++) {
        const value = c('oxy_gamepad_button_value', 'number', ['number', 'number'], [i, b]);
        state.buttons[b].value = value; state.buttons[b].pressed = value > 0.5;
      }
      for (let a = 0; a < kGamepadAxisCount; a++) state.axes[a] = c('oxy_gamepad_axis', 'number', ['number', 'number'], [i, a]);
    }
  };
  const pollGamepadsBrowser = () => {
    const pads = globalThis.navigator.getGamepads();
    for (let i = 0; i < kGamepadMax; i++) {
      const gp = pads[i], state = gamepadState[i];
      state.connected = !!gp && gp.connected && gp.mapping === 'standard';
      if (!state.connected) { state.id = ''; for (const b of state.buttons) { b.pressed = false; b.value = 0; } state.axes.fill(0); continue; }
      state.id = gp.id;
      for (let b = 0; b < kGamepadButtonCount; b++) {
        const src = gp.buttons[b];
        // Our own threshold, not the browser's own `.pressed` (implementation-defined, varies by UA/OS): native has
        // no such flag at all for an axis-read trigger, so this is the one way both hosts agree on when it counts.
        const value = src?.value ?? 0;
        state.buttons[b].value = value; state.buttons[b].pressed = value > 0.5;
      }
      for (let a = 0; a < kGamepadAxisCount; a++) state.axes[a] = gp.axes[a] ?? 0;
    }
  };
  const gamepadSupported = module.files || typeof globalThis.navigator?.getGamepads === 'function';
  const gamepadPoll = () => {
    if (gamepadSupported) module.files ? pollGamepadsNative() : pollGamepadsBrowser();
    for (let i = 0; i < kGamepadMax; i++) {
      const state = gamepadState[i];
      if (state.connected !== gamepadWasConnected[i]) gamepadSignals[state.connected ? 'connected' : 'disconnected'].emit(i);
      gamepadWasConnected[i] = state.connected;
      const was = gamepadWasPressed[i];
      for (let b = 0; b < kGamepadButtonCount; b++) {
        const pressed = state.connected && state.buttons[b].pressed;
        if (pressed !== was[b]) gamepadSignals[pressed ? 'buttondown' : 'buttonup'].emit({index: i, button: b});
        was[b] = pressed;
      }
    }
  };
  const gamepadRumbleBrowser = (index, strong, weak, ms) => {
    const gp = globalThis.navigator.getGamepads()[index];
    // hapticActuators is an older, still-shipping fallback TS's DOM lib doesn't know about.
    const actuator = gp?.vibrationActuator ?? /** @type {any} */ (gp)?.hapticActuators?.[0];
    if (!actuator) return false;
    if (actuator.playEffect) actuator.playEffect('dual-rumble', {startDelay: 0, duration: ms, weakMagnitude: weak, strongMagnitude: strong});
    else if (actuator.pulse) actuator.pulse(Math.max(strong, weak), ms);
    else return false;
    return true;
  };
  /** @type {OxyGamepads} */
  const gamepad = {
    get: index => {
      const state = gamepadState[index];
      return state ? {connected: state.connected, id: state.id, buttons: state.buttons.map(b => ({...b})), axes: state.axes.slice()} : emptyGamepadState();
    },
    connected: gamepadSignals.connected.signal, disconnected: gamepadSignals.disconnected.signal,
    buttondown: gamepadSignals.buttondown.signal, buttonup: gamepadSignals.buttonup.signal,
    rumble: (index, strong, weak, ms) => {
      if (!gamepadSupported || !gamepadState[index]?.connected) return false;
      return module.files ? !!c('oxy_gamepad_rumble', 'number', ['number', 'number', 'number', 'number'], [index, strong, weak, ms | 0]) : gamepadRumbleBrowser(index, strong, weak, ms);
    },
    Button: kGamepadButton,
  };
  /** @type {OxyPty | null} */
  const pty = module.files ? {
    open: (program, options = {}) => !!c('oxy_pty_open', 'number', ['string', 'string', 'number', 'number'], [program, options.cwd ?? '', options.cols ?? 80, options.rows ?? 24]),
    read: () => c('oxy_pty_read', 'string', [], []),
    write: text => !!c('oxy_pty_write', 'number', ['string'], [text]),
    resize: (cols, rows) => !!c('oxy_pty_resize', 'number', ['number', 'number'], [cols, rows]),
    status: () => c('oxy_pty_status', 'number', [], []),
    close: () => { c('oxy_pty_close', null, [], []); },
  } : null;
  const clipboard = () => module.files ? c('oxy_clipboard_text', 'string', [], []) : '';
  const hitAreaShapes = {rect: [1, ['x', 'y', 'w', 'h']], circle: [2, ['x', 'y', 'r']]};

  // DEPRECATED: a reel node, the vertical slot-machine strip (src/scene/reel_strip.h). The
  // ENGINE owns progress, stepping and landing and moves the `slots` carrier containers it
  // creates; it never sees a symbol. JS parents its own views under node.reelSlot(i) at build
  // time, refills a carrier when a 'reelwrapped' event names it, and drives the per-reel stop
  // stagger itself. No script builds a new board on this any more: the reel games drive their own
  // headless JS reel engine (also covering curved SVG paths and cascades) instead.
  //   node.reel({...})        reconfigure timing (all times in ms, easings by name)
  //   node.reelSlot(i)        carrier i, for init-time wiring
  //   node.reelNodeAt(slot)   which carrier is at that logical slot NOW (the ENGINE's answer)
  //   node.startSpin()        free-runs until stopSpin()
  //   node.stopSpin(steps)    exactly `steps` more boundaries, the last one the eased landing
  const reelDefaults = {stepTime: 1000, startEasing: 'backIn', landEasing: 'backOutSoft'};
  const reelOptions = (opts, creating) => {
    for (const [k, v] of Object.entries(opts)) {
      if (k === 'slots' || k === 'cellHeight') { if (!creating) throw new Error(`reel ${k} is fixed at creation`); }
      else if (k === 'startEasing' || k === 'landEasing') { easing(v); continue; }
      else if (!['stepTime', 'startTime', 'landTime'].includes(k)) throw new Error(`unknown reel option '${k}' (has: slots, cellHeight, stepTime, startTime, landTime, startEasing, landEasing)`);
      if (!Number.isFinite(v)) throw new Error(`reel ${k} must be a finite number, got ${v}`);
    }
    if (creating && (!Number.isInteger(opts.slots) || opts.slots < 1 || opts.slots > 72)) throw new Error(`reel slots must be an integer 1..72, got ${opts.slots}`);
  };
  const configureReel = (id, opts) => {
    const o = {...reelDefaults, ...opts};
    // irish's proportions: the start step is 0.75 of a step time, the landing 0.375 (reel.js).
    const step = o.stepTime, start = o.startTime ?? 0.75 * step, land = o.landTime ?? 0.375 * step;
    ok(n.reelConfigure(id, step, start, land, easing(o.startEasing), easing(o.landEasing)),
       `reel: rejected timing (stepTime ${step}, startTime ${start}, landTime ${land})`);
  };
  const cameraDefaults = {zoom: 1, referenceDepth: 1000, centerX: 0, centerY: 0, offsetX: 0, offsetY: 0};
  const configureCamera = (id, options, previous = cameraDefaults) => {
    const o = {...previous, ...options};
    for (const key of Object.keys(cameraDefaults)) {
      if (!Number.isFinite(o[key]) || ((key === 'zoom' || key === 'referenceDepth') && o[key] <= 0))
        throw new Error(`camera ${key} must be finite${key === 'zoom' || key === 'referenceDepth' ? ' and positive' : ''}`);
    }
    ok(n.set('camera', id, options === null ? 0 : 1, o.zoom, o.referenceDepth, o.centerX, o.centerY, o.offsetX, o.offsetY), 'camera requires a live container');
  };
  /** @implements {OxyNode} */
  class NodeRef {
    constructor(scene, id) { this.scene = scene; this._id = id; }
    text(value) { setText(this._id, value); return this; }
    textSize() { const width=c('oxy_scene_text_number','number',['number','number'],[this._id,0]), height=c('oxy_scene_text_number','number',['number','number'],[this._id,1]); ok(width>=0 && height>=0,'textSize needs a live bitmap text node'); return {width,height}; }
    // The opaque public id (the same string inspect() reports), for comparing two refs.
    get id() { return publicId(this._id); }
    // Interaction (task 117). Only an interactive node is hit-tested; `draggable` implies it, and the
    // drag itself runs in C++ (no JS round trip per pointer move). Batch sprites are not hit-testable.
    interactive(on = true) { ok(c('oxy_scene_set_interactive', 'number', ['number','number'], [this._id, on ? 1 : 0]), 'stale node, or a sprite batch (not hit-testable)'); return this; }
    draggable(on = true) { ok(c('oxy_scene_set_draggable', 'number', ['number','number'], [this._id, on ? 1 : 0]), 'stale node, or a sprite batch (not hit-testable)'); return this; }
    // null goes back to the sprite's own quad; {rect: {x,y,w,h}} / {circle: {x,y,r}} are local space.
    hitArea(shape) {
      let kind = 0, v = [0, 0, 0, 0];
      if (shape != null) {
        const key = Object.keys(shape)[0];
        if (Object.keys(shape).length !== 1 || !(key in hitAreaShapes)) throw new Error(`node.hitArea takes null, {rect} or {circle}, got ${JSON.stringify(shape)}`);
        const [code, fields] = hitAreaShapes[key], given = shape[key] ?? {};
        fields.forEach((f, i) => {
          if (!Number.isFinite(given[f]) || (i >= 2 && given[f] < 0)) throw new Error(`hitArea ${key}.${f} must be a finite number${i >= 2 ? ' >= 0' : ''}, got ${JSON.stringify(given[f])}`);
          v[i] = given[f];
        });
        kind = code;
      }
      ok(c('oxy_scene_set_hit_area', 'number', ['number','number','number','number','number','number'], [this._id, kind, ...v]), 'hitArea needs a live sprite node');
      return this;
    }
    on(type, fn) { listen(this._id, type, fn, true); return this; }
    off(type, fn) { listen(this._id, type, fn, false); return this; }
    _set(k, ...a) { ok(n.set(k, this._id, ...a), 'stale or invalid oxy node'); return this; }
    setPosition(x,y) { return this._set('position',x,y); } setScale(x,y=x) { return this._set('scale',x,y); }
    scaleTo(x,y=x) { return this.setScale(x,y); } setRotation(v) { return this._set('rotation',v); }
    setPivot(x,y) { return this._set('pivot',x,y); } setAlpha(v) { return this._set('alpha',v); }
    setDepth(value) { return this._set('depth', value); }
    // A mesh's new shape (a cut, a dent): within the counts it was built with, so its storage is reused, never grown.
    setGeometry(spec) { setGeometry(this._id, spec); return this; }
    // Only this node's camera (info 33..39), not inspect()'s whole subtree: a big world ran out the native host's budget.
    setCamera(options) {
      const i = f => n.info(this._id, f);
      configureCamera(this._id, options, i(33) ? {zoom: i(34), referenceDepth: i(35), centerX: i(36), centerY: i(37), offsetX: i(38), offsetY: i(39)} : cameraDefaults);
      return this;
    }
    setZoom(value) { return this._set('camera_zoom', value); }
    setOffset(x,y) { return this._set('camera_offset', x,y); }
    setSkew(x,y=x) { return this._set('skew',x,y); }
    // Higher z-index draws later within the same parent; ties preserve creation order.
    setZIndex(v) { return this._set('z_index',v); }
    setSortChildren(v = true) { return this._set('sort_children',v ? 1 : 0); }
    // Swaps a sprite node's atlas frame (the key must already be loaded); what a texture tween writes each frame.
    setFrame(key) { ok(n.setString('frame',this._id,key), `unknown sprite frame '${key}' (or not a sprite node)`); return this; }
    // A Spine node plays an animation from its start, the way the builder's animation() sets the first one.
    animation(name, {track=0,loop=true,delay=0,mix=0}={}) { ok(n.spineAnimation(this._id,name,track,loop,delay,mix),`unknown animation '${name}' (or not a Spine node)`); return this; }
    // A bone as the last update posed it, in the skeleton's space (y up); null when the node has no such bone.
    bone(name) {
      if (!n.spineBone(this._id,name,5)) return null;
      const f = i => n.spineBone(this._id,name,i);
      return {x: f(0), y: f(1), rotation: f(2), scaleX: f(3), scaleY: f(4)};
    }
    setVisible(v) { return this._set('visible',v ? 1 : 0); }
    // The runtime counterparts of the builder's .tint()/.fill() -- valid on any node that carries a
    // style (sprite, tentacle, swipe trail); tint also on a Spine node, multiplying its attachments' colours.
    setTint(v) { return this._set('tint',v); } setFill(v) { return this._set('fill',v); }
    setVectorSize(width,height,corner=0) {
      const slice = vectorSlices.get(this._id) ?? [0,0];
      ok(c('oxy_scene_vector_size','number',['number','number','number','number','number','number'],[this._id,width,height,corner,...slice]),
        'setVectorSize needs a vector node and a finite positive size');
      return this;
    }
    setOutline(outline) { setSlugEffect(this._id,1,outline); return this; }
    setShadow(shadow) { setSlugEffect(this._id,0,shadow); return this; }
    // Not drawn (nor is its subtree) but still positioned and inspectable: what a mask sprite usually wants.
    setRenderable(v) { return this._set('renderable',v ? 1 : 0); }
    mask(shape) {
      let kind = 0, v = [0, 0, 0, 0], node = 0;
      if (shape != null) {
        const keys = Object.keys(shape), key = keys[0];
        if (keys.length !== 1 || !(key === 'sprite' || key in maskShapes)) throw new Error(`node.mask takes null or exactly one of {rect}, {circle}, {sprite}, got ${JSON.stringify(shape)}`);
        if (key === 'sprite') {
          kind = 3; node = this.scene.names.get(shape.sprite);
          if (activeScene !== this.scene || !node) throw new Error(`unknown or stale oxy node '${shape.sprite}'`);
        } else {
          const [code, fields] = maskShapes[key], given = shape[key] ?? {};
          const extra = Object.keys(given).filter(k => !fields.includes(k));
          if (extra.length) throw new Error(`mask ${key} has no field '${extra[0]}' (has: ${fields.join(', ')})`);
          fields.forEach((f, i) => {
            if (!Number.isFinite(given[f]) || (i >= 2 && given[f] < 0)) throw new Error(`mask ${key}.${f} must be a finite number${i >= 2 ? ' >= 0' : ''}, got ${JSON.stringify(given[f])}`);
            v[i] = given[f];
          });
          kind = code;
        }
      }
      ok(c('oxy_scene_set_mask', 'number', ['number', 'number', 'number', 'number', 'number', 'number', 'number'], [this._id, kind, ...v, node]),
        kind === 3 ? `mask sprite '${shape.sprite}' must be a different sprite node that has a texture` : 'stale or invalid oxy node');
      return this;
    }
    setTransform({x,y,scaleX,scaleY,rotation,pivotX,pivotY,alpha,visible}) { const v=this.inspect().transform; let mask=0; if(x!==undefined||y!==undefined) mask|=1; if(scaleX!==undefined||scaleY!==undefined) mask|=2; if(rotation!==undefined) mask|=4; if(pivotX!==undefined||pivotY!==undefined) mask|=8; if(alpha!==undefined) mask|=16; if(visible!==undefined) mask|=32; if(!mask) return this; ok(n.transform(this._id,mask,x ?? v.x,y ?? v.y,scaleX ?? v.scaleX,scaleY ?? v.scaleY,rotation ?? v.rotation,pivotX ?? v.pivotX,pivotY ?? v.pivotY,alpha ?? v.alpha,(visible ?? v.visible) ? 1 : 0),'stale or invalid oxy node'); return this; }
    moveBy(x,y) { const v=this.inspect().transform; return this.setPosition(v.x+x,v.y+y); }
    rotateBy(v) { return this.setRotation(this.inspect().transform.rotation+v); }
    inspect() { return this.scene.inspectNode(this._id); }
    world() { const i = f => n.info(this._id, f); return {a:i(11), b:i(12), c:i(13), d:i(14), x:i(15), y:i(16)}; }
    // The whole per-frame update of a batch node (see setSprites above): 6 floats per sprite, one call.
    setSprites(data, count = Math.floor(data.length / 6)) { setSprites(this._id, data, count); return this; }
    // Reconfigures a tentacle node with the same options its builder call takes (minus `segments`); changes ease in through `smoothing`.
    tentacle(opts = {}) { ok(n.tentacleNumber(this._id, tentacleSegments), 'not a live oxy tentacle node'); tentacleOptions(opts, false); configureTentacle(this._id, opts); return this; }
    // Reconfigures a trail node with the same options its builder call takes (minus `maxPoints`).
    trail(opts = {}) { ok(n.trailNumber(this._id, trailMaxPoints), 'not a live oxy swipe trail node'); trailOptions(opts, false); configureTrail(this._id, opts); return this; }
    playParticles(opts) { return playParticles(this._id, opts); }
    setParticleSpeed(speed) { ok(n.particlesSpeed(this._id, speed), 'particle speed must be finite 0..100 on a live particle node'); return this; }
    clearParticles() { ok(n.particlesClear(this._id), 'not a live particle node'); return this; }
    particleState() {
      const alive = n.particlesNumber(this._id, 0, 0);
      if (alive < 0) throw new Error('not a live particle node');
      return {alive, active: n.particlesNumber(this._id, 0, 1), speed: n.particlesNumber(this._id, 0, 2),
        tailPoints: n.particlesNumber(this._id, 0, 5), tailVertices: n.particlesNumber(this._id, 0, 6)};
    }
    // The per-frame call on a trail: append a point in the trail's PARENT space. Stop calling it and the ribbon fades out on its own.
    pushPoint(x, y) { ok(n.trailPush(this._id, x, y), 'not a live oxy swipe trail node (or a non-finite point)'); return this; }
    // Drops every point at once -- no fade. Use it on a teleport, not a landing.
    clearPoints() { ok(n.trailClear(this._id), 'not a live oxy swipe trail node'); return this; }
    // Attaches a named built-in filter to this node and its whole subtree; returns a handle for per-frame `set`.
    filter(name, params) { return attachFilter(this._id, name, params); }
    // Replaces the node's filters with a chain, applied in order: [['alpha', {alpha: .45}], ['posterize', {steps: 5}]].
    filters(list) { this.clearFilters(); return list.map(([name, params]) => this.filter(name, params)); }
    reel(opts = {}) { reelOptions(opts, false); configureReel(this._id, opts); return this; }
    reelSlot(i) { return new NodeRef(this.scene, ok(n.reelSlotNode(this._id, i), `not a reel node, or slot ${i} is out of range`)); }
    reelNodeAt(logicalSlot) { return new NodeRef(this.scene, ok(n.reelNodeAt(this._id, logicalSlot), `not a reel node, or logical slot ${logicalSlot} is out of range`)); }
    startSpin() { ok(n.reelStart(this._id), 'not a reel node, or it is already spinning'); return this; }
    stopSpin(steps) { ok(n.reelStop(this._id, steps), `not a reel node, it is not spinning or already stopping, or steps ${steps} < 1`); return this; }
    clearFilters() { ok(c('oxy_scene_clear_filters', 'number', ['number'], [this._id]), 'stale or invalid oxy node'); return this; }
  }
  /** @implements {OxyScene} */
  class Scene {
    constructor(root, names) { this.root=root; this.names=names; }
    createCamera({root, ...options}) {
      if (!(root instanceof NodeRef) || root.scene !== this || activeScene !== this) throw new Error('camera root must belong to the mounted scene');
      return root.setCamera(options);
    }
    ref(id) { return new NodeRef(this, nativeId(id)); }
    node(name) { const id=this.names.get(name); if (activeScene!==this || !id) throw new Error(`unknown or stale oxy node '${name}'`); return new NodeRef(this,id); }
    destroy() { if (activeScene===this) { n.destroy(); activeScene=null; } this.names.clear(); batchPtr.clear(); clearEvents(); }
    inspectNode(id) {
      id=nativeId(id);
      let type=types[n.info(id,0)]; if (!type) throw new Error('stale or invalid oxy node');
      // Vector text rides on the swipe-trail slot natively; it is the one that answers a text query.
      if(type==='swipeTrail' && c('oxy_scene_text_number','number',['number','number'],[id,0]) >= 0) type='vectorText';
      /** @type {OxyNodeInfo} */
      const out={depth:0,camera:null,cameraVisible:true,id:publicId(id),type,name:n.name(id),renderable:Boolean(n.info(id,22)),zIndex:n.info(id,30),sortChildren:Boolean(n.info(id,31)),mask:maskOf(id),transform:{x:n.info(id,2),y:n.info(id,3),scaleX:n.info(id,4),scaleY:n.info(id,5),rotation:n.info(id,6),pivotX:n.info(id,7),pivotY:n.info(id,8),alpha:n.info(id,9),visible:Boolean(n.info(id,10))},world:{a:n.info(id,11),b:n.info(id,12),c:n.info(id,13),d:n.info(id,14),x:n.info(id,15),y:n.info(id,16),alpha:n.info(id,17)},children:[]};
      out.depth = n.info(id,32);
      out.cameraVisible = Boolean(n.info(id,40));
      out.camera = n.info(id,33) ? {zoom:n.info(id,34), referenceDepth:n.info(id,35), centerX:n.info(id,36), centerY:n.info(id,37), offsetX:n.info(id,38), offsetY:n.info(id,39)} : null;
      if(type==='sprite') out.sprite={frameKey:n.assetKey(id),anchorX:n.info(id,18),anchorY:n.info(id,19),tint:n.info(id,20),fill:n.info(id,21),blending:n.blending(id)};
      if(type==='spine') out.spine={skeletonKey:n.assetKey(id),skin:n.spineString(id,0) || null,tint:n.info(id,20),tracks:[{name:n.spineString(id,1),track:n.spineNumber(id,0),loop:Boolean(n.spineNumber(id,1)),delay:n.spineNumber(id,2)}]};
      if(type==='swipeTrail') out.swipeTrail={maxPoints:n.trailNumber(id,trailMaxPoints),pointCount:n.trailNumber(id,trailPointCount),.../** @type {any} */ (Object.fromEntries(Object.entries(trailFields).map(([k,f])=>[k,n.trailNumber(id,f)]))),tint:n.info(id,20),blending:n.blending(id)};
      if(type==='tentacle') out.tentacle={segments:n.tentacleNumber(id,tentacleSegments),.../** @type {any} */ (Object.fromEntries(Object.entries(tentacleFields).map(([k,f])=>[k,n.tentacleNumber(id,f)]))),tint:n.info(id,20),blending:n.blending(id)};
      for(let i=0, count=n.childCount(id);i<count;i++) out.children.push(this.inspectNode(n.childAt(id,i)));
      return out;
    }
    inspect() { return {revision:n.rev(),root:this.inspectNode(this.root._id)}; }
  }
  /** @implements {OxyBuilderNode<any>} */
  class BuilderNode {
    constructor(builder,id) { this.builder=builder; this.id=id; }
    text(value) { setText(this.id, value); return this; }
    bitmapText(name,font,text='',options={}) { return this.builder.bitmapText(name,font,text,options); }
    vectorText(name,font,text='',options={}) { return this.builder.vectorText(name,font,text,options); }
    vector(name,atlas,shape,options={}) { return this.builder.vector(name,atlas,shape,options); }
    depth(value) { ok(n.set('depth',this.id,value), 'invalid builder depth'); return this; }
    camera(options = {}) { configureCamera(this.id, options); return this; }
    position(x,y) { ok(n.set('position',this.id,x,y),'invalid builder node'); return this; }
    zIndex(v) { ok(n.set('z_index',this.id,v),'invalid builder node'); return this; }
    sortChildren(v = true) { ok(n.set('sort_children',this.id,v ? 1 : 0),'invalid builder node'); return this; }
    scale(x,y=x) { ok(n.set('scale',this.id,x,y),'invalid builder node'); return this; }
    rotation(v) { ok(n.set('rotation',this.id,v),'invalid builder node'); return this; }
    pivot(x,y) { ok(n.set('pivot',this.id,x,y),'invalid builder node'); return this; }
    skew(x,y=x) { ok(n.set('skew',this.id,x,y),'invalid builder node'); return this; }
    // Arbitrary geometry on this sprite node: {vertices: [x,y,...], uvs: [u,v,...] in the frame's own [0,1] space,
    // indices: [a,b,c,...]}. It then draws as a mesh, and `oxy.tween.vertexX(name, i)` animates a corner.
    geometry(spec) { setGeometry(this.id, spec); return this; }
    alpha(v) { ok(n.set('alpha',this.id,v),'invalid builder node'); return this; }
    visible(v) { ok(n.set('visible',this.id,v?1:0),'invalid builder node'); return this; }
    renderable(v) { ok(n.set('renderable',this.id,v?1:0),'invalid builder node'); return this; }
    anchor(x,y) { ok(n.set('anchor',this.id,x,y),'anchor is valid only on sprites'); return this; }
    tint(value) { ok(n.set('tint',this.id,value),'tint is valid only on sprites, tentacles, trails and Spine nodes'); return this; }
    fill(value) { ok(n.set('fill',this.id,value),'fill is valid only on sprites'); return this; }
    blending(value) { ok(n.setString('blending',this.id,value),'unsupported sprite blending'); return this; }
    animation(name, {track=0,loop=true,delay=0,mix=0}={}) { ok(n.spineAnimation(this.id,name,track,loop,delay,mix),'animation is valid only on the live Spine node'); return this; }
    skin(name) { ok(n.spineSkin(this.id,name),'skin is valid only on the live Spine node'); return this; }
    container(name) { return this.builder.add('container',name); }
    sprite(name,frame) { return this.builder.add('sprite',name,frame); }
    mesh(name,frame,spec) { return this.builder.mesh(name,frame,spec); }
    spine(name,skeleton) { return this.builder.add('spine',name,skeleton); }
    tentacle(name,opts) { return this.builder.add('tentacle',name,opts); }
    trail(name,opts) { return this.builder.add('swipe_trail',name,opts); }
    reel(name,opts) { return this.builder.add('reel',name,opts); }
    batch(name,frame,capacity) { return this.builder.batch(name,frame,capacity); }
    particles(name,opts) { return this.builder.particles(name,opts); }
    // Descends into one of a REEL node's carrier containers, which C++ created (they are not
    // builder nodes): `.reel(...).slot(0).sprite('sym', key).end().end()`. Views parented here at
    // build time are the only ones the reel will ever show -- nothing is added during a spin.
    slot(i) { const id = ok(n.reelSlotNode(this.id, i), `not a reel node, or slot ${i} is out of range`); this.builder.stack.push(id); return new BuilderNode(this.builder, id); }
    /** @returns {any} its parent: the enclosing node, or the root builder */
    end() { return this.builder.end(this.id); }
  }
  /** @implements {OxyBuilder} */
  class Builder {
    constructor() { ok(n.begin(),'an oxy JS scene is already mounted or being built'); this.stack=[0]; this.names=new Map(); this.dead=false; }
    particles(name,opts) {
      if(this.dead) throw new Error('builder is closed'); if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      let json;
      try { json = particleOptions(opts); } catch(e) { return this.fail(e.message); }
      const id = n.addParticles(this.stack.at(-1), name, json);
      if (!id) return this.fail(`cannot create particles '${name}': ${n.particlesError()}`);
      this.names.set(name, id); this.stack.push(id); return new BuilderNode(this, id);
    }
    add(type,name,key) {
      if(this.dead) throw new Error('builder is closed'); if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      const tentacle=type==='tentacle', trail=type==='swipe_trail', reel=type==='reel', opts=(tentacle||trail||reel) ? key ?? {} : null;
      if(reel) try { reelOptions(opts,true); } catch(e) { return this.fail(e.message); }
      if(tentacle) try { tentacleOptions(opts,true); } catch(e) { return this.fail(e.message); }
      if(trail) try { trailOptions(opts,true); } catch(e) { return this.fail(e.message); }
      const id=tentacle ? n.addTentacle(this.stack.at(-1),name,opts.segments ?? 24)
        : reel ? n.addReel(this.stack.at(-1),name,opts.slots,opts.cellHeight ?? 0)
        : trail ? n.addSwipeTrail(this.stack.at(-1),name,opts.maxPoints ?? 64)
        : n.add(type,this.stack.at(-1),name,key);
      if(!id) return this.fail(reel ? `cannot create reel '${name}': a non-finite cellHeight, 16 reels already exist, or not enough node capacity for ${opts.slots} carriers`
        : tentacle ? `cannot create tentacle '${name}': load the 'generated_linear' atlas first (oxy.assets.load), or 64 tentacles already exist`
        : trail ? `cannot create swipe trail '${name}': load the 'generated_linear' atlas first (oxy.assets.load), or 32 trails already exist`
        : `cannot create ${type} '${name}'`);
      this.names.set(name,id); this.stack.push(id);
      if(tentacle) try { configureTentacle(id,opts); } catch(e) { return this.fail(e.message); }
      if(trail) try { configureTrail(id,opts); } catch(e) { return this.fail(e.message); }
      if(reel) try { configureReel(id,opts); } catch(e) { return this.fail(e.message); }
      return new BuilderNode(this,id);
    }
    // A batch: one node drawing up to `capacity` sprites of one frame, filled per frame with
    // scene.node(name).setSprites(floats, count). Capacity is fixed here and never grows.
    batch(name,frame,capacity) {
      if(this.dead) throw new Error('builder is closed'); if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      if(!Number.isInteger(capacity) || capacity < 1) return this.fail(`sprite batch '${name}' needs an integer capacity >= 1, got ${capacity}`);
      const id=n.addBatch(this.stack.at(-1),name,frame,capacity);
      if(!id) return this.fail(`cannot create sprite batch '${name}': unknown frame '${frame}', capacity over 32768, or 8 batches already exist`);
      this.names.set(name,id); this.stack.push(id);
      return new BuilderNode(this,id);
    }
    bitmapText(name,font,text='',options={}) {
      if(this.dead) throw new Error('builder is closed');
      if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      const metrics = bitmapFonts.get(font);
      if(!metrics) return this.fail(`bitmap font '${font}' is not loaded`);
      const capacity = options.capacity ?? 128;
      if(!Number.isInteger(capacity) || capacity < 1 || capacity > 4096) return this.fail('bitmap text capacity must be 1..4096');
      const id = c('oxy_scene_add_bitmap_text','number',['number','string','string','number'],[this.stack.at(-1),name,font,capacity]);
      if(!id) return this.fail(`cannot create bitmap text '${name}': invalid name or text node registry is full`);
      this.names.set(name,id); this.stack.push(id);
      try {
        ok(c('oxy_scene_text_style','number',['number','number','number','number','number'],[id,options.size ?? metrics.size,options.letterSpacing ?? 0,options.alignX ?? 0,options.alignY ?? 0]),'invalid bitmap text size, spacing or alignment');
        setText(id,text);
      } catch(e) { return this.fail(e.message); }
      return new BuilderNode(this,id);
    }
    vector(name,atlas,shape,options={}) {
      if(this.dead) throw new Error('builder is closed');
      if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      const entry = vectorAtlases.get(atlas), metrics = entry?.shapes[shape];
      if(!metrics) return this.fail(`vector shape '${atlas}/${shape}' is not loaded`);
      const width = options.width ?? (options.height === undefined ? metrics.width : options.height * metrics.width / metrics.height);
      const height = options.height ?? width * metrics.height / metrics.width;
      if(!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) return this.fail('invalid vector dimensions');
      const gradient = options.gradient, mode = gradient ? gradient.type === 'linear' ? 1 : gradient.type === 'radial' ? 2 : -1 : 0;
      const color0 = gradient?.color0 ?? options.color ?? 0xffffff, color1 = gradient?.color1 ?? color0;
      const from = gradient?.from ?? [0,0], to = gradient?.to ?? [0,1];
      const color = v => Number.isInteger(v) && v >= 0 && v <= 0xffffff;
      if(mode < 0 || !color(color0) || !color(color1) || from.length !== 2 || to.length !== 2 || ![...from,...to].every(Number.isFinite)) return this.fail('invalid vector paint');
      const id = c('oxy_scene_add_vector','number',['number','string','string','number','number','number'],[this.stack.at(-1),name,entry.key,metrics.code,width,height]);
      if(!id) return this.fail(`cannot create vector '${name}'`);
      this.names.set(name,id); this.stack.push(id);
      if(!c('oxy_scene_vector_paint','number',['number','number','number','number','number','number','number','number'],[id,mode,color0,color1,...from,...to])) return this.fail('invalid vector paint');
      if(metrics.slice) vectorSlices.set(id,[metrics.slice/metrics.width,metrics.slice/metrics.height]);
      if(options.corner && !(metrics.slice && c('oxy_scene_vector_size','number',['number','number','number','number','number','number'],[id,width,height,options.corner,...vectorSlices.get(id)])))
        return this.fail(`vector '${atlas}/${shape}' has no slice for a corner`);
      if((gradient?.alpha0 !== undefined || gradient?.alpha1 !== undefined) &&
          !c('oxy_scene_vector_alpha','number',['number','number','number'],[id,gradient.alpha0 ?? 1,gradient.alpha1 ?? 1])) return this.fail('invalid vector paint alpha (0..1)');
      try { if(options.shadow) setSlugEffect(id,0,options.shadow); if(options.outline) setSlugEffect(id,1,options.outline); }
      catch(e) { return this.fail(e.message); }
      return new BuilderNode(this,id);
    }
    vectorText(name,font,text='',options={}) {
      if(this.dead) throw new Error('builder is closed');
      if(this.names.has(name)) return this.fail(`duplicate oxy node name '${name}'`);
      // A vector atlas baked with a font's glyphs (vector_bake.mjs) draws text too, in the same draw as its shapes.
      const atlas = vectorAtlases.get(font);
      if(!slugFonts.has(font) && !atlas) return this.fail(`slug font '${font}' is not loaded`);
      const base = options.face === undefined ? 0 : atlas?.faces[options.face];
      if(base === undefined) return this.fail(`vector atlas '${font}' has no face '${options.face}'`);
      const capacity = options.capacity ?? 128;
      if(!Number.isInteger(capacity) || capacity < 1 || capacity > 4096) return this.fail('vector text capacity must be 1..4096');
      const id = c('oxy_scene_add_slug_text','number',['number','string','string','number'],[this.stack.at(-1),name,slugFonts.has(font) ? font : atlas.key,capacity]);
      if(!id) return this.fail(`cannot create vector text '${name}': invalid name or text node registry is full`);
      this.names.set(name,id); this.stack.push(id);
      try {
        ok(c('oxy_scene_text_style','number',['number','number','number','number','number'],[id,options.size ?? 32,options.letterSpacing ?? 0,options.alignX ?? 0,options.alignY ?? 0]),'invalid vector text size, spacing or alignment');
        if(base) ok(c('oxy_scene_slug_face','number',['number','number'],[id,base]),'invalid vector text face');
        if(options.shadow) setSlugEffect(id,0,options.shadow);
        if(options.outline) setSlugEffect(id,1,options.outline);
        setText(id,text);
      } catch(e) { return this.fail(e.message); }
      return new BuilderNode(this,id);
    }
    // A mesh is a sprite node carrying its own geometry (C++ draws it as a Mesh instead of the implicit quad).
    mesh(name,frame,spec) { const node=this.add('sprite',name,frame); try { setGeometry(node.id,spec); } catch(e) { return this.fail(e.message); } return node; }
    container(name) { return this.add('container',name); } sprite(name,frame) { return this.add('sprite',name,frame); } spine(name,skeleton) { return this.add('spine',name,skeleton); } tentacle(name,opts) { return this.add('tentacle',name,opts); } trail(name,opts) { return this.add('swipe_trail',name,opts); } reel(name,opts) { return this.add('reel',name,opts); }
    end(id) { if(this.stack.length===1 || this.stack.at(-1)!==id) return this.fail('mismatched oxy builder end()'); this.stack.pop(); const parent=this.stack.at(-1); return parent ? new BuilderNode(this,parent) : this; }
    /** @returns {never} */
    fail(message) { n.abort(); this.dead=true; throw new Error(message); }
    mount() { if(this.stack.length!==1) return this.fail('unclosed oxy builder node'); ok(n.commit(),'oxy scene commit failed'); this.dead=true; const scene=new Scene(null,this.names); scene.root=new NodeRef(scene,n.idAt(0)); activeScene=scene; return scene; }
    abort() { n.abort(); this.dead=true; batchPtr.clear(); }
  }
  // Chainable tweens on the mounted scene's nodes. All times are milliseconds. The chain is
  // built here and stepped by C++ (see src/app/scene_tweens.h); calling the same (node, property)
  // again extends the running chain, as core's `tweens.x(target)` does.
  // Property ids are shared with src/app/scene_tweens.h's TweenProp. `angle` is the same field as
  // `rotation` but takes degrees and always travels the short way round (math/angles.h); a `by` is a
  // literal delta, so by(720) is still two turns.
  const props = {positionX:0, positionY:1, scale:2, scaleX:3, scaleY:4, rotation:5, alpha:6, pivotX:7, pivotY:8, skewX:9, skewY:10, angle:11, cameraZoom:32, cameraOffsetX:33, cameraOffsetY:34};
  const kTint = 12, kFill = 13, kTexture = 14, kHsv = 16, kVertexBase = 100;
  const easings = {linear:0, quadraticIn:1, quadraticOut:2, quadratic:3, cubicIn:4, cubicOut:5, cubic:6, backOut:7, bounceOut:8, elasticOut:9, backIn:10, backOutSoft:11};
  const ms = (v, what) => { if (!Number.isFinite(v) || v < 0) throw new Error(`${what}: time must be a finite number of milliseconds >= 0, got ${v}`); return v; };
  const easing = name => { if (!(name in easings)) throw new Error(`unknown oxy easing '${name}'`); return easings[name]; };
  /** @implements {OxyTween} */
  class Tween {
    constructor(id, prop) { this._id = id; this._prop = prop; }
    _do(k, msg, ...a) { ok(n.tw(k, this._id, this._prop, ...a), `tween.${k}: ${msg}`); return this; }
    start(value) { return this._do('start', 'stale node or tween capacity exhausted', value === undefined ? 0 : 1, value ?? 0); }
    to(value, time, ease = 'linear') { return this._do('to', 'stale node, invalid value, or chain full', value, ms(time, 'tween.to'), easing(ease)); }
    by(value, time, ease = 'linear') { return this._do('by', 'stale node, invalid value, or chain full', value, ms(time, 'tween.by'), easing(ease)); }
    // A drag's release: decelerate from `velocity` (units per ms), springing back at min/max (C++ TweenSeq, ktiays/fluid-scroll).
    scroll(velocity, min, max) {
      if (![velocity, min, max].every(Number.isFinite) || max < min) throw new Error(`tween.scroll: needs a finite velocity and min <= max, got ${velocity}, ${min}, ${max}`);
      return this._do('scroll', 'stale node, a colour/texture/angle tween, or chain full', velocity, min, max);
    }
    delay(time) { return this._do('delay', 'stale node or chain full', ms(time, 'tween.delay')); }
    repeat(count = Infinity) {
      if (count !== Infinity && !(Number.isInteger(count) && count >= 0)) throw new Error(`tween.repeat: count must be a non-negative integer or Infinity, got ${count}`);
      return this._do('repeat', 'needs a preceding keyframe with nonzero duration (or the chain is full)', count === Infinity ? -1 : count);
    }
    // A zero-duration `call` keyframe at the current end of the chain (core's `call`). Chain position
    // carries the semantics: before repeat() it runs once per pass, after it once, at the end.
    // C++ only enqueues the token -- `fn` runs here, when the queue is drained.
    call(fn) {
      if (typeof fn !== 'function') throw new Error('tween.call takes a function');
      const token = nextToken++;
      callbacks.set(token, fn);
      return this._do('call', 'stale node or chain full', token);
    }
    // The same keyframe, emitting a named event instead: oxy.events.on('landed', fn).
    signal(name) { return this.call(() => events.emit(name)); }
    then(fn) { return this.call(fn); }
    // Resolves when the chain reaches this point: `await tween.to(...).done`.
    /** @returns {Promise<void>} */
    get done() { return new Promise(resolve => this.call(resolve)); }
    stop() { n.tw('stop', this._id, this._prop); return this; }         // no-op if nothing runs, like core
    complete() { n.tw('complete', this._id, this._prop); return this; }
    get isActive() { return Boolean(n.tw('is_active', this._id, this._prop)); }
  }
  // tint/fill animate a sprite's packed 0xRRGGBB through rgb (default) or hsv, like core's ColorTween.
  // The sequenced float is a keyframe ordinal; the colours themselves live beside the chain in C++.
  /** @implements {OxyColorTween} */
  class ColorTween extends Tween {
    to(color, time, ease = 'linear') { return this._do('to', 'stale node, not a sprite, or chain full', colorOf(color), ms(time, 'tween.to'), easing(ease)); }
    /** @returns {never} */
    by() { throw new Error('a colour tween has no by(): a delta colour is meaningless, use to()'); }
  }
  // A flipbook: each frame key shows for `time`, in order. repeat() keeps cycling forward; once the
  // chain ends the last frame stays up.
  /** @implements {OxyTextureTween} */
  class TextureTween extends Tween {
    /** @returns {never} */
    to() { throw new Error('a texture tween is built with frames([keys], time), not to()'); }
    /** @returns {never} */
    by() { throw new Error('a texture tween is built with frames([keys], time), not to()'); }
    frames(keys, time, ease = 'linear') {
      if (!Array.isArray(keys) || !keys.length || keys.some(k => typeof k !== 'string')) throw new Error('tween.texture: frames() takes a non-empty array of frame keys');
      const t = ms(time, 'tween.texture.frames'), e = easing(ease);
      for (const key of keys)
        ok(c('oxy_tween_texture_frame', 'number', ['number','string','number','number'], [this._id, key, t, e]),
          `tween.texture: unknown frame key '${key}' (or the node is not a sprite, or the chain is full)`);
      return this;
    }
  }
  const colorOf = v => { if (!Number.isInteger(v) || v < 0 || v > 0xffffff) throw new Error(`a colour must be an integer 0xRRGGBB, got ${v}`); return v; };
  const mixFlag = mix => { if (mix !== 'rgb' && mix !== 'hsv') throw new Error(`colour tween mix must be 'rgb' or 'hsv', got '${mix}'`); return mix === 'hsv' ? kHsv : 0; };
  const tweenNode = node => { const id = activeScene?.names.get(node); if (!id) throw new Error(`unknown or stale oxy node '${node}'`); return id; };
  const vertexIndex = i => { if (!Number.isInteger(i) || i < 0 || i >= 64) throw new Error(`vertex index must be an integer in 0..63, got ${i}`); return i; };
  /** @type {OxyTweens} */
  const tween = /** @type {any} */ ({activeCount: () => c('oxy_tween_active_count', 'number', [], [])}); // the rest are added below
  for (const [name, prop] of Object.entries(props)) tween[name] = node => new Tween(tweenNode(node), prop);
  tween.tint = (node, mix = 'rgb') => new ColorTween(tweenNode(node), kTint + mixFlag(mix));
  tween.fill = (node, mix = 'rgb') => new ColorTween(tweenNode(node), kFill + mixFlag(mix));
  tween.texture = node => new TextureTween(tweenNode(node), kTexture);
  // One vertex of a mesh node, by index -- the corner-wobble animation `tween_position` wants.
  tween.vertexX = (node, i) => new Tween(tweenNode(node), kVertexBase + vertexIndex(i) * 2);
  tween.vertexY = (node, i) => new Tween(tweenNode(node), kVertexBase + vertexIndex(i) * 2 + 1);

  // Scroll areas (oxy.scrollArea): a viewport clipped to its rect whose content follows a drag, the wheel and the keys.
  // The drag runs in C++ (src/app/scroll_areas.h) inside oxy_pointer, the moment the input arrives: no JS per move. The
  // release hands its velocity to the C++ scroll tween, so a coasting or bouncing list costs no script either. JS only
  // forwards the wheel and the keys (which reach it as DOM events in the browser) and owns the handle.
  /** @type {Set<ScrollArea>} */
  const scrollAreas = new Set();
  const kScrollKeys = {ArrowUp: [1, 'y'], ArrowDown: [2, 'y'], ArrowLeft: [1, 'x'], ArrowRight: [2, 'x'], PageUp: [3], PageDown: [4], Home: [5], End: [6]};
  let scrollKeysOn = false;
  /** @implements {OxyScrollArea} */
  class ScrollArea {
    /** @param {OxyNode} viewport @param {OxyNode} content @param {OxyScrollOptions} options */
    constructor(viewport, content, options) {
      const {width, height, contentSize, axis = 'y', bounce = true, wheel = true, keys = true, clip = true} = options ?? /** @type {any} */ ({});
      if (axis !== 'x' && axis !== 'y') throw new Error(`oxy.scrollArea: axis is 'x' or 'y', got '${axis}'`);
      if (![width, height, contentSize].every(v => Number.isFinite(v) && v >= 0) || !width || !height) throw new Error('oxy.scrollArea: needs width and height > 0 and contentSize >= 0');
      const view = /** @type {any} */ (viewport)?._id, inner = /** @type {any} */ (content)?._id;
      this._axis = axis;
      this._handle = view && inner ? c('oxy_scroll_add', 'number', ['number', 'number', 'number', 'number', 'number', 'number', 'number'],
        [view, inner, axis === 'y' ? 1 : 0, width, height, contentSize, (bounce ? 1 : 0) | (wheel ? 2 : 0) | (keys ? 4 : 0)]) : 0;
      if (!this._handle) throw new Error('oxy.scrollArea: needs a live viewport node and a content node inside it (and at most 16 areas)');
      if (clip) viewport.mask({rect: {x: 0, y: 0, w: width, h: height}});
      if (wheel) listenWheel();
      if (keys && !scrollKeysOn) { scrollKeysOn = true; keyboard.keydown.add(e => { const k = kScrollKeys[e.code]; if (k) c('oxy_scroll_key', 'number', ['number'], [k[0]]); }); }
      scrollAreas.add(this);
    }
    get position() { return c('oxy_scroll_number', 'number', ['number', 'number'], [this._handle, 0]); }
    get range() { return c('oxy_scroll_number', 'number', ['number', 'number'], [this._handle, 1]); }
    setContentSize(size) {
      if (!Number.isFinite(size) || size < 0) throw new Error(`scrollArea.setContentSize: needs a size >= 0, got ${size}`);
      ok(c('oxy_scroll_set_content', 'number', ['number', 'number'], [this._handle, size]), 'scroll area is gone');
      return this;
    }
    scrollTo(position, time = 0, ease = 'quadraticOut') {
      if (!Number.isFinite(position)) throw new Error(`scrollArea.scrollTo: needs a finite position, got ${position}`);
      ok(c('oxy_scroll_to', 'number', ['number', 'number', 'number', 'number'], [this._handle, position, ms(time, 'scrollArea.scrollTo'), easing(ease)]), 'scroll area is gone');
      return this;
    }
    destroy() { if (scrollAreas.delete(this)) c('oxy_scroll_remove', 'number', ['number'], [this._handle]); }
  }
  // The wheel goes to the area under the pointer (C++ decides); with none under it, it stays for oxy.wheel().
  const scrollWheel = () => { const d = takeWheel(); if (d && !c('oxy_scroll_wheel', 'number', ['number'], [d])) wheelDelta += d; };
  // Assets. JS names files; C++ owns decoding, textures and the registry, and hands back nothing but success (sprite keys are
  // then valid for `scene().sprite(name, key)`). Bytes reach C++ through its staging buffer (oxy_abi.def): the browser fetches
  // and writes them into the wasm heap; the native host (`module.files`) has no shared memory with QuickJS, so it passes the path
  // and C++ reads the file under the asset root -- the native `load()` never really waits, it just resolves. Every fetch may be
  // concurrent, but stage -> add is synchronous, so two loads can never interleave on the one staging buffer.
  // Asks C++ why only on failure (an eager message argument would cost a ccall per success).
  const must = v => { if (!v) throw new Error(c('oxy_asset_error', 'string', [], []) || 'unknown asset error'); return v; };
  const filterFlag = (f = 'linear') => { if (f !== 'linear' && f !== 'nearest') throw new Error(`filter must be 'linear' or 'nearest', got '${f}'`); return f === 'linear' ? 1 : 0; };
  // A URL startOxyScene already fetched (the scene's `assets(params)`) is taken from there, once; a listed one (the prod
  // build's `oxyFiles`) is fetched by its content-hashed name.
  const fetchBytes = async (url, init) => {
    if (module.files) return url; // native: the token is the path; C++ reads it
    const early = oxyTakeEarly(url);
    if (early) try { return await early; } catch { /* fetched again below, for the error */ }
    const from = oxyFile(url)?.url ?? url;
    const res = await (init ? (module.fetch ?? fetch)(from, init) : (module.fetch ?? fetch)(from));
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${from}`);
    return new Uint8Array(await res.arrayBuffer());
  };
  // [spec field, oxy_texture_formats bit, KTX2 vkFormat, GL internal format], in preference order.
  /** @type {[keyof OxyCompressedVariants, number, number, number][]} */
  const kVariants = [['astc', 1, 157, 0x93b0], ['bc7', 4, 145, 0x8e8c], ['etc2', 2, 151, 0x9278]];
  const kKtx2Id = [0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a];
  let textureFormats = null; // fixed for the context; read once, after init
  const pickVariant = v => {
    if (module.files || !kVariants.some(([field]) => v[field])) return null; // native keeps PNG
    textureFormats ??= c('oxy_texture_formats', 'number', [], []);
    return kVariants.find(([field, bit]) => v[field] && textureFormats & bit) ?? null;
  };
  // Level 0 of a plain 2D KTX2 file in `vkFormat`: a header read and a subarray, no copy, no decode. C++ checks the
  // block count against the dimensions (and their 4096 bound) before it uploads.
  const ktx2Level0 = (bytes, vkFormat) => {
    const bad = why => { throw new Error(`unusable KTX2: ${why}`); };
    if (bytes.length < 104 || kKtx2Id.some((b, i) => bytes[i] !== b)) bad('not a KTX2 file');
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength), u32 = o => view.getUint32(o, true);
    const u64 = o => u32(o) + u32(o + 4) * 2 ** 32;
    if (u32(12) !== vkFormat) bad(`vkFormat ${u32(12)}, expected ${vkFormat}`);
    if (u32(28) || u32(32) || u32(36) !== 1 || u32(40) > 1 || u32(44)) bad('only a 2D, one-face, one-level texture without supercompression');
    const offset = u64(80), length = u64(88);
    if (offset + length > bytes.length) bad('level 0 runs past the end of the file');
    return {width: u32(20), height: u32(24), offset, blocks: bytes.subarray(offset, offset + length)};
  };
  // An image or atlas page `v` with PNG `url`: its compressed variant when the context takes one, else the PNG; a
  // variant that will not fetch, parse or upload falls back to the PNG with a warning (the key is never left half-added).
  // A gzipped variant (tools/ktx2-variants.py writes .ktx2.gz: hosts do not compress image/ktx2) is unzipped by the
  // browser's native DecompressionStream; a host that already sent it Content-Encoding: gzip hands over the plain file.
  const gunzip = async bytes => bytes[0] === 0x1f && bytes[1] === 0x8b
    ? new Uint8Array(await new Response(new Response(bytes).body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : bytes;
  const fetchImage = async (v, url) => {
    if (!module.files) v = oxyWithTwin(v, url);
    const variant = pickVariant(v);
    // The gzipped file goes along: the engine keeps it for a context restore rather than the blocks, a third the size.
    if (variant) try {
      const raw = await fetchBytes(v[variant[0]]), file = await gunzip(raw);
      return {variant, url, ...ktx2Level0(file, variant[2]), gz: raw !== file ? raw : null};
    }
    catch (e) { console.warn(`oxy.assets.load: ${v[variant[0]]}: ${e.message}; using ${url}`); }
    return {png: await fetchBytes(url)};
  };
  const addImage = async (img, name, key, linear) => {
    if (img.variant) {
      stage(img.blocks, img.gz);
      if (c('oxy_asset_add_compressed', 'number', ['string', 'number', 'number', 'number', 'number', 'number', 'number', 'number'],
        [key, linear, name === 'oxy_asset_add_image' ? 1 : 0, img.variant[3], img.width, img.height, img.gz?.length ?? 0, img.gz ? img.offset : 0])) return img.variant[0];
      console.warn(`oxy.assets.load: '${key}': ${c('oxy_asset_error', 'string', [], [])}; using ${img.url}`);
      img = {png: await fetchBytes(img.url)};
    }
    stage(img.png); addAsset(name, key, linear);
    return 'png';
  };
  const stage = (bytes, tail = null) => {
    if (module.files) return must(c('oxy_asset_stage_file', 'number', ['string'], [bytes]));
    const ptr = must(c('oxy_asset_staging', 'number', ['number'], [bytes.length + (tail?.length ?? 0)]));
    module.HEAPU8.set(bytes, ptr); // read HEAPU8 after staging: wasm memory growth replaces the view
    if (tail) module.HEAPU8.set(tail, ptr + bytes.length);
  };
  const addAsset = (name, key, linear) => must(c(name, 'number', ['string', 'number'], [key, linear]));
  const addAtlas = key => must(c('oxy_asset_add_atlas', 'number', ['string'], [key]));
  const bitmapFonts = new Map(), slugFonts = new Set(), vectorAtlases = new Map();
  /** @type {Map<number, number[]>} a nine-slice vector node's baked slice, as fractions of its view box */
  const vectorSlices = new Map();
  // A vector node's shadow (layer 0) or outline (1): SlugEffect's colour, alpha, radius, blur, offset. null removes it.
  function setSlugEffect(id, layer, o) {
    const color = o?.color ?? 0;
    const values = !o ? [0,0,0,0,0,0] : layer ? [color,o.alpha ?? 1,o.width ?? 2,o.blur ?? 0,0,0]
      : [color,o.alpha ?? 1,o.spread ?? 0,o.blur ?? 0,o.x ?? 0,o.y ?? 0];
    ok(Number.isInteger(color) && c('oxy_scene_slug_effect','number',['number','number','number','number','number','number','number','number'],[id,layer,...values]),
      layer ? 'invalid vector outline (a vector node; color 0..0xffffff, alpha 0..1, width and blur 0..256)'
        : 'invalid vector shadow (a vector node; color 0..0xffffff, alpha 0..1, blur and spread 0..256, x and y -4096..4096)');
  }
  function setText(id, value) {
    const text = String(value);
    // Embedded NUL and malformed UTF-16 have different transport behavior across the two hosts.
    for(let i=0;i<text.length;i++) {
      const code=text.charCodeAt(i);
      if(code===0) throw new Error('bitmap text cannot contain NUL');
      if(code>=0xd800 && code<=0xdbff) {
        const next=text.charCodeAt(++i); if(!(next>=0xdc00 && next<=0xdfff)) throw new Error('bitmap text needs valid Unicode');
      } else if(code>=0xdc00 && code<=0xdfff) throw new Error('bitmap text needs valid Unicode');
    }
    ok(c('oxy_scene_text_set','number',['number','string'],[id,text]),'bitmap text rejected: stale/wrong node, capacity exceeded, or missing glyph without ? fallback');
  }
  function registerBitmapFont(name, frame, data) {
    if(typeof name !== 'string' || !name || name.length>63 || name.includes('\0') ||
       typeof frame !== 'string' || !frame || frame.includes('\0')) throw new Error('bitmap font needs valid name and page frame');
    const {info,common,chars,kernings=[]}=data;
    const number = (v) => typeof v === 'number' && Number.isFinite(v);
    const code = (v) => Number.isInteger(v) && v>=0 && v<=0x10ffff && !(v>=0xd800 && v<=0xdfff);
    if(!info || !common || !number(info.size) || !number(common.lineHeight) || !number(common.scaleW) || !number(common.scaleH) ||
       info.size===0 || common.lineHeight<=0 || common.scaleW<=0 || common.scaleH<=0 || (common.pages ?? 1)!==1 || (common.packed ?? 0)!==0 ||
       !Array.isArray(chars) || !chars.length || chars.length>4096 || !Array.isArray(kernings) || kernings.length>65536)
      throw new Error('bitmap font needs single-page BMFont JSON metrics');
    const seen=new Set(), pairs=new Set();
    for(const g of chars) {
      if(!code(g.id) || seen.has(g.id) || (g.page ?? 0)!==0 ||
         ![g.x,g.y,g.width,g.height,g.xoffset,g.yoffset,g.xadvance].every(number) ||
         g.x<0 || g.y<0 || g.width<0 || g.height<0 || g.xadvance<0 || g.x+g.width>common.scaleW || g.y+g.height>common.scaleH)
        throw new Error('bitmap font has invalid, duplicate, or out-of-page glyph metrics');
      seen.add(g.id);
    }
    for(const k of kernings) {
      const pair=`${k.first}:${k.second}`;
      if(!code(k.first) || !code(k.second) || !seen.has(k.first) || !seen.has(k.second) || !number(k.amount) || pairs.has(pair))
        throw new Error('bitmap font has invalid or duplicate kerning pairs');
      pairs.add(pair);
    }
    const id=c('oxy_font_begin','number',['string','string','number','number','number','number','number','number'],[name,frame,Math.abs(info.size),common.lineHeight,common.scaleW,common.scaleH,chars.length,kernings.length]);
    ok(id,`cannot register bitmap font '${name}': duplicate name, full font registry, or page frame is missing/trimmed/wrong size`);
    try {
      for(const g of chars) ok(c('oxy_font_glyph','number',Array(9).fill('number'),[id,g.id,g.x,g.y,g.width,g.height,g.xoffset,g.yoffset,g.xadvance]),'font glyph rejected');
      for(const k of kernings) ok(c('oxy_font_kerning','number',Array(4).fill('number'),[id,k.first,k.second,k.amount]),'font kerning rejected');
      ok(c('oxy_font_commit','number',['number'],[id]),'font metrics rejected');
    } catch(e) { c('oxy_font_abort',null,['number'],[id]); throw e; }
    bitmapFonts.set(name,{size:Math.abs(info.size)});
  }
  async function loadAssets(spec = {}) {
    const {images = {}, atlases = {}, spine = {}, fonts = {}, vectors = {}} = spec;
    const jobs = [];
    /** @type {Record<string, 'png' | keyof OxyCompressedVariants>} */
    const used = {}; // image/atlas key -> the format it was uploaded as
    const urls = (...list) => () => Promise.all(list.map(url => fetchBytes(url)));
    for (const [key, v] of Object.entries(images)) {
      const o = typeof v === 'string' ? {url: v} : v;
      jobs.push({what: `image '${key}'`, fetch: async () => [await fetchImage(o, o.url)],
        apply: async ([img]) => { used[key] = await addImage(img, 'oxy_asset_add_image', key, filterFlag(o.filter)); }});
    }
    for (const [key, v] of Object.entries(atlases)) {
      jobs.push({what: `atlas '${key}'`, fetch: async () => Promise.all([fetchImage(v, v.image), fetchBytes(v.json)]), apply: async ([img, json]) => {
        used[key] = await addImage(img, 'oxy_asset_add_texture', key, filterFlag(v.filter));
        stage(json); addAtlas(key);
      }});
    }
    // A Spine skeleton resolves its attachments against an atlas loaded above (`atlasJson`), so it is applied last.
    // `prefix` is the packer's folder the atlas keys its frames under ('knight/'): attachment `HEad` is frame
    // 'knight/HEad' (or 'knight/HEad.png'). One atlas page per skeleton -- a frame on another page is an error.
    for (const [key, v] of Object.entries(spine)) {
      jobs.push({what: `spine '${key}'`, fetch: urls(...(v.atlasJson ? [v.json] : [])), apply: ([json]) => {
        if (!v.atlasJson) throw new Error(`needs atlasJson: '<key of an atlas loaded in this call or earlier>'`);
        stage(json); must(c('oxy_asset_add_spine', 'number', ['string', 'string', 'string'], [key, v.atlasJson, v.prefix ?? '']));
      }});
    }
    for (const [name, v] of Object.entries(fonts)) {
      if ('slug' in v) {
        jobs.push({what: `font '${name}'`, fetch: urls(v.slug), apply: ([bytes]) => {
          stage(bytes); must(c('oxy_slug_font_add', 'number', ['string'], [name])); slugFonts.add(name);
        }});
        continue;
      }
      jobs.push({what: `font '${name}'`, fetch: urls(v.json), apply: ([json]) => {
        stage(json); registerBitmapFont(name, v.frame, JSON.parse(c('oxy_asset_staged_text','string',[],[])));
      }});
    }
    for (const [name, v] of Object.entries(vectors)) {
      jobs.push({what: `vector atlas '${name}'`, fetch: urls(v.json,v.slug), apply: ([json,bytes]) => {
        if(!/^[a-zA-Z][\w-]{0,55}$/.test(name) || vectorAtlases.has(name)) throw new Error('invalid or duplicate vector atlas name');
        stage(json); const manifest = JSON.parse(c('oxy_asset_staged_text','string',[],[]));
        if(manifest.version !== 1 || !manifest.shapes || Array.isArray(manifest.shapes)) throw new Error('invalid vector manifest');
        const shapes = Object.create(null), codes = new Set();
        for(const [key,shape] of Object.entries(/** @type {Record<string, {code:number, width:number, height:number, slice?:number}>} */ (manifest.shapes))) {
          if(!/^[a-zA-Z][\w-]{0,62}$/.test(key) || !Number.isInteger(shape.code) || shape.code < 1 || shape.code > 65536 || codes.has(shape.code) ||
              !Number.isFinite(shape.width) || shape.width <= 0 || !Number.isFinite(shape.height) || shape.height <= 0 ||
              shape.slice !== undefined && !(shape.slice > 0 && shape.slice < Math.min(shape.width,shape.height)/2)) throw new Error('invalid vector shape metrics');
          codes.add(shape.code); shapes[key] = shape;
        }
        if(!codes.size) throw new Error('empty vector atlas');
        const faces = Object.create(null);
        for(const [face,base] of Object.entries(/** @type {Record<string, number>} */ (manifest.faces ?? {}))) {
          if(!/^[a-zA-Z][\w-]{0,62}$/.test(face) || !Number.isInteger(base) || base < 0x10000 || base > 0x7fff0000) throw new Error('invalid vector atlas face');
          faces[face] = base;
        }
        const key = 'vector:'+name;
        stage(bytes); must(c('oxy_slug_font_add','number',['string'],[key]));
        vectorAtlases.set(name,{key,shapes,faces});
      }});
    }
    // Fetch everything concurrently, apply in declared order, collect every failure instead of stopping at the first.
    // An apply only awaits a PNG fallback fetch, and does so between stage -> add pairs, never inside one.
    const fetched = await Promise.all(jobs.map(async job => {
      try { return {bytes: await job.fetch()}; } catch (e) { return {error: e}; }
    }));
    const errors = [];
    for (const [i, job] of jobs.entries()) {
      try { if (fetched[i].error) throw fetched[i].error; await job.apply(fetched[i].bytes); } catch (e) { errors.push(`${job.what}: ${e.message}`); }
    }
    if (errors.length) throw Object.assign(new Error(`oxy.assets.load: ${errors.length} asset(s) failed:\n- ${errors.join('\n- ')}`), {errors});
    return used;
  }
  // ---- Sound (oxy.sound). FMOD Studio's model (banks, event descriptions and instances, parameters, buses) over a thin
  // per-host voice backend with one interface: native = src/app/sound_api.cpp (miniaudio) through the ABI, browser = Web
  // Audio here, else silent. Everything above the voices -- picking, parameters, stealing, bus mute/pause -- is this code,
  // the same on both hosts. Voices are polled at events.pump(): an ended one frees its instance's voice.
  // Sound data loads in the background on both hosts (backend.load resolves when it is ready): a game shows and plays
  // before its audio has arrived; an instance started meanwhile waits in 'starting'.
  const nativeSound = () => {
    const err = () => new Error(c('oxy_sound_error', 'string', [], []) || 'sound error');
    const pending = new Map(); // key -> {resolve, reject}: queued in C++, decoded on miniaudio's job thread
    return {
      init: () => c('oxy_sound_init', 'number', [], []),
      load: (key, url) => new Promise((resolve, reject) => {
        if (!c('oxy_sound_load', 'number', ['string', 'string'], [key, url])) reject(err());
        else pending.set(key, {resolve, reject});
      }),
      // At events.pump(): settle the loads that finished since the last frame.
      poll() {
        for (const [key, p] of pending) {
          const state = c('oxy_sound_state', 'number', ['string'], [key]);
          if (state === 1) continue;
          pending.delete(key);
          if (state === 2) p.resolve(); else p.reject(new Error(state ? 'cannot read or decode it (wav, mp3, flac or ogg)' : 'unloaded'));
        }
      },
      unload: key => { pending.delete(key); c('oxy_sound_unload', 'number', ['string'], [key]); },
      length: key => c('oxy_sound_length', 'number', ['string'], [key]) * 1000,
      bus: parent => { const id = c('oxy_sound_bus', 'number', ['number'], [parent]); if (!id) throw err(); return id; },
      busVolume: (bus, volume) => { c('oxy_sound_bus_volume', 'number', ['number', 'number'], [bus, volume]); },
      start: (key, bus, loop, volume, pitch, fadeIn) => c('oxy_sound_voice_start', 'number',
        ['string', 'number', 'number', 'number', 'number', 'number'], [key, bus, loop ? 1 : 0, volume, pitch, fadeIn]),
      set: (v, volume, pitch, fade) => { c('oxy_sound_voice_set', 'number', ['number', 'number', 'number', 'number'], [v, volume, pitch, fade]); },
      pause: (v, on) => { c('oxy_sound_voice_pause', 'number', ['number', 'number'], [v, on ? 1 : 0]); },
      stop: (v, fade) => { c('oxy_sound_voice_stop', 'number', ['number', 'number'], [v, fade]); },
      playing: v => c('oxy_sound_voice_playing', 'number', ['number'], [v]) === 1,
      release: v => { c('oxy_sound_voice_release', 'number', ['number'], [v]); },
      unlock() {},
      error: err,
    };
  };
  const webSound = Ctx => {
    const ctx = new Ctx(), buffers = new Map(), wanted = new Set(), buses = [ctx.createGain()], voices = new Map();
    buses[0].connect(ctx.destination);
    // iOS leaves the context 'interrupted' (or 'running' but silent, iOS 17+) after the app comes back from another app
    // or the lock screen: kick it with a suspend+resume once the page is shown again, as @omnigame/core does.
    const nav = globalThis.navigator;
    const iOS = !!nav && (/iP(hone|ad|od)/.test(nav.userAgent) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1));
    if (iOS && typeof document !== 'undefined') document.addEventListener('visibilitychange', () => {
      if (!document.hidden) setTimeout(() => { ctx.suspend().catch(() => {}); ctx.resume().catch(() => {}); }, 300);
    });
    let next = 1;
    const play = (v, offset) => {
      const src = ctx.createBufferSource();
      Object.assign(src, {buffer: v.buffer, loop: v.loop});
      src.playbackRate.value = v.pitch;
      src.connect(v.gain);
      src.onended = () => { if (v.src === src && !v.paused) v.ended = true; };
      src.start(0, offset);
      Object.assign(v, {src, offset, at: ctx.currentTime});
    };
    const ramp = (param, value, ms) => {
      const now = ctx.currentTime;
      param.cancelScheduledValues(now);
      param.setValueAtTime(param.value, now);
      if (ms > 0) param.linearRampToValueAtTime(value, now + ms / 1000); else param.setValueAtTime(value, now);
    };
    return {
      init: () => 1,
      // Sounds fetched at once: under the browser's ~6 connections a host, so textures and the next sound in line
      // are not stuck behind a long music file; the rest wait in oxy.sound's queue, highest priority first.
      concurrency: 4,
      load: async (key, url, priority) => {
        if (buffers.has(key)) return;
        wanted.add(key);
        // The Fetch Priority hint (Chromium, Safari): urgent sounds ahead of the page's other requests.
        const hint = priority > kSoundPriority.high ? 'high' : priority < kSoundPriority.normal ? 'low' : 'auto';
        const bytes = /** @type {Uint8Array} */ (await fetchBytes(url, {priority: hint}));
        const buffer = await ctx.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
        if (wanted.has(key)) buffers.set(key, buffer); // not if it was unloaded while it decoded
      },
      poll() {},
      unload: key => { wanted.delete(key); buffers.delete(key); },
      length: key => (buffers.get(key)?.duration ?? 0) * 1000,
      bus: parent => { const g = ctx.createGain(); g.connect(buses[parent]); return buses.push(g) - 1; },
      busVolume: (bus, volume) => { ramp(buses[bus].gain, volume, 0); },
      start(key, bus, loop, volume, pitch, fadeIn) {
        const buffer = buffers.get(key);
        if (!buffer) return 0;
        const gain = ctx.createGain();
        gain.gain.value = fadeIn > 0 ? 0 : volume;
        gain.connect(buses[bus]);
        if (fadeIn > 0) ramp(gain.gain, volume, fadeIn);
        const v = {buffer, loop, pitch, gain, paused: false, ended: false, src: null, offset: 0, at: 0};
        play(v, 0);
        voices.set(next, v);
        return next++;
      },
      set(h, volume, pitch, fade) {
        const v = voices.get(h);
        if (!v) return;
        ramp(v.gain.gain, volume, fade);
        if (pitch > 0 && pitch !== v.pitch) {
          if (!v.paused) { v.offset = position(v); v.at = ctx.currentTime; } // position so far, at the old rate
          v.pitch = pitch;
          if (v.src) v.src.playbackRate.value = pitch;
        }
      },
      pause(h, on) {
        const v = voices.get(h);
        if (!v || v.ended || on === v.paused) return;
        if (on) { v.offset = position(v); v.paused = true; v.src.onended = null; v.src.stop(); }
        else { v.paused = false; play(v, v.offset); }
      },
      stop(h, fade) {
        const v = voices.get(h);
        if (!v || v.ended) return;
        v.loop = false;
        if (v.paused || !(fade > 0)) { v.ended = true; if (v.src) { v.src.onended = null; v.src.stop(); } return; }
        ramp(v.gain.gain, 0, fade);
        v.src.stop(ctx.currentTime + fade / 1000);
      },
      playing: h => { const v = voices.get(h); return !!v && (v.paused || !v.ended); },
      release(h) {
        const v = voices.get(h);
        if (!v) return;
        if (v.src) { v.src.onended = null; try { v.src.stop(); } catch { /* already stopped */ } }
        v.gain.disconnect();
        voices.delete(h);
      },
      // Browsers start an AudioContext suspended until a user gesture: the first key or pointer press resumes it.
      unlock() { if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume(); },
      error: () => new Error('sound error'),
    };
    // Seconds into the buffer now: the offset it started at plus the time since, at its rate, wrapped when it loops.
    function position(v) {
      const t = v.offset + (ctx.currentTime - v.at) * v.pitch;
      return v.loop ? t % v.buffer.duration : Math.min(t, v.buffer.duration);
    }
  };
  // No sound at all (an environment without Web Audio): the same calls, nothing heard; a one-shot ends at once.
  const silentSound = () => {
    const loops = new Map();
    let next = 1;
    return {
      init: () => 2, load: async () => {}, poll() {}, unload() {}, length: () => 0, bus: () => next++, busVolume() {},
      start: (key, bus, loop) => { loops.set(next, loop); return next++; }, set() {}, pause() {},
      stop: v => { loops.set(v, false); }, playing: v => loops.get(v) === true, release: v => { loops.delete(v); },
      unlock() {}, error: () => new Error('sound error'),
    };
  };
  let soundBackend = null, soundStatus = 0; // status: 1 = audible, 2 = silent (no device or no Web Audio)
  const voicesOf = () => {
    if (!soundBackend) {
      const Ctx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      soundBackend = module.files ? nativeSound() : Ctx ? webSound(Ctx) : silentSound();
      soundStatus = soundBackend.init();
      if (!soundStatus) { console.warn(`oxy.sound: ${soundBackend.error().message}; sound is off`); soundBackend = silentSound(); soundStatus = soundBackend.init(); }
    }
    return soundBackend;
  };
  const soundUnlock = () => soundBackend?.unlock();
  // Deterministic variation (pick, random volume/pitch): mulberry32 with a fixed seed, like the engine's own Rng.
  let soundSeed = 0x6f78792e;
  const soundRandom = () => {
    soundSeed = (soundSeed + 0x6d2b79f5) | 0;
    let t = Math.imul(soundSeed ^ (soundSeed >>> 15), 1 | soundSeed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rangeValue = (v, fallback) => Array.isArray(v) ? v[0] + (v[1] - v[0]) * soundRandom() : v ?? fallback;
  const curve = (points, x) => {
    if (!points?.length) return 1;
    if (x <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i];
      if (x <= x1) { const [x0, y0] = points[i - 1]; return y0 + (y1 - y0) * (x - x0) / (x1 - x0 || 1); }
    }
    return points.at(-1)[1];
  };
  const soundEvents = new Map();   // path -> description
  const soundBuses = new Map();    // path -> bus
  const soundGlobals = new Map();  // name -> value
  const soundInstances = new Set(); // instances holding a voice, or not yet released
  const soundBanks = new Map();    // url -> bank
  // Sound files (key = path), shared by the banks naming them: 'unloaded' until something asks, then 'loading',
  // 'loaded' or 'error'. `done` resolves (never rejects) once it settles; `waiting` are instances in 'starting'.
  // A requested sample is 'loading' from the request on, though it may first wait in `soundQueue` for one of the
  // backend's `concurrency` slots: the queue hands them out by `priority` (an event's, from its bank; kSoundNow for a
  // start that waits on it or an explicit event.loadSampleData()), then in request order.
  const soundSamples = new Map();  // key -> {key, state, done, settle, banks: Set, waiting: Set, priority, seq, queued}
  const kSoundPriority = {low: 0, normal: 1, high: 2};
  const kSoundNow = Infinity;
  const soundQueue = [];
  let soundLoads = 0, soundSeq = 0;
  const sampleOf = key => soundSamples.get(key) ?? soundSamples.set(key,
    {key, state: 'unloaded', done: null, settle: null, banks: new Set(), waiting: new Set(), priority: 0, seq: 0, queued: false}).get(key);
  const pumpSampleQueue = () => {
    const voices = voicesOf(), limit = voices.concurrency ?? Infinity;
    while (soundLoads < limit && soundQueue.length) {
      let best = 0;
      for (let i = 1; i < soundQueue.length; i++) {
        const a = soundQueue[i], b = soundQueue[best];
        if (a.priority > b.priority || (a.priority === b.priority && a.seq < b.seq)) best = i;
      }
      const sample = soundQueue.splice(best, 1)[0];
      sample.queued = false;
      soundLoads++;
      voices.load(sample.key, sample.key, sample.priority)
        .then(() => 'loaded', e => { console.warn(`oxy.sound: ${sample.key}: ${e.message}`); return 'error'; })
        .then(state => {
          soundLoads--;
          if (soundSamples.get(sample.key) === sample) { // not unloaded meanwhile
            sample.state = state;
            for (const i of [...sample.waiting]) i.sampleSettled(state);
          }
          sample.settle(state);
          pumpSampleQueue();
        });
    }
  };
  const loadSample = (key, priority = kSoundNow) => {
    const sample = sampleOf(key);
    if (sample.queued && priority > sample.priority) sample.priority = priority; // asked again, more urgently
    if (sample.state !== 'unloaded') return sample.done;
    Object.assign(sample, {state: 'loading', priority, seq: ++soundSeq, queued: true});
    sample.done = new Promise(resolve => { sample.settle = resolve; });
    soundQueue.push(sample);
    pumpSampleQueue();
    return sample.done;
  };
  const dropSample = sample => { // its last bank went
    soundSamples.delete(sample.key);
    if (sample.queued) { soundQueue.splice(soundQueue.indexOf(sample), 1); sample.queued = false; sample.settle('unloaded'); }
    else if (sample.state !== 'unloaded') voicesOf().unload(sample.key);
  };
  // The loading state of several samples together, FMOD's: any error, else all loaded, else any loading, else unloaded.
  const samplesState = keys => {
    const states = keys.map(k => sampleOf(k).state);
    return states.includes('error') ? 'error' : states.every(st => st === 'loaded') ? 'loaded' : states.includes('loading') ? 'loading' : 'unloaded';
  };
  // Several at one priority, or each at its own (`priority` a function of the key).
  // Requested most urgent first: natively there is no slot limit, and miniaudio's job thread decodes in request order.
  /** @type {(keys: string[], priority?: number | ((key: string) => number)) => Promise<OxySoundLoadingState>} */
  const loadSamples = (keys, priority = kSoundNow) => {
    const of = typeof priority === 'function' ? priority : () => priority;
    /** @type {[string, number, number][]} */
    const order = keys.map((k, i) => [k, of(k), i]);
    order.sort((a, b) => b[1] - a[1] || a[2] - b[2]);
    return Promise.all(order.map(([k, p]) => loadSample(k, p))).then(() => samplesState(keys));
  };
  // A one-shot whose sound arrives later than this after start() is dropped: a late click is worse than none.
  const kLateOneShotMs = 250;
  const soundNow = () => c('oxy_sim_time_ms', 'number', [], []);
  const busPaused = bus => { for (let b = bus; b; b = b.parent) if (b.paused) return true; return false; };
  const busWithin = (bus, root) => { for (let b = bus; b; b = b.parent) if (b === root) return true; return false; };
  const getBus = path => {
    if (typeof path !== 'string' || !path.startsWith('bus:/')) throw new Error(`oxy.sound: a bus path starts with 'bus:/', got ${JSON.stringify(path)}`);
    const clean = path.replace(/\/+$/, '') || 'bus:';
    const key = clean === 'bus:' ? 'bus:/' : clean;
    let bus = soundBuses.get(key);
    if (bus) return bus;
    const cut = key.lastIndexOf('/');
    const parent = key === 'bus:/' ? null : getBus(cut > 'bus:'.length ? key.slice(0, cut) : 'bus:/'); // 'bus:/SFX/UI' -> 'bus:/SFX' -> 'bus:/'
    const id = parent ? voicesOf().bus(parent.id) : 0;
    let volume = 1, muted = false;
    const refresh = () => voicesOf().busVolume(id, muted ? 0 : volume);
    /** @type {OxySoundBus} */
    const pub = {
      getPath: () => key,
      setVolume(v) { if (!(v >= 0)) throw new Error('bus volume must be >= 0'); volume = v; refresh(); return pub; },
      getVolume: () => volume,
      setMute(on) { muted = !!on; refresh(); return pub; },
      getMute: () => muted,
      setPaused(on) { bus.paused = !!on; for (const i of soundInstances) if (busWithin(i.bus, bus)) i.applyPause(); return pub; },
      getPaused: () => bus.paused,
      stopAllEvents(mode = 'fadeout') { for (const i of [...soundInstances]) if (busWithin(i.bus, bus)) i.pub.stop(mode); return pub; },
    };
    bus = {id, parent, paused: false, pub};
    soundBuses.set(key, bus);
    return bus;
  };
  const stopMode = mode => {
    if (mode !== 'fadeout' && mode !== 'immediate') throw new Error(`stop mode is 'fadeout' or 'immediate', got ${JSON.stringify(mode)}`);
    return mode;
  };
  class SoundInstanceImpl {
    constructor(desc) {
      this.desc = desc; this.bus = desc.bus; this.voice = 0;
      /** @type {OxySoundPlaybackState} */
      this.state = 'stopped';
      this.volume = 1; this.pitch = 1; this.paused = false; this.released = false;
      this.startedAt = 0; this.rollVolume = 1; this.rollPitch = 1;
      this.key = ''; this.requestedAt = 0; // the sound it waits for while 'starting'
      /** @type {Map<string, number>} */
      this.params = new Map();
      for (const [name, p] of Object.entries(desc.data.parameters ?? {})) if (!p.global) this.params.set(name, p.default ?? 0);
      const self = this;
      /** @type {OxySoundInstance} */
      this.pub = {
        start() { self.start(); return this; },
        stop(mode = 'fadeout') { self.stop(stopMode(mode)); return this; },
        release() { self.released = true; if (!self.voice && !self.key) self.drop(); },
        isValid: () => !(self.released && !self.voice && !self.key),
        getPlaybackState: () => self.state,
        setVolume(v) { if (!(v >= 0)) throw new Error('volume must be >= 0'); self.volume = v; self.apply(); return this; },
        getVolume: () => self.volume,
        setPitch(v) { if (!(v > 0)) throw new Error('pitch must be > 0'); self.pitch = v; self.apply(); return this; },
        getPitch: () => self.pitch,
        setPaused(on) { self.paused = !!on; self.applyPause(); return this; },
        getPaused: () => self.paused,
        setParameterByName(name, value) {
          const p = desc.data.parameters?.[name];
          if (!p) throw new Error(`event '${desc.path}' has no parameter '${name}'`);
          if (p.global) throw new Error(`'${name}' is global: oxy.sound.setParameterByName`);
          if (!Number.isFinite(value)) throw new Error(`parameter '${name}' needs a finite number`);
          self.params.set(name, value); self.apply(); return this;
        },
        getParameterByName(name) {
          const p = desc.data.parameters?.[name];
          if (!p) throw new Error(`event '${desc.path}' has no parameter '${name}'`);
          return p.global ? soundGlobals.get(name) ?? p.default ?? 0 : self.params.get(name);
        },
        getDescription: () => desc.pub,
      };
    }
    automation(target) {
      let k = 1;
      for (const [name, p] of Object.entries(this.desc.data.parameters ?? {}))
        if (p[target]) k *= curve(p[target], p.global ? soundGlobals.get(name) ?? p.default ?? 0 : this.params.get(name));
      return k;
    }
    gain() { return this.volume * this.rollVolume * this.automation('volume'); }
    rate() { return this.pitch * this.rollPitch * this.automation('pitch'); }
    apply() { if (this.voice) voicesOf().set(this.voice, this.gain(), this.rate(), 0); }
    applyPause() { if (this.voice) voicesOf().pause(this.voice, this.paused || busPaused(this.bus)); }
    start() {
      if (this.released) throw new Error(`event instance '${this.desc.path}' was released`);
      const {data} = this.desc;
      if (this.voice) this.end(); // a playing instance restarts
      this.unwait();
      const active = [...this.desc.instances].filter(i => i.voice || i.key).sort((a, b) => a.startedAt - b.startedAt);
      if (data.max > 0 && active.length >= data.max) {
        if (data.steal === 'none') return;
        active[0].voice ? active[0].end() : active[0].sampleSettled('error');
      }
      this.rollVolume = rangeValue(data.volume, 1);
      this.rollPitch = rangeValue(data.pitch, 1);
      this.startedAt = ++soundClock;
      this.key = this.desc.pick();
      const sample = sampleOf(this.key);
      if (sample.state === 'loaded') { this.launch(); return; }
      if (sample.state === 'error') { this.key = ''; return; }
      // Not here yet: wait for it ('starting'), loading it now if nothing asked for it before (FMOD's on-demand load).
      this.state = 'starting';
      this.requestedAt = soundNow();
      sample.waiting.add(this);
      soundInstances.add(this);
      loadSample(this.key);
    }
    launch() {
      const {data} = this.desc, voices = voicesOf(), key = this.key;
      this.key = '';
      this.voice = voices.start(key, this.bus.id, !!data.loop, this.gain(), this.rate(), data.fadeIn ?? 0);
      if (!this.voice) { console.warn(`oxy.sound: '${this.desc.path}' not started: ${voices.error().message}`); this.settle(); return; }
      this.state = 'playing';
      soundInstances.add(this);
      if (this.paused || busPaused(this.bus)) this.applyPause();
    }
    // Its sound settled while it was 'starting': play it, unless it failed or a one-shot would now be too late.
    sampleSettled(state) {
      this.unwait();
      if (state === 'loaded' && (this.desc.data.loop || soundNow() - this.requestedAt <= kLateOneShotMs)) this.launch();
      else this.settle();
    }
    unwait() { if (this.key) { sampleOf(this.key).waiting.delete(this); } }
    settle() { this.key = ''; this.state = 'stopped'; if (this.released) this.drop(); }
    stop(mode) {
      if (this.key) { this.unwait(); this.settle(); return; } // still 'starting': it never plays
      if (!this.voice) return;
      const fade = mode === 'immediate' ? 0 : this.desc.data.fadeOut ?? 0;
      voicesOf().stop(this.voice, fade);
      if (fade > 0) this.state = 'stopping'; else this.end();
    }
    end() { // the voice is over: free it, and the instance with it once released
      voicesOf().release(this.voice);
      this.voice = 0; this.state = 'stopped';
      if (this.released) this.drop();
    }
    drop() { soundInstances.delete(this); this.desc.instances.delete(this); }
  }
  let soundClock = 0;
  const soundPump = () => {
    if (!soundBackend) return;
    soundBackend.poll();
    for (const i of [...soundInstances]) if (i.voice && !soundBackend.playing(i.voice)) i.end();
  };
  const describeEvent = (path, data, bank, base) => {
    const sounds = (Array.isArray(data.sound) ? data.sound : [data.sound]).map(f => {
      if (typeof f !== 'string' || !f) throw new Error(`event '${path}': 'sound' must be a file name or a list of them`);
      return base + f;
    });
    const pickMode = data.pick ?? 'shuffle';
    if (!['random', 'shuffle', 'sequence'].includes(pickMode)) throw new Error(`event '${path}': pick is random, shuffle or sequence`);
    const priority = typeof data.priority === 'number' ? data.priority : kSoundPriority[data.priority ?? 'normal'];
    if (!Number.isFinite(priority)) throw new Error(`event '${path}': priority is 'high', 'normal', 'low' or a number`);
    let last = -1;
    const desc = {path, data, bank, sounds, priority, bus: getBus(data.bus ?? 'bus:/'), instances: new Set(),
      pick() {
        if (sounds.length === 1) return sounds[0];
        // While some variations are still loading, choose among the ones that are here.
        const ready = sounds.filter(k => sampleOf(k).state === 'loaded');
        if (ready.length && ready.length < sounds.length) return ready[Math.floor(soundRandom() * ready.length)];
        if (pickMode === 'sequence') last = (last + 1) % sounds.length;
        else if (pickMode === 'random') last = Math.floor(soundRandom() * sounds.length);
        else { const k = Math.floor(soundRandom() * (sounds.length - 1)); last = last < 0 ? k : k >= last ? k + 1 : k; }
        return sounds[last];
      },
      /** @type {OxySoundEvent} */
      pub: {
        getPath: () => path,
        createInstance() { const i = new SoundInstanceImpl(desc); desc.instances.add(i); return i.pub; },
        isOneshot: () => !data.loop,
        getLength: () => sampleOf(sounds[0]).state === 'loaded' ? voicesOf().length(sounds[0]) : 0,
        getInstanceCount: () => desc.instances.size,
        releaseAllInstances() { for (const i of [...desc.instances]) i.pub.release(); },
        loadSampleData: () => loadSamples(sounds),
        getSampleLoadingState: () => samplesState(sounds),
      },
    };
    return desc;
  };
  const readText = async url => {
    if (module.files) { stage(url); return c('oxy_asset_staged_text', 'string', [], []); }
    return new TextDecoder().decode(/** @type {Uint8Array} */ (await fetchBytes(url)));
  };
  /** @type {OxySound} */
  const sound = {
    async loadBank(url, options = {}) {
      if (soundBanks.has(url)) return soundBanks.get(url).pub;
      voicesOf();
      let data;
      try { data = JSON.parse(await readText(url)); } catch (e) { throw new Error(`oxy.sound.loadBank('${url}'): ${e.message}`); }
      if (!data || typeof data.events !== 'object') throw new Error(`oxy.sound.loadBank('${url}'): a bank needs an 'events' object`);
      const base = url.slice(0, url.lastIndexOf('/') + 1);
      for (const path of Object.keys(data.events)) {
        if (!path.startsWith('event:/')) throw new Error(`oxy.sound.loadBank('${url}'): event paths start with 'event:/', got '${path}'`);
        if (soundEvents.has(path)) throw new Error(`oxy.sound.loadBank('${url}'): '${path}' is already in ${soundEvents.get(path).bank.path}`);
      }
      for (const [path, b] of Object.entries(data.buses ?? {})) if (b.volume !== undefined) getBus(path).pub.setVolume(b.volume);
      for (const [name, p] of Object.entries(data.parameters ?? {})) if (!soundGlobals.has(name)) soundGlobals.set(name, p.default ?? 0);
      const bank = {path: url, events: [], keys: new Set(), pub: null};
      const descs = Object.entries(data.events).map(([path, e]) => describeEvent(path, e, bank, base));
      const keys = [...new Set(descs.flatMap(d => d.sounds))];
      for (const k of keys) sampleOf(k).banks.add(bank);
      for (const d of descs) { soundEvents.set(d.path, d); bank.events.push(d); }
      // A sound shared by several events loads at the most urgent one's priority.
      const keyPriority = new Map();
      for (const d of descs) for (const k of d.sounds) keyPriority.set(k, Math.max(keyPriority.get(k) ?? -Infinity, d.priority));
      bank.keys = new Set(keys);
      /** @type {OxySoundBank} */
      bank.pub = {
        path: url,
        getEventPaths: () => bank.events.map(d => d.path),
        loadSampleData: () => loadSamples([...bank.keys], k => keyPriority.get(k)),
        getSampleLoadingState: () => samplesState([...bank.keys]),
        unload() {
          if (soundBanks.get(url) !== bank) return;
          for (const d of bank.events) {
            for (const i of [...d.instances]) { i.released = true; i.unwait(); if (i.voice) i.end(); else i.settle(); }
            soundEvents.delete(d.path);
          }
          for (const k of bank.keys) {
            const sample = sampleOf(k);
            sample.banks.delete(bank);
            if (!sample.banks.size) dropSample(sample);
          }
          soundBanks.delete(url);
        },
      };
      soundBanks.set(url, bank);
      if (options.loadSampleData !== false) bank.pub.loadSampleData(); // in the background: loadBank does not wait for it
      return bank.pub;
    },
    getEvent(path) {
      const d = soundEvents.get(path);
      if (!d) throw new Error(`oxy.sound: no loaded bank has '${path}'`);
      return d.pub;
    },
    getBus: path => getBus(path).pub,
    setParameterByName(name, value) {
      if (!Number.isFinite(value)) throw new Error(`global parameter '${name}' needs a finite number`);
      soundGlobals.set(name, value);
      for (const i of soundInstances) i.apply();
      return this;
    },
    getParameterByName: name => soundGlobals.get(name) ?? 0,
    play(path, options = {}) {
      const i = sound.getEvent(path).createInstance();
      if (options.volume !== undefined) i.setVolume(options.volume);
      if (options.pitch !== undefined) i.setPitch(options.pitch);
      for (const [name, value] of Object.entries(options.parameters ?? {})) i.setParameterByName(name, value);
      i.start(); i.release();
      return i;
    },
    get available() { voicesOf(); return soundStatus === 1; },
  };

  // Time controls. C++ owns the loop and runs it by default; pause() freezes it, advance(dtMs)
  // then renders exactly one frame of that (unscaled) dt without resuming, resume() goes back to
  // free-running at the current timeScale. NB: unlike wengine's Ticker.advance(elapsed) (the
  // wall-clock layer), advance() here is the raw deterministic step -- the Ticker.tick(dt) side.
  const call = (name, args = []) => c(name, 'number', args.map(() => 'number'), args);
  const speeds = {Digit1: 1/16, Digit2: 1/8, Digit3: 1/4, Digit4: 1/2, Digit5: 1, Digit6: 2, Digit7: 4, Digit8: 8, Digit9: 16};
  let badge = null, shortcutsOn = false, ready = null;
  const refreshBadge = () => {
    if (!badge) return;
    const paused = Boolean(call('oxy_is_paused')), scale = c('oxy_get_time_scale', 'number', [], []);
    badge.textContent = [paused && 'paused', scale !== 1 && `x${+scale.toPrecision(3)}`].filter(Boolean).join(' ');
    badge.style.display = badge.textContent ? 'block' : 'none';
  };
  const onKey = e => {
    const t = e.target;
    if (keyboardOn() || e.metaKey || e.ctrlKey || e.altKey || e.repeat || (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable))) return;
    const code = String(e.code).replace('Numpad', 'Digit');
    if (code === 'Digit0') api.paused ? api.resume() : api.pause();
    else if (code in speeds) api.timeScale = speeds[code]; // digits change speed only; they never unpause
  };
  // Pointer input. `x`/`y` are canvas DEVICE pixels; C++ converts to world units and hit-tests
  // (see oxy_pointer in src/app/web_main.cpp). input() wires a canvas' DOM pointer events to it and is a
  // no-op without a document, so the native host and headless smoke runs share this file unchanged.
  const pointerTypes = {pointerdown: 1, pointermove: 2, pointerup: 3};
  let inputTarget = null, inputHandler = null;
  const onCanvasLeave = () => { pendingLeave = true; };
  /** @type {Oxy} */
  const api = {
    scene: () => new Builder(), tween, events, keyboard, mouse, gamepad, sound, pty, clipboard,
    nativeSlot(options) {
      const {rigSymbol = 0, rows, fillSymbols = 0, stepTime = 1, seed, x = 0, y = 0, pitch = 0, symbols} = options;
      const refs = list => list.map(node => {
        if (!(node instanceof NodeRef) || node.scene !== activeScene) throw new Error('nativeSlot needs nodes from the mounted scene');
        return node;
      });
      const nodes = refs(options.nodes), rigs = refs(options.rigs ?? []), art = refs(options.art ?? []);
      if (options.motionOnly && (!options.path || art.length !== nodes.length)) throw new Error('nativeSlot motionOnly needs a path and one child sprite per carrier');
      if (!Number.isInteger(rows) || rows < 1 || rows > 71 || !Number.isInteger(fillSymbols) || fillSymbols < 0 || rows + fillSymbols >= 256 ||
          !Number.isFinite(stepTime) || stepTime <= 0 || ![x, y, pitch].every(Number.isFinite) || (rigs.length && rigs.length !== nodes.length))
        throw new Error('nativeSlot rejected rows, fillers, timing, geometry, or rig count');
      if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff || nodes.length !== rows + 1)
        throw new Error('nativeSlot needs an explicit uint32 seed and rows + 1 sprite nodes');
      const id = ok(c('oxy_slot_create', 'number', ['number','number','number','number','number','number','number','number'],
        [nodes[0]._id, rows, fillSymbols, stepTime, seed, x, y, pitch]), 'nativeSlot creation rejected');
      if (options.path) {
        if (!options.stops || options.stops.length !== rows + 2) throw new Error('nativeSlot curved path needs rows + 2 stops');
        ok(c('oxy_slot_path', 'number', ['number','string','string','number'], [id, options.path, options.stops.join(','), (options.bonus ? 1 : 0) | (options.motionOnly ? 2 : 0)]), 'nativeSlot path rejected');
      } else if (options.bonus) throw new Error('nativeSlot bonus needs a path');
      const command = (kind, values = []) => { ok(c('oxy_slot_command', 'number', ['number','number','string'], [id, kind, values.join(',')]), 'nativeSlot command rejected (overlap, invalid result, or stale scene)'); refresh(); };
      const number = (slot, field) => c('oxy_slot_number', 'number', ['number','number','number'], [id, slot, field]);
      for (const [key, def] of Object.entries(symbols)) {
        const symbol = Number(key);
        ok(c('oxy_slot_symbol', 'number', ['number','number','number','number','string'], [id, symbol, def.weight, def.run ?? 1, def.frame]), 'nativeSlot symbol rejected');
        if (def.blur) ok(c('oxy_slot_blur', 'number', ['number','number','string'], [id, symbol, def.blur]), 'nativeSlot blur frame rejected');
        for (const rig of refs(def.rigs ?? []))
          ok(c('oxy_slot_pool', 'number', ['number','number','number','number'], [id, symbol, rig._id, def.rigScale ?? 1]), 'nativeSlot rig pool rejected');
      }
      nodes.forEach((node, slot) => ok(c('oxy_slot_bind', 'number', ['number','number','number','number','number','number'],
        [id, slot, node._id, rigs[slot]?._id ?? 0, rigSymbol, art[slot]?._id ?? 0]), 'nativeSlot binding rejected'));
      const symbolIds = new Array(nodes.length).fill(0);
      let free = false, spinning = false, speed = options.speed ?? 1;
      const refresh = () => {
        for (let i = 0; i < symbolIds.length; i++) symbolIds[i] = number(i, 1);
        free = Boolean(number(0, 5)); spinning = Boolean(number(0, 6));
      };
      nodes[0].on('slotchanged', refresh);
      const setSpeed = value => { ok(c('oxy_slot_speed', 'number', ['number','number'], [id, value]), 'nativeSlot speed rejected'); speed = value; };
      setSpeed(speed);
      /** @param {number} kind @param {number[]} values @returns {Promise<void>} */
      const landing = (kind, values) => {
        let resolve = () => {};
        /** @type {Promise<void>} */
        const done = new Promise(r => { resolve = r; });
        const ended = () => { nodes[0].off('reelstopped', ended); resolve(); };
        nodes[0].on('reelstopped', ended);
        try { command(kind, values); } catch (e) { nodes[0].off('reelstopped', ended); throw e; }
        if (!number(0, 0)) ended();
        return done;
      };
      return {
        symbolIds,
        get useProgress() { return free; }, get isSpinning() { return spinning; },
        get speed() { return speed; }, set speed(value) { setSpeed(value); },
        reset: values => { command(0, values); }, start: () => { command(1); },
        stop: values => landing(2, values), respin: values => landing(3, values),
        clear: rows => { command(4, rows); },
        get animatedSymbols() {
          return nodes.map((_, slot) => ({symbolId: number(slot, 1),
            view: {x: number(slot, 2), y: number(slot, 3), alpha: number(slot, 4), visible: number(slot, 4) > 0}}));
        },
      };
    },
    // The mounted scene's node by name, for code that never saw the `build()` return value
    // (the same lookup `oxy.tween.*(name)` does internally).
    node: name => { if (!activeScene) throw new Error(`oxy.node('${name}'): no mounted scene`); return activeScene.node(name); },
    mounted: () => activeScene,
    pointer(type, x, y, pointerId = 0) {
      const code = pointerTypes[type] ?? type;
      if (!(code >= 1 && code <= 3)) throw new Error(`oxy.pointer: type must be one of ${Object.keys(pointerTypes).join(', ')}`);
      return Boolean(c('oxy_pointer', 'number', ['number','number','number','number'], [code, x, y, pointerId]));
    },
    // True at most once per actual keydown of `code` since the last read (edge-triggered, consumed here), from the same
    // keyboard stream as oxy.keyboard on both hosts. A press nobody reads waits for the next read or the scene's destroy().
    key(code) { return pressedKeys.delete(code); },
    wheel() { listenWheel(); return takeWheel(); },
    scrollArea: (viewport, content, options) => new ScrollArea(viewport, content, options),
    input(canvas = typeof document !== 'undefined' ? document.querySelector('canvas') : null) {
      if (canvas === inputTarget) return this; // already wired (startOxyScene does it; a scene's own call is harmless)
      if (inputTarget) {
        for (const type of Object.keys(pointerTypes)) inputTarget.removeEventListener(type, inputHandler);
        inputTarget.removeEventListener('pointerleave', onCanvasLeave);
        inputTarget = inputHandler = null;
      }
      if (!canvas || typeof canvas.addEventListener !== 'function') return this;
      inputTarget = canvas;
      canvas.addEventListener('pointerleave', onCanvasLeave);
      // CSS pixels -> the canvas backing buffer, the same ratio createOxyFit applied when sizing it.
      inputHandler = e => {
        const box = canvas.getBoundingClientRect();
        if (!box.width || !box.height) return;
        if (e.type === 'pointermove') pendingLeave = false; // back before the leave was handed out
        else soundUnlock(); // a press is a user gesture: the browser lets sound start
        // A drag keeps the pointer, as natively: its moves and its release still come here over the shell's HTML or past the
        // canvas (a mouse; touch is captured by the browser already). Throws for a pointer that is not down: nothing to keep.
        if (e.type === 'pointerdown') try { canvas.setPointerCapture?.(e.pointerId); } catch { /* not a live pointer */ }
        api.pointer(e.type, (e.clientX - box.left) * (canvas.width / box.width), (e.clientY - box.top) * (canvas.height / box.height), e.pointerId ?? 0);
      };
      for (const type of Object.keys(pointerTypes)) canvas.addEventListener(type, inputHandler);
      return this;
    },
    assets: {load: spec => loadAssets(spec), bitmapFont: registerBitmapFont,
      text: path => readText(path),
      async json(path) { try { return JSON.parse(await readText(path)); } catch (e) { throw new Error(`oxy.assets.json('${path}'): ${e.message}`); } }},
    view: {
      get width() { return c('oxy_canvas_width', 'number', [], []); },
      get height() { return c('oxy_canvas_height', 'number', [], []); },
      resize: viewSignals.resize.signal,
    },
    page: module.files || typeof document === 'undefined' ? null : {
      rect(selector) {
        const canvas = module.canvas || /** @type {HTMLCanvasElement | null} */ (document.querySelector('#canvas'));
        const element = document.querySelector(selector);
        if (!canvas || !element) return null;
        const c = canvas.getBoundingClientRect(), r = element.getBoundingClientRect();
        if (c.width <= 0 || c.height <= 0 || canvas.width <= 0 || canvas.height <= 0 || r.width <= 0 || r.height <= 0) return null;
        const sx = canvas.width / c.width, sy = canvas.height / c.height;
        return {x: (r.x - c.x) * sx, y: (r.y - c.y) * sy, width: r.width * sx, height: r.height * sy};
      },
      emit(type, detail) { window.dispatchEvent(new CustomEvent(type, {detail})); },
      note(text) { /** @type {any} */ (window).oxyPerfNote = text; },
    },
    filters: {list: () => filterDefs().map(d => ({name: d.name, uniforms: d.uniforms.map(u => ({...u}))}))},
    setSafeZone(width, height) {
      if (!(Number.isInteger(width) && width > 0 && Number.isInteger(height) && height > 0)) throw new Error(`oxy.setSafeZone needs positive integer width and height, got ${width}x${height}`);
      ok(c('oxy_set_safe_zone', 'number', ['number', 'number'], [width, height]), 'oxy.setSafeZone was refused');
      if (typeof document !== 'undefined') window.dispatchEvent(new CustomEvent('oxy-safe-zone', {detail: {width, height}}));
      return this;
    },
    // Wait in simulated milliseconds. Pumped even for scripts without an update() hook;
    // pause freezes the deadline, and a recorded dt sequence gives the same result.
    time(ms) {
      if (!Number.isFinite(ms) || ms < 0) throw new Error(`oxy.time needs finite milliseconds >= 0, got ${ms}`);
      if (ms === 0) return Promise.resolve();
      const at = c('oxy_sim_time_ms', 'number', [], []) + ms;
      return new Promise(resolve => timeWaits.push({at, resolve}));
    },
    // Resolves (with `oxy`) once the wasm runtime and the C++ scene host are both up. Idempotent,
    // and — unlike a one-shot 'ready' event — awaiting it AFTER the host came up is fine, so a
    // deferred/late-executing module can never miss the signal and leave a black canvas.
    // On the native QuickJS host the scene host is already running when scripts execute.
    init() {
      // `module.calledRun` gates the export call: before the glue finishes, _oxy_scene_ready is a
      // stub that aborts the module. `module.files` is the native QuickJS host, already running.
      // A runtime that never reports ready is said aloud once: most often oxy2_app.wasm is a stale cached copy that
      // does not match this oxy2.js (a host sending no Cache-Control), and the page would otherwise stay on its loader.
      return ready ??= new Promise(resolve => {
        const stuck = setTimeout(() => console.error(`oxy: the engine has not started in 10 s (runtime ${module.calledRun ? 'up, scene host not ready' : 'not up'}): `
          + 'a cached oxy2_app.wasm / oxy2_app.js older than oxy2.js? Reload bypassing the cache, or serve with Cache-Control: no-cache.'), 10000);
        (function poll() {
          if (module.files || (module.calledRun && module._oxy_scene_ready())) { clearTimeout(stuck); resolve(api); } else setTimeout(poll, 0);
        })();
      });
    },
    get paused() { return Boolean(call('oxy_is_paused')); },
    pause() { call('oxy_pause', [1]); refreshBadge(); return this; },
    resume() { call('oxy_pause', [0]); refreshBadge(); return this; },
    advance(dtMs = 1000 / 60) {
      if (!Number.isFinite(dtMs) || dtMs < 0) throw new Error(`oxy.advance: dtMs must be a finite number >= 0, got ${dtMs}`);
      ok(call('oxy_advance', [dtMs]), 'oxy.advance requires oxy.pause() first');
      return this;
    },
    get timeScale() { return c('oxy_get_time_scale', 'number', [], []); },
    set timeScale(v) {
      if (!Number.isFinite(v) || v <= 0) throw new Error(`oxy.timeScale must be a finite number > 0 (use pause() to stop), got ${v}`);
      ok(call('oxy_set_time_scale', [v]), 'oxy.timeScale rejected by the host');
      refreshBadge();
    },
    get simTime() { return c('oxy_sim_time_ms', 'number', [], []); }, // simulated ms since load
    // RGBA, top-down, canvas-sized. Call in the SAME task as advance() (see oxy_read_pixels in src/app/web_main.cpp).
    readPixels() {
      const w = call('oxy_canvas_width'), h = call('oxy_canvas_height'), ptr = c('oxy_read_pixels', 'number', [], []);
      ok(ptr && w && h, 'oxy.readPixels failed');
      const src = module.HEAPU8.subarray(ptr, ptr + w * h * 4), data = new Uint8Array(w * h * 4);
      for (let y = 0; y < h; y++) data.set(src.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4);
      return {width: w, height: h, data};
    },
    // 1-4 = 1/16x..1/2x, 5 = normal, 6-9 = 2x..16x, 0 = pause/unpause. Ignored with a modifier held
    // or inside a text field. Uses e.code, so keyboard layout doesn't matter.
    shortcuts(on = true) {
      if (on === shortcutsOn) return this;
      shortcutsOn = on;
      window[on ? 'addEventListener' : 'removeEventListener']('keydown', onKey, true);
      if (on && !badge && typeof document !== 'undefined') {
        badge = document.createElement('div');
        badge.style.cssText = 'position:fixed;top:8px;right:8px;padding:2px 8px;background:#000c;color:#fc0;font:12px monospace;display:none;pointer-events:none';
        document.body.appendChild(badge);
      }
      refreshBadge();
      return this;
    },
  };
  return api;
}
window.createOxySceneApi = createOxySceneApi;

// Keeps the canvas backing buffer matched to the canvas' CSS box -- the browser half of resize; the
// C++ half is oxy_resize (src/app/web_main.cpp) + StageFit (src/app/stage_fit.h). Same shape as
// wengine's Stage._resize() (src/lib/stage.ts):
//  - reads clientWidth/Height, and does nothing while either is 0 (no layout yet);
//  - device size = css * dpr, dpr capped at 2 (a dpr-3 phone would pay 9x the fragment work);
//  - skips a call whose css size AND dpr are unchanged (the window listener and the observer both
//    fire for one change, and a resize reallocates the framebuffers);
//  - listens to the window AND a ResizeObserver on the canvas: a reload fires no window 'resize', so
//    without the observer a canvas that had no layout at construction would never be corrected.
// `apply(deviceWidth, deviceHeight)` is what the page wires to Module._oxy_resize.
/**
 * @param {HTMLElement} canvas
 * @param {(deviceWidth: number, deviceHeight: number) => void} apply
 * @returns {OxyFit}
 */
function createOxyFit(canvas, apply, maxDpr = 2) {
  let lastW = 0, lastH = 0, lastDpr = 0, observer = null, alive = true;
  function fit() {
    if (!alive) return;
    const w = canvas.clientWidth | 0, h = canvas.clientHeight | 0;
    if (w === 0 || h === 0) return;
    // The device's ratio up to maxDpr, and never a buffer over the engine's 4096 a side (web_main.cpp kMaxCanvas).
    const r = Math.min(window.devicePixelRatio || 1, maxDpr, 4096 / w, 4096 / h);
    if (w === lastW && h === lastH && r === lastDpr) return;
    lastW = w; lastH = h; lastDpr = r;
    apply(Math.round(w * r), Math.round(h * r));
  }
  window.addEventListener('resize', fit);
  if (typeof ResizeObserver !== 'undefined') { observer = new ResizeObserver(fit); observer.observe(canvas); }
  fit();
  return {
    fit,
    destroy() {
      alive = false;
      window.removeEventListener('resize', fit);
      if (observer) { observer.disconnect(); observer = null; }
    },
  };
}
window.createOxyFit = createOxyFit;

// The axis-aligned rectangle inside the stage that avoids the HUD's occupied boxes and has the longest short side (where
// a roughly square slot is drawn biggest; a wide strip under the HUD's top would win on area alone), then the largest area.
function oxySlotZone(bounds, obstacles, symmetrical = false) {
  const boxes = obstacles.map(r => ({left: Math.max(bounds.left, r.left), right: Math.min(bounds.right, r.right),
    top: Math.max(bounds.top, r.top), bottom: Math.min(bounds.bottom, r.bottom)}))
    .filter(r => r.right > r.left && r.bottom > r.top);
  const xs = [...new Set([bounds.left, bounds.right, ...boxes.flatMap(r => [r.left, r.right])])].sort((a, b) => a - b);
  const center = (bounds.left + bounds.right) / 2;
  const spans = symmetrical
    ? [...new Set(xs.map(x => Math.abs(x - center)))].filter(radius => radius > 0).map(radius => [center - radius, center + radius])
    : xs.flatMap((left, i) => xs.slice(i + 1).map(right => [left, right]));
  let best = {left: symmetrical ? center : bounds.left, top: bounds.top, width: 0, height: 0};
  for (const [left, right] of spans) {
    const intervals = boxes.filter(r => r.left < right && r.right > left).sort((a, b) => a.top - b.top);
    let top = bounds.top;
    for (const r of [...intervals, {top: bounds.bottom, bottom: bounds.bottom}]) {
      const width = right - left, height = Math.max(0, r.top - top);
      const side = Math.min(width, height), bestSide = Math.min(best.width, best.height);
      if (side > bestSide || (side === bestSide && width * height > best.width * best.height)) best = {left, top, width, height};
      top = Math.max(top, r.bottom);
    }
  }
  return best;
}

// `?safezone`: show stage and UI-free slot rectangles without intercepting game input.
function createOxySafeZone(canvas, safe, slotSafe = null, slotSafeMax = null) {
  const [maxW, maxH] = slotSafeMax ? slotSafeMax.split('x').map(Number) : [Infinity, Infinity];
  let [width, height] = safe.split('x').map(Number);
  if (!(width > 0 && height > 0)) return;
  const outline = document.createElement('div');
  outline.className = 'oxy-safe-zone';
  outline.style.cssText = 'position:fixed;box-sizing:border-box;border:2px dashed #00ffff;z-index:2147482999;pointer-events:none';
  const label = document.createElement('span');
  label.textContent = `Safe zone ${width} × ${height}`;
  label.style.cssText = 'position:absolute;top:0;left:0;padding:3px 6px;background:#000c;color:#00ffff;font:12px monospace;white-space:nowrap';
  outline.appendChild(label);
  document.body.appendChild(outline);
  const slot = document.createElement('div');
  slot.className = 'oxy-slot-safe-zone';
  slot.style.cssText = 'position:fixed;box-sizing:border-box;border:2px dashed #ffcf40;z-index:2147482999;pointer-events:none';
  const slotLabel = document.createElement('span');
  slotLabel.style.cssText = 'position:absolute;bottom:0;left:0;padding:3px 6px;background:#000c;color:#ffcf40;font:12px monospace;white-space:nowrap';
  slot.appendChild(slotLabel);
  document.body.appendChild(slot);
  let fixedSlot = null;
  if (slotSafe) {
    const [slotWidth, slotHeight] = slotSafe.split('x').map(Number);
    if (slotWidth > 0 && slotHeight > 0) fixedSlot = {top: 0, width: slotWidth, height: slotHeight};
  }
  let measured = {}; // the HUD-free zone per HUD layout (desktop / mobile) at the safe zone, measured once each
  const fit = () => {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.min(rect.width / width, rect.height / height);
    Object.assign(outline.style, {
      left: `${rect.left + (rect.width - width * scale) / 2}px`,
      top: `${rect.top + (rect.height - height * scale) / 2}px`,
      width: `${width * scale}px`, height: `${height * scale}px`,
    });
    const hud = document.querySelector('.slot-shell__hud');
    slot.style.display = hud && scale > 0 ? 'block' : 'none';
    if (hud && scale > 0) {
      const left = rect.left + (rect.width - width * scale) / 2, top = rect.top + (rect.height - height * scale) / 2;
      const layout = hud.closest('.slot-shell').classList.contains('slot-shell--mobile') ? 'mobile' : 'desktop';
      let zoneSize = measured[layout];
      if (!zoneSize) {
        // Measure the HUD that is showing, laid out at this screen's safe zone (world units), off screen.
        const reference = /** @type {HTMLElement} */ (hud.closest('.slot-shell').cloneNode(false));
        Object.assign(reference.style, {position: 'fixed', inset: 'auto', left: '-100000px', top: '0',
          width: `${width}px`, height: `${height}px`, opacity: '0', pointerEvents: 'none'});
        reference.appendChild(hud.cloneNode(true));
        outline.appendChild(reference);
        const box = reference.getBoundingClientRect();
        const obstacles = [...reference.querySelectorAll('.slot-shell__at, .slot-shell__panel, .slot-shell__strip')]
          .filter(el => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden'; })
          .map(el => { const r = el.getBoundingClientRect(); return {left: r.left - box.left, right: r.right - box.left,
            top: r.top - box.top, bottom: r.bottom - box.top}; });
        zoneSize = measured[layout] = oxySlotZone({left: 0, top: 0, right: width, bottom: height}, obstacles, true);
        reference.remove();
      }
      // A game's fixed slot box is centred in the space the HUD leaves free.
      if (fixedSlot) zoneSize = {...fixedSlot, top: zoneSize.top + (zoneSize.height - fixedSlot.height) / 2};
      // slotSafeMax: shrunk about its centre to at most maxW x maxH device pixels (the canvas's own ratio).
      const ratio = canvas.width / rect.width || 1;
      const cap = Math.min(1, maxW / (zoneSize.width * scale * ratio), maxH / (zoneSize.height * scale * ratio));
      const zone = {left: left + (width - zoneSize.width * cap) * scale / 2, top: top + (zoneSize.top + zoneSize.height * (1 - cap) / 2) * scale,
        width: zoneSize.width * cap * scale, height: zoneSize.height * cap * scale};
      Object.assign(slot.style, {left: `${zone.left}px`, top: `${zone.top}px`, width: `${zone.width}px`, height: `${zone.height}px`});
      slotLabel.textContent = `Slot safe zone ${Math.round(zoneSize.width)} × ${Math.round(zoneSize.height)}` + (cap < 1 ? ` (capped: ${Math.round(zone.width * ratio)} × ${Math.round(zone.height * ratio)} device px)` : '');
    }
  };
  // oxy.setSafeZone: the outline and the HUD's free space are the new zone's.
  const zoneChanged = e => {
    ({width, height} = e.detail);
    label.textContent = `Safe zone ${width} × ${height}`;
    measured = {};
    fit();
  };
  window.addEventListener('oxy-safe-zone', zoneChanged);
  window.addEventListener('resize', fit);
  window.addEventListener('scroll', fit, true);
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
  observer?.observe(canvas);
  // The shell mounts asynchronously and changes HUD layout on rotation.
  const mutations = new MutationObserver(records => {
    if (records.some(r => !outline.contains(r.target) && !slot.contains(r.target))) fit();
  });
  mutations.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden']});
  fit();
  window.addEventListener('pagehide', () => {
    observer?.disconnect();
    mutations.disconnect();
    window.removeEventListener('oxy-safe-zone', zoneChanged);
    window.removeEventListener('resize', fit);
    window.removeEventListener('scroll', fit, true);
    outline.remove();
    slot.remove();
  }, {once: true});
}

// Where this file was loaded from: oxy2_app.js (and its wasm) are looked for beside it.
const oxy2ScriptUrl = typeof document !== 'undefined' && document.currentScript instanceof HTMLScriptElement ? document.currentScript.src : '';

// The prod build (tools/build_prod.mjs) renames every file under assets/ a scene can load to its content hash, x.png ->
// x.<hash>.png, and lists them in `oxyFiles` (path relative to oxy2.js -> [hash, bytes]). A listed URL is fetched by its
// hashed name (a query, kept, does not change which file), which a host may cache for good (a changed file is a new
// name), and its size is known before it arrives (the loading progress). The dev tree has no list: every URL is fetched
// as named.
/** @type {Map<string, {url: string, bytes: number}> | null} */
let oxyFileIndex = null;
/** @param {string} url @returns {string} */
const oxyHref = url => typeof location === 'undefined' ? url : new URL(url, location.href).href;
/** @param {string} url @returns {{url: string, bytes: number} | null} */
function oxyFile(url) {
  const list = /** @type {Record<string, [string, number]> | undefined} */ (/** @type {any} */ (globalThis).oxyFiles);
  if (!list || typeof location === 'undefined') return null;
  if (!oxyFileIndex) {
    const base = oxy2ScriptUrl || location.href;
    oxyFileIndex = new Map(Object.entries(list).map(([path, [hash, bytes]]) => {
      // The hash goes before the name's first dot (tools/build_prod.mjs names them so): x.astc.ktx2.gz -> x.<hash>.astc.ktx2.gz
      const dot = path.indexOf('.', path.lastIndexOf('/') + 1);
      return [new URL(path, base).href, {url: new URL(`${path.slice(0, dot)}.${hash}${path.slice(dot)}`, base).href, bytes}];
    }));
  }
  const at = new URL(url, location.href), query = at.search;
  at.search = ''; at.hash = '';
  const file = oxyFileIndex.get(at.href);
  return file && query ? {...file, url: file.url + query} : file ?? null;
}
// The prod build also writes ASTC and BC7 twins, x.png -> x.astc.ktx2.gz and x.bc7.ktx2.gz, beside the PNGs it compresses
// (and lists them): a PNG with a listed twin gets it as its `astc` / `bc7` variant without the scene naming it. A variant
// the scene names wins.
/** @template {{astc?: string, bc7?: string}} T @param {T} v @param {string} url @returns {T} */
function oxyWithTwin(v, url) {
  if (!/\.png$/.test(url)) return v;
  for (const field of /** @type {const} */ (['astc', 'bc7'])) {
    const twin = url.replace(/\.png$/, `.${field}.ktx2.gz`);
    if (!v[field] && oxyFile(twin)) v = {...v, [field]: twin};
  }
  return v;
}

// Fetches startOxyScene starts before the engine is up, from the scene module's `assets(params)` (the spec its build()
// hands oxy.assets.load), by absolute URL: oxy.assets.load takes each one once, so the files download while the wasm
// does. What build() never asked for is dropped with a warning once it is done (oxyDropEarly).
/** @type {Map<string, Promise<Uint8Array>>} */
const oxyEarly = new Map();
/** @param {string} url @returns {Promise<Uint8Array> | undefined} */
function oxyTakeEarly(url) {
  const href = oxyHref(url), early = oxyEarly.get(href);
  oxyEarly.delete(href);
  return early;
}
/** @param {string} what */
function oxyDropEarly(what) {
  if (oxyEarly.size) console.warn(`${what}: fetched early for assets(params) but never loaded: ${[...oxyEarly.keys()].join(', ')}`);
  oxyEarly.clear();
}
/**
 * Starts fetching every file an oxy.assets.load spec names, as oxy.assets.load would pick them: an image's ASTC, BC7 or
 * ETC2 variant where WebGL2 here has the extension (asked of a throwaway context: the engine's own does not exist yet; a
 * wrong guess only costs the fetch, the load fetches what it picks), else its PNG. Reports the bytes as `oxyloadprogress`
 * events on window ({loaded, total}) for the files whose size the prod build listed; none without a list.
 * @param {OxyAssetSpec} spec
 */
function oxyPrefetch(spec) {
  const {images = {}, atlases = {}, spine = {}, fonts = {}, vectors = {}} = spec ?? {};
  /** @type {Set<string> | null} */
  let extensions = null;
  // The same preference as oxy.assets.load's (kVariants in createOxySceneApi).
  const variants = /** @type {const} */ ([['astc', 'WEBGL_compressed_texture_astc'], ['bc7', 'EXT_texture_compression_bptc'],
    ['etc2', 'WEBGL_compressed_texture_etc']]);
  /** @param {any} v @param {string} url */
  const image = (v, url) => {
    v = oxyWithTwin(v, url);
    if (!variants.some(([field]) => v[field])) return url;
    if (!extensions) {
      const gl = document.createElement('canvas').getContext('webgl2');
      extensions = new Set(gl?.getSupportedExtensions() ?? []);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    }
    const found = variants.find(([field, ext]) => v[field] && extensions?.has(ext));
    return found ? v[found[0]] : url;
  };
  const urls = [
    ...Object.values(images).map(v => typeof v === 'string' ? image({url: v}, v) : image(v, v.url)),
    ...Object.values(atlases).flatMap(v => [image(v, v.image), v.json]),
    ...Object.values(spine).map(v => v.json),
    ...Object.values(fonts).map(v => 'slug' in v ? v.slug : v.json),
    ...Object.values(vectors).flatMap(v => [v.json,v.slug]),
  ];
  let loaded = 0, total = 0;
  const progress = () => window.dispatchEvent(new CustomEvent('oxyloadprogress', {detail: {loaded, total}}));
  for (const url of new Set(urls)) {
    const href = oxyHref(url);
    if (oxyEarly.has(href)) continue;
    const file = oxyFile(url), bytes = file?.bytes ?? 0;
    total += bytes;
    let counted = 0;
    const count = n => { n = Math.min(n, bytes); loaded += n - counted; counted = n; if (bytes) progress(); };
    // Low priority: the engine's wasm, requested later, comes first on a host's few connections.
    const early = fetch(file?.url ?? url, {priority: 'low'}).then(async res => {
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status} for ${file?.url ?? url}`);
      /** @type {Uint8Array[]} */
      const chunks = [];
      let got = 0;
      for (const reader = res.body.getReader(); ;) {
        const {done, value} = await reader.read();
        if (done) break;
        chunks.push(value); got += value.length; count(got);
      }
      const all = new Uint8Array(got);
      chunks.reduce((at, chunk) => { all.set(chunk, at); return at + chunk.length; }, 0);
      return all;
    }).finally(() => count(bytes));
    early.catch(() => {}); // a failed one is fetched again, and reported, by the load that wants it
    oxyEarly.set(href, early);
  }
  if (total) progress();
}

/**
 * Runs a scene module in this page: the whole browser host, so a page needs only oxy2.js and this call (oxy2_app.js
 * and oxy2_app.wasm are loaded from beside oxy2.js). The wasm is started as the plain JS scene host; build(params)
 * runs once the runtime is ready, update(dtMs) once per simulation step, dispose() on pagehide. Sets window.Module,
 * window.oxy, window.oxyFit (with `fit`) and, once build() is done, window.oxyScene.
 * @param {OxySceneOptions} [options]
 * @returns {Promise<any>} what build() returned (resolved), or null without a module or when it failed to load
 */
function startOxyScene(options = {}) {
  const query = new URLSearchParams(location.search);
  const params = options.params ? {...options.params} : Object.fromEntries(query);
  // Host entropy is a recorded startup input. Scenes own their seeded RNG; captures use a stable seed.
  if (params.hostSeed === undefined) params.hostSeed = query.has('capture') ? '1'
    : String(window.crypto.getRandomValues(new Uint32Array(1))[0]);
  const screens = options.screens;
  if (screens && !params.screen) {
    params.screen = window.innerHeight > window.innerWidth ? 'mobile' : 'desktop';
  }
  const safe = options.safe || (screens && (screens[params.screen] || Object.values(screens)[0]));
  const canvas = options.canvas || document.querySelector('canvas') || document.body.appendChild(document.createElement('canvas'));
  // The wasm draws into #canvas (src/app/web_main.cpp), whatever Module.canvas says.
  if (!canvas.id) canvas.id = 'canvas';
  else if (canvas.id !== 'canvas') console.error(`startOxyScene: the engine draws into #canvas, not #${canvas.id}`);
  const fit = options.fit !== false;
  if (fit) {
    // The window is the fixed box (inset: 0), not 100vw/100vh: on iOS 100vh is the height with the browser's bars
    // hidden, and the page would scroll under them. The page itself never scrolls or zooms.
    document.body.classList.toggle('fit', true);
    // Nor does a long press select it, call out iOS's menu or flash a tap highlight: the game is all canvas.
    const still = {userSelect: 'none', webkitUserSelect: 'none', webkitTouchCallout: 'none', webkitTapHighlightColor: 'transparent'};
    Object.assign(document.body.style, {margin: '0', padding: '0', overflow: 'hidden', position: 'fixed', inset: '0', overscrollBehavior: 'none', ...still});
    Object.assign(canvas.style, {display: 'block', position: 'fixed', inset: '0', width: '100%', height: '100%', touchAction: 'none', ...still});
    canvas.addEventListener('contextmenu', e => e.preventDefault());
  }
  // Keep the screen awake while the game is shown: the browser drops the lock whenever the page is hidden, so it is
  // taken again on every return (a request without a lock already held, failing quietly where it is unsupported).
  let wakeLock = null;
  const keepAwake = () => {
    if (document.hidden || (wakeLock && !wakeLock.released)) return;
    navigator.wakeLock?.request('screen').then(l => { wakeLock = l; }, () => {});
  };
  keepAwake();
  document.addEventListener('visibilitychange', keepAwake);
  /** @type {any} */
  const Module = {canvas, arguments: ['js_scene_api'].concat(safe ? ['--safe', safe] : [])};
  /** @type {any} */
  const page = window;
  page.Module = Module; // oxy2_app.js picks its settings up from the global Module
  // The façade only ccalls on use, so it exists before the runtime does: anything can hold `oxy` and await oxy.init().
  const api = page.oxy = createOxySceneApi(Module);
  // The engine is started only once the module has loaded, so build() runs in init()'s first callback, before anyone
  // else's: whoever awaits oxy.init() finds the scene built (or building, when build() is async). The engine's script
  // still downloads meanwhile (preload), and so does its wasm (Emscripten fetches it from beside the script, same-origin
  // credentials, which crossOrigin 'anonymous' matches).
  const engineUrl = options.engine || new URL('oxy2_app.js', oxy2ScriptUrl || location.href).href;
  for (const [href, as] of [[engineUrl, 'script'], [new URL('oxy2_app.wasm', engineUrl).href, 'fetch']]) {
    const preload = document.createElement('link');
    Object.assign(preload, {rel: 'preload', as, href}, as === 'fetch' ? {crossOrigin: 'anonymous'} : {});
    document.head.appendChild(preload);
  }
  let scene = null;
  const loading = options.module ? import(new URL(options.module, location.href).href) : Promise.resolve(null);
  loading.then(m => { scene = m; }, e => console.error(`scene module ${options.module} failed to load:`, e)).then(() => {
    // A scene that exports assets(params) -- the spec its build() loads -- has those files fetched from here on, while
    // the engine loads, instead of once build() runs.
    if (typeof scene?.assets === 'function') {
      try { oxyPrefetch(scene.assets(params)); } catch (e) { console.warn('scene assets(params) failed; its files load with build():', e); }
    }
    const engine = document.createElement('script');
    engine.src = engineUrl;
    document.body.appendChild(engine);
  });
  return api.init().then(oxy => {
    oxy.input(canvas); // pointer input is the engine's, as natively: scenes listen with node.on / oxy.mouse, never the DOM
    if (options.shortcuts !== false) oxy.shortcuts(true);
    if (fit) page.oxyFit = createOxyFit(canvas, (w, h) => Module._oxy_resize(w, h), options.maxDpr);
    if (query.has('safezone') && query.get('safezone') !== '0') createOxySafeZone(canvas, safe || '640x360', options.slotSafe, options.slotSafeMax);
    if (!scene) return null;
    const built = scene.build(params);
    // C++ calls this once per simulation step, before the step (sim_step in src/app/web_main.cpp); a throw removes the hook.
    if (typeof scene.update === 'function') Module.oxyUpdate = scene.update;
    if (typeof scene.dispose === 'function') window.addEventListener('pagehide', () => scene.dispose());
    // `?tweak`: the dev overlay (tweak/, built to tweak.js beside this file), loaded only when asked for.
    const tweak = () => { if (query.has('tweak')) import(new URL('tweak.js', oxy2ScriptUrl || location.href).href).then(m => m.startTweak(oxy, {safe: safe || '640x360'}), e => console.error('tweak.js failed to load:', e)); };
    if (!built || typeof built.then !== 'function') { oxyDropEarly(options.module); tweak(); return page.oxyScene = built; }
    return built.then(result => { oxyDropEarly(options.module); tweak(); return page.oxyScene = result; },
      e => { oxyDropEarly(options.module); console.error('scene build failed:', e); return null; });
  });
}
window.startOxyScene = startOxyScene;
