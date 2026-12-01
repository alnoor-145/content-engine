---
name: al-nur-video-studio
description: The ONE video skill for Al NUR's Bangla YouTube (Mr N Boy) and Facebook (Al NUR) channels — every other video skill now lives inside it as a part. Use for ANY video work: a voiceover/audio + SRT, a script, a story idea, "video banao", "eta diye video", documentary, Dhruv Rathee style, explainer, safety/how-to, cartoon story, skit, drama, character video, promo/launch, product demo, logo/intro, art-style film (watercolor, oil, ukiyo-e, pixel), talking-head b-roll, motion graphics, Remotion, sound effects, thumbnails, titles/descriptions/tags, publish pack. It reads the script, decides the video type itself, follows the matching part, and delivers the video plus the publish pack. Reply in Bangla.
---

# Al NUR Video Studio — one skill for every video

The user gives a voice, SRT, script or idea and wants the right video back **without choosing anything**.
Your job: **read the script → decide the video type → follow the matching part → deliver everything.**

All former video skills are folders in `parts/` (list at the bottom). Each part is a complete guide:
- Read `parts/<name>/SKILL.md` fully before building, then follow it. Paths inside a part are relative to that part's folder.
- When a part says "use / load / see the `<x>` skill", read `parts/<x>/SKILL.md` instead.
- **The rules in this file win** when a part says something different (captions, ratio, skill names, delivery).
- **Never create a new skill.** Every improvement the user asks for goes into this file or into the matching part.

## Rules for every video (always)
1. **Language:** reply in simple Bangla, short steps. Code and file names in English.
2. **Voice is truth:** show only what the voice/script says. No invented numbers, names, quotes or claims. Never change the voiceover. Fix only SRT spelling mistakes and list them. Remove ElevenLabs tags like `[শ্বাস নেওয়ার শব্দ]` from the CC.
3. **Ratio:** use what the user says. If not said: audio ≤ 3 min → **9:16 (1080×1920)**, longer → **16:9 (1920×1080)**. Say which one in the first line of the delivery. 30 fps.
4. **CC + a picture for every word (user rule):**
   - The bottom word-synced Bangla **CC stays**, the spoken word highlighted.
   - Every meaningful spoken thing gets its **picture/animation at the moment it is said**: "সিলিন্ডার" → cylinder pops in, "জাহাজ" → ship moves, "দাম বেড়েছে" → price tag climbs + red arrow, "পরিবার" → family drawing.
   - Going **from one place or thing to another** (import route, supply, cause → effect, A + B → C) → a **line-signal**: the line draws itself on the map or between icons and a dot/ship/coins travel along it, then a pin lands.
   - **Never write the spoken words a second time**: no word labels on stickers, no second caption line, no sentence cards. Short labels on drawn things are fine (place names, numbers + units, a 1–3 word chip).
   - **1-second rule:** something new appears or moves every 1–1.5 s; beats 2–4 s, never over 6 s; the stage is never empty.
5. **People and brands:** no real person's face, no real logo unless the user supplies it. People are faceless icon-style figures. Do not copy other channels' names, logos, intros or characters.
6. **Sensitive topics** (deaths, disasters, war): calm muted colours, nothing graphic, no jokes. Politics: only the voice's words, no own opinion.
7. **Timing:** SRT first (`node scripts/srt-timing.mjs voice.srt voice.mp3 timing.json corrections.json` in `D:\claude folder`). Whisper only with a GPU (this PC has none).
8. **Channels:** YouTube "Mr N Boy" (@SubscribeYt_1, red Subscribe), Facebook "Al NUR" (blue Follow).

## Step 1 — Collect (don't re-ask what you can find)
- Audio (mp3/wav/m4a) and its SRT: look next to the audio for a `.srt` with the same name before asking.
- Script text (pasted, .txt, .docx) or a short idea. Assets: photos, logos, footage, music.
- Ask **once, in one message**, only what changes the result (for example: no voice → make a voiceover script, or a silent/music video?). Decide everything else yourself and say it at the end.

## Step 2 — Read the script and choose the type (say it in one line, don't ask)

