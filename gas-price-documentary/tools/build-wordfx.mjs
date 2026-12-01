// শব্দ → মোশন: captions.json-এর প্রতিটা শব্দ keywords.json-এর সাথে মিলিয়ে src/wordfx.json বানায়।
// usage: node tools/build-wordfx.mjs
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(path.join(root, p), "utf8"));
const captions = read("src/captions.json");
const K = read("src/keywords.json");
const words = captions.flatMap((c) => c.words);
const clean = (w) => w.replace(/[।,?!;:"'“”]/g, "").trim();

const find = (w) => K.rules.find((r) => (r.match ?? []).includes(w) || (r.prefix ?? []).some((p) => w.startsWith(p)));
const events = [];
let lastPop = -99, lastIcon = "", lastIconAt = -99;
for (const x of words) {
  const w = clean(x.w);
  const at = +(x.s - 0.08).toFixed(2);
  const r = find(w);
  if (r) {
    const fx = [...(r.fx ?? ["pop"])];
    let pop = fx.includes("pop");
    let t = at;
    // no repeat of the same icon + same word within 2.5 s (same icon with a different word is fine: Propane → Butane)
    if (pop && `${r.icon}|${w}` === lastIcon && at - lastIconAt < 2.5) pop = false;
    // too close to the previous sticker: arrive a little later (up to 0.5 s) instead of being dropped
    if (pop && at - lastPop < K.minGap) {
      const later = +(lastPop + K.minGap).toFixed(2);
      if (later - at <= 0.5) t = later; else pop = false;
    }
    const out = fx.filter((f) => f !== "pop" || pop);
    if (out.length || r.mood) events.push({ at: t, word: w, icon: pop ? r.icon : undefined, tone: r.tone ?? "accent", fx: out, mood: r.mood });
    if (pop) { lastPop = t; lastIcon = `${r.icon}|${w}`; lastIconAt = t; }
    continue;
  }
  if (K.numbers.includes(w)) events.push({ at, word: w, fx: ["punch"] });
}
writeFileSync(path.join(root, "src/wordfx.json"), JSON.stringify(events, null, 1));
const n = (f) => events.filter((e) => e.fx.includes(f)).length;
console.log(`words ${words.length} · effects ${events.length} · stickers ${n("pop")} · punches ${n("punch")} · flashes ${n("flash") + n("flashGood")} · shakes ${n("shake")} · mood changes ${events.filter((e) => e.mood).length}`);
