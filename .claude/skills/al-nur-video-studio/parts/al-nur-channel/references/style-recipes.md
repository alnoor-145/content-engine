# Style recipes, prompt templates and reference links (saved 2026-11-26)

How to use: when asking for a video, name a recipe ("Style: Swiss International") or paste its
rules. Each recipe is written as numbers so the result is repeatable. The part
`parts/motion-graphics/SKILL.md` (inside the one `al-nur-video-studio` skill) covers the general workflow (ask once → storyboard →
build → contact sheet → render). In this repo the "build" step uses Remotion compositions instead
of a single `scene.html`; the determinism rules are the same (every frame a pure function of time).

## A. Five style recipes

### 1. Swiss International
| Rule | Value |
|---|---|
| Colours | off-white `#f5f2ea` bg, black `#111`, signal red `#e63323` on **one element per shot** |
| Type | one grotesk (Inter in this repo), two weights (400 / 800) |
| Grid | visible 12-column grid, 4% margins; every element snaps to it |
| Motion | snaps `cubic-bezier(.7,0,.2,1)`; lines draw at **linear** speed |
| Entrances / exits | wipes and clip reveals, never fades; exits are hard cuts on the beat |
| Never | overshoot, shadows, gradients |

### 2. Flat vector explainer
| Rule | Value |
|---|---|
| Colours | bg `#fdf6ec`, ink `#2b2d42`, accents `#ff6b35`, `#4ecdc4`, `#ffd23f` |
| Shapes | geometric; characters built from circles and rounded rectangles; no gradients |
| Motion | entrances overshoot `cubic-bezier(0.34,1.56,0.64,1)`, settle within 12 frames; groups stagger 3 frames |
| Scene change | a shape grows to fill the frame and becomes the next background; no crossfades |
| Fits | `diagram-explainer-style` skill, `Flowchart`, `ListReveal`, `Isometric` |

### 3. Continuous shape morph
| Rule | Value |
|---|---|
| Colours | dark field `#0d1b2a`; shapes `#f72585`, `#7209b7`, `#4cc9f0` |
| Structure | no cuts: each idea grows out of the previous shape through a readable in-between over 18–30 frames, then holds ≥ 1 s |
| Liquid | metaball blending so drops merge (SVG `feGaussianBlur` + `feColorMatrix` alpha threshold) |
| Camera | still; only shapes move |
| Fits | `MorphShapes`, `LiquidBlob` |

### 4. Single continuous line drawing
| Rule | Value |
|---|---|
| Colours | warm paper `#faf7f0`, ink `#1a1a1a`, one accent `#c1121f` |
| Line | one line, round caps, constant 4 px, never lifts; draws at a steady **linear ~800 px/s** |
| Flow | each picture becomes the next by continuing the line |
| Camera | pans to keep the pen tip in the middle third |
| Accent moment | one closed shape floods with the accent colour on a beat |
| Fits | `LineDraw`, `Handwriting` |

### 5. Dark tech keynote
| Rule | Value |
|---|---|
| Colours | near-black `#0a0a0a` stage + faint hairline grid; type `#f5f5f5`; secondary `#8b8b8b`; one accent `#ff5a1f` on a single element |
| Motion | slow long-tail easing `cubic-bezier(.16,1,.3,1)`, 30–45 frames per move |
| Reveals | soft light sweep, not fades |
| Hero number | one giant number at 30% of frame height counts up to its exact value |
| Never | lens flares, glow, particles |
| Fits | `RollingNumber`, `StatCounter`, `DeviceMockup` |

Note: recipes 1 and 5 forbid things some engine templates do by default (springs with
overshoot, glow, particles). When a recipe is chosen, its rules win over template defaults.

## B. Prompt templates (fill the [brackets])

1. **3D flythrough**: "Make a 3D flythrough of [place]. Length: [s]. Beats: establishing wide →
   push into the main area → one moment of life → pull out to reveal the world. Something happens in
   every shot. Pick one visual style and name it in one line. Music: licensed track at [BPM]; cuts
   and hits on the beat grid; ffmpeg muxes audio. Format [WxH], [fps]; text inside the middle 80%.
   Avoid: particle bursts, lens flares, neon glow, RGB split, glitch, bouncy easing everywhere,
   decorative gradients, text repeating the picture, dead time. Contact sheet (1 frame/s) before the
   final render. Show the storyboard with timestamps first and wait for OK."
2. **Release notes video**: "Turn these release notes into a [30]-second video: [notes]. Pick the 3
   changes users care about most; before/after in the UI, 6–8 s each. Open with the version number,
   close with how to update. Rebuild the UI with our colours [hex]. 1920×1080, 60 fps."
3. **Seamless hero loop**: "Make a [10]-second seamless loop as a website hero background. Last frame
   = first frame: drive all motion from sin/cos of (2π·t / [10]). Calm, slow, low contrast so text
   can sit on top. Colours: [palette]. 1920×1080, 30 fps." → in this repo: `GradientLoop`.
4. **Repo promo**: "Read [repo]'s README and code. 20-second promo: one-line pitch, install command
   typed in a terminal, the result it produces, star count [number]. Real terminal look, project's
   own name and colours. No made-up features or testimonials." → `Typewriter`, `CodeBlock`,
   `RollingNumber`.