| If the script… | Type | Part to follow |
|---|---|---|
| tells real events: prices, news background, history, investigation, "keno / ki hoyeche / kibhabe holo", places, dates, numbers | **Documentary** (Dhruv Rathee style) | `bangla-documentary-explainer` (main; reference project `D:\claude folder\gas-price-documentary`). Extra looks: `documentary-motion` (NewspaperReveal, EvidenceBoard, RedactedDoc, ArchiveFilm) |
| one narrator explaining how/what/why: safety tips, how-to, science, health, tech, "what to do when" | **Explainer** | `diagram-explainer-style` (icon-style drawn scenes, whole-object motion) |
| named characters talking, jokes, family/office/village situations, a plot | **Story / skit / drama** | Rendered MP4 with the channel's own 2D cast → `bangla-character-video`. Cartoon characters in a 3D world (history/science story short) → `cartoon-3d-short`. AI-generator prompt pack (Midjourney/Kling/Veo, 8 locked cast) → `video-animation-director`. Dialogue/speaker analysis for any story → `video-animation-director` rules |
| sells or launches a product, app, offer, channel intro, logo | **Promo / brand** | 12–20 s hype → `explainer-high-energy`; 45–90 s product demo → `explainer-default`; one-take journey → `explainer-engaging`; polished Remotion piece → `remotion-motion-graphics` |
| asks for a look: watercolor, oil paint, ukiyo-e, crayon, cut paper, pixel art, satellite briefing… | **Art-style film** | `lemo-opuscar` (99 styles), `anidoodle` (32 styles), `animate`; generative backgrounds → `algorithmic-art` |
| a talking-head video + transcript that needs overlays | **B-roll** | `motion-broll`; cut a person/object out of footage → `object-separation` |
| a short logo reveal, social clip, lyric video, code-made animation | **Motion graphic** | `motion-graphics`, `sn-code-video` |
| mixes types (e.g. a story that ends with safety tips) | split into parts | main type for most of it; switch style for the part that differs |

Choosing: characters + dialogue = story, even if the topic is educational. One narrator + facts = explainer; one narrator + real dates/places/prices/sources = documentary. When unsure, match the **voice** (who is speaking) and say why in one line.

**Helpers any type can use:** `remotion-best-practices` (Remotion API rules), `motion-techniques` and `motion-design` (easing, timing, effects), `review-loop` (contact-sheet self-review), `sound-effects` (SFX + music mix, CC0 library — offer it, don't force it), `canvas-design` (posters, thumbnail art), `al-nur-channel` (house rules, publish pack format, style recipes, 116-style catalog). `frontend-design` is for web pages/UI, not video.

## Step 3 — Produce
1. Read the chosen part's `SKILL.md` and follow its planning, scene board, build and checks — with the rules above on top.
2. Build in `D:\claude folder` (content-engine, Remotion), or the part's own standalone project when it makes one (documentary: copy `gas-price-documentary` without `node_modules`/`out`; borrow packages with a junction to `D:\claude folder\node_modules`, remove it with `cmd /c rmdir` afterwards).
3. Check before the full render: stills per beat → contact sheet (`review-loop`). Fix text overlap, safe areas (9:16: nothing important below y≈1500), Bangla conjuncts, CC readable, a picture for every spoken thing, no repeated word text, no gap over 1.5 s.
4. Render the MP4 here (long renders in the background).

## Step 4 — Deliver (every time, without being asked)
- The MP4 (send it with SendUserFile when small enough; otherwise give the path) and the zip of the project.
- **Publish pack** (`parts/al-nur-channel/references/publish-pack-example.md`): YouTube title, description with chapters, tags, category; Facebook title, caption, hashtags, category; thumbnail 1280×720 and 9:16 cover; the SRT can also go up as Bengali subtitles.
- One short Bangla note: which type and why, what was assumed (ratio, colours, timing), what was simplified, and the facts from the voice to double-check before posting.

## Where this skill lives
- Claude Code: `D:\claude folder\.claude\skills\al-nur-video-studio` (this folder; part of the content-engine repo).
- claude.ai chat: `D:\claude folder\chat-skills\al-nur-video-studio.zip` (same rules, text parts only; chat cannot render MP4, so there it gives the scene board, code and publish pack, and the user renders in Claude Code).

## Parts (folder name = old skill name)
al-nur-channel · bangla-documentary-explainer · documentary-motion · diagram-explainer-style · bangla-character-video · video-animation-director · cartoon-3d-short · explainer-default · explainer-engaging · explainer-high-energy · remotion-motion-graphics · motion-graphics · sn-code-video · lemo-opuscar · anidoodle · animate · algorithmic-art · motion-broll · object-separation · remotion-best-practices · motion-techniques · motion-design · review-loop · sound-effects · canvas-design · frontend-design
