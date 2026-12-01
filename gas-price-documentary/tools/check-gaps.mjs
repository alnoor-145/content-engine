// ১ সেকেন্ডের নিয়ম চেক: দৃশ্যের প্রতিটা ধাপ (scenes.json-এর at/…At সময়) + শব্দ-ইফেক্ট (wordfx.json) মিলিয়ে
// কোথাও MAX সেকেন্ডের বেশি "কিছু ঘটছে না" এমন ফাঁক আছে কিনা দেখায়। usage: node tools/check-gaps.mjs [max=1.5]
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX = Number(process.argv[2] ?? 1.5);
const { scenes, durationSeconds } = JSON.parse(readFileSync(path.join(root, "src/scenes.json"), "utf8"));
const fx = JSON.parse(readFileSync(path.join(root, "src/wordfx.json"), "utf8"));
const times = [];
const walk = (v, k = "") => {
  if (Array.isArray(v)) v.forEach((x) => walk(x, k));
  else if (v && typeof v === "object") Object.entries(v).forEach(([kk, vv]) => walk(vv, kk));
  else if (typeof v === "number" && (k === "at" || /At$/.test(k))) times.push(v);
};
scenes.forEach((s) => { times.push(s.start); walk(s.data); });
fx.forEach((e) => times.push(e.at));
const t = [...new Set(times.map((x) => +x.toFixed(2)))].sort((a, b) => a - b);
t.push(durationSeconds - 1);
const gaps = [];
for (let i = 1; i < t.length; i++) if (t[i] - t[i - 1] > MAX) gaps.push([t[i - 1], t[i]]);
const fmt = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
console.log(`events ${t.length} · average gap ${((t.at(-1) - t[0]) / (t.length - 1)).toFixed(2)}s · gaps over ${MAX}s: ${gaps.length}`);
gaps.forEach(([a, b]) => console.log(`  ${fmt(a)} → ${fmt(b)}  (${(b - a).toFixed(1)}s)`));
