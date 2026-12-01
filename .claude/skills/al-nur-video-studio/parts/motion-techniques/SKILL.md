---
name: motion-techniques
description: Techniques learned from the most-starred open-source motion graphics projects on GitHub (Lottie, Motion, react-spring, Motion Canvas, mo·js, Theatre.js, tween.js, number-flow, Tegaki, morphicons, motion-primitives, css-doodle, lazy-line-painter, The Book of Shaders, FastNoiseLite, Remocn) translated into frame-driven Remotion code for the content-engine project at D:\claude folder. Use when building or polishing any motion graphics template or video there, or when the user asks for an effect "like" one of these libraries.
---

# Motion techniques from the top GitHub motion libraries

Remotion renders each frame on its own, so **every value must come from `useCurrentFrame()`**.
Most web libraries animate in real time (requestAnimationFrame, CSS transitions, physics
loops). Never drop them in directly. Either:
1. **Port the technique** (recreate the math frame by frame), which is the usual case, or
2. use a library **only if it accepts a time/progress value** (Lottie via `@remotion/lottie`,
   Rive via `@remotion/rive`, Tegaki via its `time` prop, Three.js via `@remotion/three`).

Check licences before copying code: MIT/Apache = fine with attribution in a comment; no licence
= learn the idea only, don't copy code.

## Technique → where it lives in the engine

| Learned from (stars) | Technique | How to do it in Remotion | Engine |
|---|---|---|---|
| **Lottie** (35.8k) | Play After Effects animations exported as JSON | `@remotion/lottie` with frame-synced playback | `LottieScene` |
| **Motion / Framer Motion** (35.6k) | Spring presets, layout "magic move", stagger children, exit before enter | `spring({frame, fps, config})`; stagger = `frame - i*delay`; magic move = interpolate box x/y/w/h between two layouts | everywhere |
| **react-three-fiber** (33.9k) | Declarative 3D scenes | `@remotion/three` `<ThreeCanvas>`; drive camera/mesh from frame | 3D templates |
| **react-spring** (29.3k) | Physical springs (mass, tension, friction), trails | Remotion `spring()` (damping/stiffness/mass); trail = each item follows the previous with a delay | `SPRING` presets |
| **p5.js** (24.4k) | Generative drawing, noise fields | SVG/canvas drawn per frame; noise from `@remotion/noise` (seeded) | `Particles`, `Patterns` |
| **Motion Canvas** (20.2k) | Code-first explainers: `waitUntil` cues, signals, tweening any property, LaTeX, code blocks | `<Sequence from>` per cue; props computed from frame; `Equation`, `CodeBlock` | explainer templates |
| **mo·js** (18.9k) | Burst, swirl, shape, stagger: emphasis "pops" | Particles on curved paths, shrink over life, shock ring | ✅ `ShapeBurst` |
| **Theatre.js** (13.1k) | Keyframe sequences edited visually | Keep keyframes as data (`[{frame, value, easing}]`) and interpolate; Remotion Studio props panel = the editor | `interpolate()` |
| **tween.js** (10.2k) | Classic easing families (Quad…Expo, Back, Elastic, Bounce) | `Easing.*` in Remotion; back = overshoot, elastic for playful | — |
| **number-flow** (7.8k) | Digits roll on reels, staggered from the right; separators slide | One reel per place value, translateY by digit | ✅ `RollingNumber` |
| **The Book of Shaders** (7.1k) | Fragment shaders: noise, gradients, patterns | `@remotion/three` shader material, `uTime = frame/fps` | `Tunnel3D` |
| **motion-primitives** (7.0k), **fancy** (3.3k) | Text effects: per-letter shimmer, blur-in, scramble, morphing text | Split by grapheme (keep Bangla conjuncts!), stagger opacity/blur/y per piece | `KineticText`, `ScrambleText`, `MaskReveal` |
| **css-doodle** (6.1k) | Grid-based generative patterns | Grid of cells, each cell's shape/rotation from a hash of (row, col, frame) | `Patterns` |
| **Tegaki** (3.4k) | Handwriting that draws itself stroke by stroke, any font, Bangla via harfbuzz | `TegakiRenderer time={seconds}` + harfbuzz shaper; delayRender until shaped | ✅ `Handwriting` |
| **morphicons** (3.2k) | Icon-to-icon morph with springs | Normalise both SVG paths to the same point count, interpolate points | `MorphShapes` |
| **lazy-line-painter** (2.0k) | SVG line draw | `strokeDasharray = length`, `strokeDashoffset = length*(1-t)`; `@remotion/paths` `evolvePath` | `LineDraw` |
| **FastNoiseLite** (3.6k) | Smooth organic noise | `@remotion/noise` `noise2D(seed, x, frame*k)` | wobble, boil |
| **Remocn** (1.9k) | Ready Remotion scenes/transitions | Read for ideas; copy only with its MIT notice | transitions |
| **Rive** | Interactive vector characters | `@remotion/rive` | `RiveScene` |

## Craft rules distilled from all of them

1. **Springs for things, easing for paint.** Objects that move or appear: spring (overshoot 3–15%).
   Colour, opacity, blur and lines: bezier easing, no overshoot.
2. **Stagger everything that comes in groups**, 2–4 frames apart (total stagger under ~0.5 s).
   Start from the side the eye is already on (number-flow: from the right; lists: from the top).
3. **Enter slower than exit.** Exits are 60–70% of the entry time.
4. **Three layers always:** primary action, secondary reaction (shadow, ring, particles), ambient
   life (drift, noise, glow pulse). A frozen background reads as "cheap".
5. **One focus at a time:** dim/blur what isn't the point (`motion-design` skill's 1/3 rule).
6. **Determinism:** no `Math.random()`, `Date.now()`, `setTimeout` for animation. Seeded hashes
   only. Async loading (fonts, wasm, images) goes behind `delayRender`/`continueRender`.
7. **Bangla text:** split by grapheme, never by UTF-16 code unit; for per-stroke effects use a
   shaper (harfbuzz) so conjuncts are drawn correctly.
8. **Fit, don't overflow:** compute text size from the content's width (`RollingNumber`), and
   test 9:16 and 16:9 stills before rendering a full video.

## Gotchas found while setting this up

- Libraries built with Emscripten (harfbuzzjs) reference Node built-ins: `remotion.config.ts`
  sets `resolve.fallback` for `module`, `fs`, `path`, `crypto` to `false`.
- Peer dependencies marked optional are not auto-installed (Tegaki needs `harfbuzzjs`).
- `faster-whisper` doesn't install on Python 3.15; use `@remotion/whisper-webgpu` or SRT timing.

Related skills: `motion-design` (timing/easing tables), `remotion-best-practices` (APIs),
`documentary-motion` (doc-style vocabulary), `diagram-explainer-style` (voiceover explainers).
