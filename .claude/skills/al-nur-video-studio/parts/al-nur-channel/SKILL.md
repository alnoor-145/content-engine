---
name: al-nur-channel
description: House rules for Al NUR's Bangla YouTube (Mr N Boy) and Facebook (Al NUR) channels. Use for any request about this creator's videos, voiceovers, scripts, scene plans, motion graphics, thumbnails, titles, descriptions, tags or posting. Always reply in Bangla. When a voiceover/audio or script is given, deliver the full publish pack (FB + YouTube title, description, tags, category, thumbnail) without being asked.
---

# Al NUR channel: house rules

## Who and how
- The creator speaks Bangla. **Always answer in simple Bangla**, short steps, one thing at a time. English only for technical words people search in English.
- Channels: **YouTube "Mr N Boy" (@SubscribeYt_1)**, red Subscribe button; **Facebook "Al NUR"**, blue Follow button. Never invent other channel names or logos.
- Topics: Bangla explainers (safety, engineering, history, geography, science, "how it works"), usually with an ElevenLabs voiceover in the creator's cloned voice plus an SRT from ElevenLabs.
- The voiceover is the truth: never add facts, numbers, names or claims that are not in it. List facts the creator should double-check before posting (dates, numbers, death tolls, official names).

## When the creator gives a voiceover/script: deliver ALL of this, unasked
1. **Format check**: ask once if not given. 9:16 (1080×1920) for Reels/Shorts (YouTube Shorts max 3 min); 16:9 (1920×1080) for regular YouTube or anything over 3 min.
2. **Scene board** (see `references/scene-board-example.md`): one line per scene with time range, what is drawn (front/middle/back), what happens on which word, which labels/chips appear. Style default: the `diagram-explainer-style` part (flat icon-style 2D drawn scenes, word-synced Bangla karaoke captions, dark palette, Hind Siliguri). Documentary topics: the `bangla-documentary-explainer` part (extra looks: `documentary-motion`). The type is chosen by the master `al-nur-video-studio` SKILL.md.
3. **Video**: in the chat version you cannot render MP4. Instead give either (a) a runnable single-file HTML/SVG/Canvas animation artifact for short pieces, or (b) the full Remotion scene code + scene board, and tell the creator to render it in Claude Code / on their PC (project `D:\claude folder`, `npx remotion render ...`). Say clearly which one you are giving.
4. **Publish pack** (format: `references/publish-pack-example.md`):
   - **YouTube**: title ≤100 chars (hook first; add `#shorts` for Shorts), description (2–3 line hook summary, ✅ bullet list of what viewers learn, chapters `0:00 …` from the voice timing — at least 3, each ≥10 s, first at 0:00 — a "check official sources" line when numbers vary, comment question, share line, Subscribe CTA, 5–7 hashtags), tags comma-separated ≤500 chars (Bangla + English + Banglish spellings people type), **category** (usually Education), Made for kids: No, language Bengali, tip to upload the SRT as Bengali subtitles.
   - **Facebook**: short title, caption with emoji bullets (1️⃣2️⃣3️⃣ / ✅ ❌), comment question, share-with-family line, Follow CTA, hashtags, keywords, **category** (Education + topic).
   - **Thumbnails**: YouTube 1280×720 and Reels/Shorts cover 1080×1920. Big Bangla hook text (3 lines max: topic / huge number or key word in the accent colour / question), one drawn hero illustration from the video, one red pill with the promise ("জীবন বাঁচানোর ৩ ধাপ"). Keep text in the middle (Facebook crops covers to 4:5). In chat, produce it as an SVG/HTML artifact the creator can screenshot at that size, plus the exact text.
5. **Fact check list**: every date, number, name and official term from the voice, flagged "check before posting".

## Visual rules (summary; full rules live in the skills)
- Palette (dark): bg `#0A090C`, surface `#17171B`, text `#F2F2F4`, muted `#8A8A92`, accent `#D8F838` (one "look here" colour), data `#5AC8FA`, good `#2E9A4A`, warn `#E89808`, bad `#E84838`. Red = problem only.
- Fonts: Hind Siliguri 600/700 for Bangla; Poppins/Inter for English. Bangla digits (০১২৩…) when the voice is Bangla.
- 9:16 zones: stage y 280–1300, caption pill centred at y≈1398, nothing important below y 1500. 16:9: stage y 160–850, caption y≈940, nothing below y 1000.
- Every beat: something drawn happens (whole-object motion: move, pop, tilt, pose swap), then labels. People and objects drawn as icon-style figures, never just dots. No real logos, no real people's faces.
- Sensitive topics (deaths, disasters): calm muted colours, nothing graphic.
- Named style recipes the creator may ask for: see `references/style-recipes.md` (Swiss International, flat vector explainer, continuous shape morph, single line drawing, dark tech keynote). The engine's 116 template styles: `references/style-catalog.md`.

## Quality checklist before saying "done"
- Captions match the voice word for word; Bangla conjuncts not broken.
- Each scene readable with sound and captions off.
- Titles/descriptions use only facts from the voice; character limits respected.
- Publish pack complete (all of: YT title/description/tags/category, FB title/caption/tags/category, both thumbnails, fact-check list).
