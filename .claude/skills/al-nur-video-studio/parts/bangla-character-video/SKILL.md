---
name: "bangla-character-video"
description: "Voice file + SRT diye Al NUR-er 21 ta nijer 2D character (video-kit) niye Bangladesh-setting-er 2-3 min video (MP4+SRT+thumbnail+publish pack) banano. Video-making-er kaje use koro."
---

# Bangla character video (Al NUR / Mr N Boy)

User: Bangla (Banglish) e lekhe, CSE student. Sob uttor simple Bangla, chhoto step. Kaj sesh hole file SendUserFile diye pathao; lamba kaje chhoto SendUserMessage diye progress dao. Ja korte parbe na/adha ache seta sotti kore bolo.

## Input / Output
- Input: ElevenLabs voice (MP3) + SRT. Format 9:16 (1080x1920) ba 16:9 (1920x1080) — ekbar jigges koro.
- Output: zip = MP4 + SRT + thumbnails + publish pack (al-nur-channel skill-er niyom: FB+YouTube title, description, tags, category, thumbnail).
- Style: Flat 2D, Neon Lime Dark; character-ra user-er nijer ankha 21 jon (E1-E4 boyosko, M1-M4 purush, B1-B5 chhele, G1 meye, W1-W7 nari), Bangladesh-er poribesh (poribar, gram, shohor, gari, gach, pushu, rasta, pukur, office, adalot, rail, bimanbondor).

## Kit (aage kaj dhoro)
User-er `video-kit.zip` dile: `unzip video-kit.zip && cd video-kit && bash restore.sh` (scripts -> /home/claude/scripts, library -> /home/claude/work). Kit na thakle original 29 screenshot theke library abar banano (README dekho). Kit-er README-e sob script-er kaj lekha ache.

## Character movement — user chai 'a to z manusher moto' (mathar theke paa porjonto)
Sob 21 jon: hanta, kotha bola (ThiK lip-sync), hasi, chokh polok, matha/ghar nara, hat nara, shash nawa.
- Mukh/chokh/bhuru: `genface.GenFace`; ThiK lip-sync `anim.audio_envelope/Syllables/mouth_for`; `Blinker`.
- Matha/shash/pa/hanta: `genbody.Body` (soft-warp, pa +-10 degree er beshi na).
- HAT: KOKHONO soft-warp diye na (pakhar moto nore, jama chhere). `actor.Actor` + `armrig2` (kandh-konui-kobji 3 tukro, nijer `hands/H##.png` hat-er shape), ishara `gestures.py` (rest, wave, explain, present, point, stop, belly). Hat shob somoy nore na — kotha-r tale tale purposeful ishara, bakita rest.
- Hanta: 3/4 view; hat dola shudhu `actor.WALK_RIG` set-e ThiK (B1-B5,G1,E1,E4,M3,W5); bakider hat shthir jotokkhon na tader 3/4 bahu kata hoy.
- Shob kichu bhalo hoyeche kina: gesture/swing contact-sheet (`gest_sheet.py`, `swing_sheet.py`) banate chokhe dekho, tarpor render. Test video: `demo_all2.py`.

## Kaj-er dhap
1. Voice+SRT theke scene/dialogue/speaker bhag koro (video-animation-director skill-er niyom).
2. Character, poribesh, shot thik koro; scene background (ekhon shudhu pukur-gram `scene.World`; baki poribesh baki).
3. Lip-sync + gesture timeline; frame render (2 process-e bhag kore, ffmpeg concat; ~1 sec/frame).
4. Caption: Bangla font PIL-e nei — Chrome/Playwright + Hind Siliguri ba ffmpeg drawtext.
5. QA: kichu frame dekho, tarpor MP4+SRT+thumb+publish pack zip.

## Sotorkota
- Kichu ber bar jigges koro na; user 'tumi buje thik koro' bolechhe. Tobe format (9:16/16:9) ekbar jigges.
- 'rm -rf *' dhoroner command chalaio na.