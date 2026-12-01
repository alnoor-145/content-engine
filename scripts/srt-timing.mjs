// SRT → word timing (SRT-only mode of the diagram-explainer-style skill: no ASR available).
// Words get times spread inside their cue by grapheme length; cue edges come from the SRT.
// usage: node scripts/srt-timing.mjs <subs.srt> <audio.mp3> <out/timing.json>
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
const glen = (s) => [...seg.segment(s)].length;
const tc = (h, m, s, ms) => +h * 3600 + +m * 60 + +s + +ms.padEnd(3, "0") / 1000;

export function parseSrt(text) {
  const t = text.replace(/^﻿/, "").replace(/\r/g, "").trim();
  const cues = [];
  for (const block of t.split(/\n{2,}/)) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const i = lines.findIndex((l) => /-->/.test(l));
    if (i < 0) continue;
    const m = lines[i].match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
    if (!m) continue;
    // Drop HTML tags and ElevenLabs non-speech tags like "[শ্বাস নেওয়ার শব্দ]" (they are not spoken words).
    const txt = lines.slice(i + 1).join(" ").replace(/<[^>]+>/g, "").replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
    if (txt) cues.push({ s: tc(m[1], m[2], m[3], m[4]), e: tc(m[5], m[6], m[7], m[8]), text: txt });
  }
  cues.sort((a, b) => a.s - b.s);
  for (let k = 0; k < cues.length - 1; k++) if (cues[k].e > cues[k + 1].s) cues[k].e = cues[k + 1].s;
  return cues.filter((c) => c.e > c.s);
}

export function distributeWords(cues) {
  const words = [];
  cues.forEach((c, ci) => {
    const ws = c.text.split(" ").filter(Boolean);
    const total = ws.reduce((a, w) => a + glen(w), 0) || 1;
    let t = c.s;
    for (const w of ws) {
      const d = ((c.e - c.s) * glen(w)) / total;
      words.push({ w, s: +t.toFixed(3), e: +(t + d).toFixed(3), cue: ci + 1 });
      t += d;
    }
  });
  return words;
}

const [srtPath, audioPath, outPath, correctionsPath] = process.argv.slice(2);
const cues = parseSrt(readFileSync(srtPath, "utf8"));
// Optional SRT corrections (skill §9, tier "certain" only): [{ "from": "...", "to": "...", "why": "..." }]
if (correctionsPath) {
  const fixes = JSON.parse(readFileSync(correctionsPath, "utf8")).changes ?? [];
  for (const c of cues) for (const f of fixes) c.text = c.text.split(f.from).join(f.to);
}
const words = distributeWords(cues);
const duration = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", audioPath]).toString().trim();
const report = {
  audioSeconds: duration,
  lastCueEnd: cues.at(-1).e,
  firstCueStart: cues[0].s,
  gapAtEnd: +(duration - cues.at(-1).e).toFixed(3),
  maxGapBetweenCues: Math.max(...cues.slice(1).map((c, i) => +(c.s - cues[i].e).toFixed(3))),
  words: words.length,
  avgWordSeconds: +(words.reduce((a, w) => a + (w.e - w.s), 0) / words.length).toFixed(3),
  mode: "srt-only (no ASR: no NVIDIA GPU; faster-whisper unavailable on Python 3.15)",
};
writeFileSync(outPath, JSON.stringify({ duration, cues, words, report }, null, 1));
console.log(JSON.stringify(report, null, 1));