5. **Paper explainer**: "Read [paper]. 60-second explainer for engineers: the problem, key idea as
   one diagram, how it works in 3 steps, main result with the real number, one limitation. Write
   ~150 words of narration first and time scenes to it. Whiteboard diagrams that build up. No
   number that is not in the paper." → `LineDraw`, `RoughSketch`, `Equation`, `Flowchart`.

## C. Reference links you shared → what covers them here

Mapped from each page's title/name (pages not studied frame by frame). These are other people's
designs: use them as inspiration for the *kind* of motion, build our own version, don't copy
their artwork or download their files.

| Reference | Kind of motion | Engine today | Gap |
|---|---|---|---|
| jitter.video · Round Logo: Ripple | logo with expanding ripple rings | ✅ `LogoRipple` | — |
| jitter.video · The Stack (testimonial) | stacked cards with quotes | ✅ `StackTestimonial` | — |
| jitter.video · Orbit Cards | cards orbiting a centre | ✅ `OrbitCards` | — |
| jitter.video · Countdown Bold | big bold countdown | ✅ `Countdown`, `SplitFlap` | — |
| jitter.video · Blur Swirl | blurred colour swirl | ✅ `BlurSwirl` | — |
| jitter.video · The Edit: Nested Images | zoom through images inside images | ✅ `ZoomChain` | — |
| jitter.video · The Track: Product Reveal | product reveal on a track | ✅ `ProductTrack` | — |
| jitter.video · Gradients Perspective Tunnel | tunnel of gradient frames | ✅ `Tunnel3D` | 🔧 flat gradient-frame tunnel |
| jitter.video · Kaleidoscope Intro Slide | mirrored kaleidoscope intro | ✅ `Kaleidoscope` | — |
| jitter.video · Before/After Split Mask | wipe between two images | ✅ `BeforeAfter` | — |
| jitter.video · Gradient Background Loop | procedural gradient loop | ✅ `GradientLoop` | — |
| motionvid.ai/templates | template gallery | — | browse for ideas |
| uppbeat.io · Cinematic film burns | light/film burn overlays (licensed asset) | ✅ `FilmBurn` (procedural, no stock asset) | — |
| dribbble · All bikes together | looping vehicle illustration | `StoryScene` vehicles, `Flipbook` | — |
| dribbble · Girl walks underwater | character walk loop, floating | `StoryScene` walking, `Flipbook` | — |
| dribbble · Walk cycle | classic walk cycle | `Flipbook` (your drawings), `StoryScene` | — |

## D. Skills installed in this project (now parts of `al-nur-video-studio`)

Since 2026-12-01 every skill below is a folder in `.claude/skills/al-nur-video-studio/parts/`, not a separate skill.

| Skill | Source | Use |
|---|---|---|
| `motion-graphics` | awesomeclaude.ai (your E:\SKILL.md) | general video-as-code workflow |
| `motion-broll`, `object-separation`, `sound-effects`, `explainer-default`, `explainer-engaging`, `explainer-high-energy` | motion-graphics-main.zip (MIT, Bart; SFX CC0) | B-roll for talking videos, cut out a subject (SAM 2, local), sound design, product explainers |
| `algorithmic-art`, `canvas-design`, `frontend-design` | Anthropic's public skills (your E:\SKILL (n).md) | generative art, posters/stills, distinctive visual direction |

Not installed: `academy-guide` (adds course links to answers; off-topic), `brand-guidelines` (Anthropic's own brand look), `claude-api` and `skill-creator` (already built in), `doc-coauthoring` and `internal-comms` (not for video). Missing helper files: `algorithmic-art` expects `templates/viewer.html`, `canvas-design` expects a `canvas-fonts/` folder; neither came with the single SKILL.md.

### Added 2026-11-26 (second batch, all read before install)

| Skill | Source | Use |
|---|---|---|
| `sn-code-video` | SenseNova (GitHub OpenSenseNova/SenseNova-Skills, MIT) — fetched from GitHub instead of running the skills-hub CLI | code-driven video workflow with capture, contact sheets, video/audio checks |
| `lemo-opuscar` | your lemo-opuscar-main.zip (LemoLab; code MIT, guides CC BY-NC; **films you make are yours, commercial use OK, no credit needed**) — library extracted to `C:\Users\alnoo\lemo-opuscar` | 99 film styles (watercolor, ukiyo-e, satellite briefing, …) |
| `anidoodle` | anidoodle-main.zip (Apache-2.0) | 32 code-drawn illustration/animation styles with engine |
| `animate` | animate-main.zip (MIT) | single-file canvas animations with synthesized score |
| `remotion-motion-graphics` | claude-remotion-skill-main.zip (MIT) — trigger line softened so it doesn't override this project's default explainer style | polished Remotion motion graphics |
| `review-loop` | claude-motion-main.zip (MIT) | render → contact sheet → critique → fix loop |

Not installed from that batch: `skills-main` (same Remotion skills already installed), `motion-graphics-main (2)` (identical copy), `remotion-main`, `hyperframes-main`, `Graphite-master`, `ant-motion-master`, `headroom-main`, `rtk-develop` (source code of apps/libraries, not video skills; RTK and Headroom are already set up), two more `motion-design` skills (name clash with the installed LottieFiles one; one is personal to another creator), `sound-design` and `web-sims` (need code outside the skill folder), `hyperframes-motion-reel` (needs the HyperFrames engine, a different renderer from this project's Remotion).