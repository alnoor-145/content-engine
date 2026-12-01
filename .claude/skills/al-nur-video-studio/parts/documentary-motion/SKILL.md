---
name: documentary-motion
description: Plan and build documentary-style motion graphics for YouTube and Facebook (history, true story, investigation, geography, "why X happened" videos) in the content-engine Remotion project at D:\claude folder. Use when the user asks for a documentary / doc-style / investigation / history video, newspaper or evidence-board looks, archival photo treatment, map-led storytelling, or "viral documentary motion graphics". Bangla voiceover friendly.
---

# Documentary motion graphics

Doc-style explainer videos earn watch time by **proving** things on screen: a map shows where,
a document shows the source, a photo shows the person, a number lands with weight. Every visual
answers "how do we know?". This skill turns a voiceover/script into that visual language using the
templates already in `D:\claude folder\src\templates`.

Work rules:
- The voiceover is the truth. Never invent facts, dates, quotes, numbers or headlines. If the
  script has no source document, show a generic "document" shape with the script's own words,
  never a fake newspaper masthead or a real outlet's logo.
- Use only the user's own photos/footage or public-domain/licensed archival material. If the user
  hasn't supplied photos, use drawn/illustrated stand-ins, not imitations of real photos.
- Don't copy a specific creator's look (their fonts, colour scheme, intros, brand). Use the
  techniques below, which are generic to the genre.
- Ask the aspect ratio if not given (9:16 Shorts/Reels vs 16:9 long-form).
- For Bangla voiceover + SRT timing, captions and the illustrated-scene style, combine with the
  `diagram-explainer-style` skill. For timing/easing craft use `motion-design`; for Remotion APIs use
  `remotion-best-practices`.

## 1. The doc visual vocabulary (and which template does it)

| # | Technique | What it proves / does | Engine template | Status |
|---|---|---|---|---|
| 1 | **Map fly-to** (globe → country → city) | *Where* it happened | `EarthZoom`, `MapTour`, `CountryProfile` | ✅ |
| 2 | **Route / movement on map** | Journeys, invasions, trade, storms | `MapRoute`, `MapSearch`, `StormTrack`, `MapArcs` | ✅ |
| 3 | **Region highlight** | "These countries / districts…" | `CountryHighlight`, `MapHeatmap` | ✅ |
| 4 | **Archival photo push-in (Ken Burns)** | *Who* / what it looked like | `PhotoFX` mode `kenburns` | ✅ |
| 5 | **2.5D photo parallax** | Makes a still feel filmed | `PhotoFX` mode `parallax` | ✅ (soft mask; for true cut-outs supply a separate foreground PNG) |
| 6 | **Old-print looks** (duotone, halftone) | Era, mood | `PhotoFX` `duotone` / `halftone` | ✅ |
| 7 | **Document highlight** (marker sweep over a quoted line) | *The source says so* | `HighlightText` (on paper) | 🔧 add paper/document skin |
| 8 | **Typewriter / terminal** | Dates, file names, case notes | `Typewriter`, `CodeBlock` | ✅ |
| 9 | **Timeline** | *When*, in order | `Timeline`, `ChapterBar` | ✅ |
| 10 | **Big number lands** | Scale, cost, deaths, population | `StatCounter`, `Pictogram`, `CountryCompare` | ✅ |
| 11 | **Data change over time** | Trends | `LineChart`, `BarChartRace`, `Bars3D` | ✅ |
| 12 | **Cause → effect chain** | *Why* it happened | `Flowchart`, `RoughSketch`, `LineDraw` | ✅ |
| 13 | **Match cut** between eras/objects | Visual rhyme, chapter jumps | `MatchCut` | ✅ |
| 14 | **Rotoscope / traced re-enactment** | Re-tell a moment without real footage | `Rotoscope`, `Flipbook` | ✅ |
| 15 | **Breaking-news lower band** | Present-day consequences | `NewsTicker`, `LowerThird` | ✅ |
| 16 | **Newspaper headline reveal** (clippings slide/spin in) | Public reaction at the time | `NewspaperReveal` | ✅ |
| 17 | **Evidence board** (pinned photos, string, tape, sticky notes, camera drifts between pins) | Connecting people/events | `EvidenceBoard` | ✅ |
| 18 | **Redaction reveal** (black bars wipe off a document) | Secrets, "what they hid" | `RedactedDoc` (mark hidden words `[[like this]]`) | ✅ |
| 19 | **Film-archive frame** (grain, gate weave, flicker, sprocket edges, date stamp) | "This is old footage" | `ArchiveFilm` | ✅ |
| 20 | **Paper collage cut-outs** (torn edges, drop shadows, stop-motion jitter) | Playful history | `PaperCutout`, `ClayScene` | 🔧 needs photo cut-out input |

When a 🗺️ technique is needed, build it as a new template in `src/templates/` following the
existing pattern (zod schema + component + `def()` entry in `registry.ts`, sizes from `useBase()`),
then add it to `research/STYLE_CATALOG.md`. Keep each one generic: no real publication names or
logos; text comes from props.

## 2. Structure that holds attention

| Part | Time (long-form / Short) | What's on screen |
|---|---|---|
| **Cold open / hook** | 0–15 s / 0–3 s | The most surprising image or number from the script, *before* context. Map zoom, big number, or redaction reveal. Motion graphics matter most here. |
| **Promise** | next 10 s / 2 s | One line of kinetic text stating the question the video answers. |
| **Setup** | | Map fly-to + timeline: where and when. |
| **Rising evidence** | | Alternate photo → document → data every 4–8 s (long) / 1.5–3 s (Short). Never two of the same in a row. |
| **Turn** | | Evidence board or cause→effect chain pulls it together. |
| **Payoff** | | The answer, as one strong visual (big number, final map state, match cut back to the open). |
| **Outro** | | The user's own channel end screen (`EndScreen` / `SubscribeCTA`). |

Pacing rules:
- Change *something* on screen at least every 3–4 s long-form, every 1–2 s in Shorts (new element,
  camera move, cut).
- Camera is always alive: slow push-in (scale 1.00 → 1.06 over a shot) on stills; drift on boards.
- One focal point per beat; dim (35%) and blur the rest when a document or number comes in.
- Open loops: show a redacted line, a pin with a "?" or a blurred photo early; resolve it later.

## 3. Look and feel defaults

- Palette: desaturated base (paper cream `#EFE6D2`, ink `#1E1B18`, archive sepia `#8C6A4A`), one
  alarm accent (red `#C8372D`) for the thing that matters, one cool data colour (`#3E7CB1`). Red
  means "the key fact / danger" and nothing else.
- Texture: paper grain + soft vignette on everything; film grain 3–6% on photos; no glossy UI.
- Type: a serif or slab for headlines/documents, a clean sans for labels, mono for dates/case IDs.
  Bangla: Hind Siliguri 600/700 (already loaded by the engine).
- Motion: documents and photos enter with weight (soft spring, small overshoot, a slight 1–3°
  rotation as if dropped on a table, then a shadow settles). Maps move with ease-in-out. Numbers
  count with ease-out and land on the spoken word.
- Sound (only if the user supplies files): paper slide, stamp hit, typewriter ticks, low drone.

## 4. Process

1. Read the voiceover/SRT (or script). List every place, date, person, number and source claim.
2. Assign each to a technique from §1 (place → map, date → timeline, number → stat, source →
   document, person → archival photo). Write a beat board:
   `time | spoken words | technique/template | props | focus`.
3. Check §2: hook in the first seconds, no repeated technique back to back, open loops resolved.
4. Build: one composition that sequences the templates (`<Series>`/`<Sequence>`), props from the
   beat board, timing from the voice (cue on the word's start − 0.08 s).
5. Render a few stills (`npx remotion still`) at key beats and check them, then a short section,
   then the full video. Verify: facts match the voiceover, no invented sources or logos, text
   inside safe areas, Bangla conjuncts intact.
6. Deliver the MP4 + a short note of which beats used illustrated stand-ins instead of real
   photos, and any facts in the script the user should double-check.
