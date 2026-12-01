// Builds scenes.json + captions.json for the gas-price documentary from the word timing.
import { readFileSync, writeFileSync } from "node:fs";
const [timingPath, outDir] = process.argv.slice(2);
const T = JSON.parse(readFileSync(timingPath, "utf8"));
const words = T.words;
const w = (i) => +words[i].s.toFixed(2);
const TOTAL = +(T.duration + 1.0).toFixed(2);

const B = [
  [0, "HookCard", { kicker: "দুই মাস আগেও", big: { from: 0, to: 1585, prefix: "৳", at: w(8), dur: 2.0 }, sub: "১২ কেজি গ্যাস সিলিন্ডারের সরকারি দাম", subAt: w(3), icon: "cylinder" }],
  [16, "StatCounter", { kicker: "এই নভেম্বরে", kickerAt: w(16), from: 1585, to: 2060, prefix: "৳", at: w(22), dur: 1.0, sub: "সেই একই সিলিন্ডার", subAt: w(19), tone: "accent", icon: "cylinder" }],
  [26, "KineticText", { lines: [{ text: "মাত্র ২ মাসে", at: w(26) }, { text: "+৳৪৭৫", at: w(30), tone: "bad", big: true }] }],
  [33, "HookCard", { big: { text: "কিন্তু কেন?", at: w(33) }, sub: "টাকা আসলে যাচ্ছে কোথায়?", subAt: w(35), icon: "wallet" }],
  [41, "Outro", { mid: true, cardAt: w(41), followAt: w(45), subscribeAt: w(47) }],
  [50, "ChapterCard", { num: "০১", title: "রান্নার সিলিন্ডারে থাকে LPG", at: w(50), icon: "kitchen", flameAt: w(51) }],
  [55, "KineticText", { kicker: "এর দাম প্রতি মাসে ঠিক করে", kickerAt: w(55), lines: [{ text: "Bangladesh Energy", at: w(61) }, { text: "Regulatory Commission", at: w(63) }, { text: "সংক্ষেপে BERC", at: w(65), tone: "accent", big: true }] }],
  [67, "LineTrend", { title: "১২ কেজি সিলিন্ডারের সরকারি দাম", points: [{ label: "দুই মাস আগে", value: 1585, at: w(67) + 0.2 }, { label: "অক্টোবর", value: 1837, at: w(76), delta: "+৳২৫২", deltaAt: w(70) }, { label: "নভেম্বর", value: 2060, at: w(86), delta: "+৳২২৩", deltaAt: w(82) }] }],
  [89, "IconScene", { scene: "auto", label: "গাড়ির Autogas-ও", labelAt: w(89), chips: [{ text: "লিটার প্রতি ৳৯১.৯৫", at: w(94), tone: "accent" }] }],
  [98, "FlowDiagram", { mode: "merge", title: "LPG তৈরি হয়", nodes: [{ text: "Propane", at: w(103) }, { text: "Butane", at: w(105) }, { text: "LPG", at: w(100), tone: "accent" }] }],
  [107, "IconScene", { scene: "ship", label: "যা আসে বিদেশ থেকে জাহাজে করে", labelAt: w(108) }],
  [113, "ListReveal", { title: "BERC বলছে", titleAt: w(113), items: [{ text: "বিশ্ববাজারে Propane আর Butane-এর দাম বেড়েছে", at: w(115), icon: "up" }, { text: "বেড়েছে জাহাজ ভাড়াও", at: w(122), icon: "ship" }] }],
  [125, "MapZoom", {
    fit: [[44, 3], [96, 31]], highlight: ["Bangladesh"],
    route: [[50.6, 26.2], [53.5, 26.4], [56.3, 26.55], [57.6, 24.6], [60.5, 22.2], [66, 18.5], [72.5, 10.5], [78, 5.6], [82, 5.8], [86.5, 12.5], [90, 19.5], [91.7, 22.2]],
    routeAt: w(125), routeDur: 4.2, pulse: { lonlat: [56.3, 26.55], at: w(128) },
    labels: [{ text: "মধ্যপ্রাচ্য", lonlat: [50.5, 21.5], at: w(125), dx: 30, dy: 20 }, { text: "হরমুজ প্রণালী", lonlat: [56.3, 26.55], at: w(128), tone: "bad", dx: -20, dy: -70 }, { text: "বাংলাদেশ", lonlat: [90.3, 24.2], at: w(131), dx: 0, dy: -60 }],
    chip: { text: "আমদানির খরচ আরও বেড়েছে", at: w(131), tone: "bad" } }],
  [135, "QuoteCard", { kicker: "তবে", by: "জ্বালানি বিশেষজ্ঞদের কেউ কেউ বলছেন", byAt: w(136), quote: "জাহাজ ভাড়ার হিসাব ঠিকমতো যাচাই না করেই ব্যবসায়ীদের প্রস্তাব মেনে নেওয়া হয়", quoteAt: w(141), mark: { text: "যাচাই না করেই", at: w(145) } }],
  [153, "ChapterCard", { num: "০২", title: "পাইপলাইনের গ্যাসেও টান", sub: "শুধু সিলিন্ডার না", at: w(153), icon: "pipeline" }],
  [160, "BarCompare", { title: "দেশে প্রতিদিন গ্যাস (কোটি ঘনফুট)", titleAt: w(160), bars: [{ label: "দরকার", value: 380, valueText: "প্রায় ৩৮০", at: w(165), tone: "data" }, { label: "সরবরাহ", value: 270, valueText: "সর্বোচ্চ ২৭০-এর মতো", at: w(172), tone: "warn" }], gap: { text: "ঘাটতি", at: w(176) } }],
  [177, "IconScene", { scene: "rig", label: "নিজেদের গ্যাসক্ষেত্রের উৎপাদন", labelAt: w(177), shrinkAt: w(181), chips: [{ text: "প্রতি বছর কমছে", at: w(181), tone: "bad" }] }],
  [184, "KineticText", { kicker: "ঘাটতি মেটাতে আনতে হচ্ছে", kickerAt: w(184), lines: [{ text: "LNG", at: w(188), tone: "accent", big: true }, { text: "তরল করা প্রাকৃতিক গ্যাস", at: w(189) }] }],
  [194, "StatCounter", { kicker: "চুক্তির জাহাজ ঠিকমতো না আসায়", kickerAt: w(194), sub: "এ বছর জুলাই পর্যন্তই খোলা বাজার থেকে", subAt: w(199), from: 0, to: 38, suffix: "টি", unit: "কার্গো", at: w(206), dur: 1.4, note: { text: "অনেক বেশি দামে", at: w(210), tone: "bad" }, pictogram: { count: 38, at: w(206), dur: 1.4 } }],
  [213, "ChapterCard", { num: "০৩", title: "এখানেই আসল হিসাব", at: w(213), icon: "scale" }],
  [216, "SplitVS", { title: "প্রতি ইউনিট গ্যাস, গড়ে", titleAt: w(216), left: { label: "আনতে খরচ", value: "প্রায় ৳৫২", at: w(221), tone: "bad" }, right: { label: "বিক্রি", value: "প্রায় ৳২৩", at: w(227), tone: "data" } }],
  [233, "StatCounter", { kicker: "বাকিটা যাচ্ছে ভর্তুকিতে", kickerAt: w(233), from: 0, to: 50000, prefix: "৳", suffix: " কোটি", at: w(239), dur: 1.4, sub: "এই অর্থবছরে ছাড়াতে পারে", subAt: w(243), note: { text: "কর্মকর্তারা বলছেন", at: w(246), tone: "muted" }, tone: "bad", icon: "coins" }],
  [248, "BarCompare", { title: "গত অর্থবছরে খরচ", bars: [{ label: "দেশে গ্যাস খোঁজা", value: 1, valueText: "", at: w(254), tone: "data" }, { label: "LNG আমদানি", value: 51, valueText: "৫১ গুণ বেশি", at: w(258), tone: "bad" }] }],
  [265, "ListReveal", { title: "এর চাপ পড়ছে", titleAt: w(265), items: [{ text: "রান্নাঘরে", at: w(269), icon: "stove" }, { text: "যাতায়াতে", at: w(270), icon: "auto" }, { text: "কারখানায়", at: w(271), icon: "factory" }] }],
  [272, "IconScene", { scene: "pricecheck", label: "কেনার আগে BERC-এর নির্ধারিত দাম মিলিয়ে নিন", labelAt: w(273), checkAt: w(279) }],
  [281, "ListReveal", { title: "রান্নার সময়", titleAt: w(281), items: [{ text: "পাতিলে ঢাকনা দিন", at: w(283), icon: "pot" }, { text: "Pressure cooker ব্যবহার করুন", at: w(286), icon: "cooker" }], footer: { text: "এতে গ্যাস কম লাগে", at: w(290), tone: "good" } }],
  [294, "FlowDiagram", { mode: "loop", title: "এই চক্র কি থামবে?", titleAt: w(305), note: { text: "নিজেদের গ্যাস খোঁজায় জোর না দিলে", at: w(299) },
    nodes: [{ text: "LNG আমদানি", at: w(294) }, { text: "বেশি খরচ", at: w(294) + 0.4 }, { text: "ভর্তুকি", at: w(294) + 0.8 }, { text: "দাম বাড়ে", at: w(294) + 1.2, tone: "bad" }] }],
  [309, "Outro", { question: "আপনার এলাকায় এখন সিলিন্ডার কত টাকায় কিনছেন?", questionAt: w(309), chips: [{ text: "কমেন্টে লিখুন", at: w(316), icon: "💬" }, { text: "পরিবারের সবার সাথে শেয়ার করুন", at: w(318), icon: "↗" }], cardAt: w(324), followAt: w(328), subscribeAt: w(330) }],
];

const scenes = B.map(([wi, type, data], k) => {
  const start = k === 0 ? 0 : +(w(wi) - 0.15).toFixed(2);
  const next = B[k + 1];
  const end = next ? +(w(next[0]) - 0.15).toFixed(2) : TOTAL;
  return { id: `b${String(k + 1).padStart(2, "0")}`, type, start, end, data };
});

// captions (skill chunk rule: ≤3 words, ≤24 graphemes, break at punctuation / 0.45 s gaps)
const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
const glen = (s) => [...seg.segment(s)].length;
const chunks = []; let cur = [];
const flush = () => { if (cur.length) { chunks.push(cur); cur = []; } };
for (const x of words) {
  const chars = glen([...cur, x].map((y) => y.w).join(" "));
  if (cur.length && (cur.length >= 3 || chars > 24)) flush();
  if (cur.length && x.s - cur[cur.length - 1].e > 0.45) flush();
  cur.push({ w: x.w, s: x.s, e: x.e });
  if (/[।,?!;:—]$/.test(x.w)) flush();
}
flush();
const captions = chunks.map((c) => ({ words: c, start: c[0].s, end: c[c.length - 1].e }));

writeFileSync(`${outDir}/scenes.json`, JSON.stringify({ fps: 30, durationSeconds: TOTAL, scenes }, null, 1));
writeFileSync(`${outDir}/captions.json`, JSON.stringify(captions));
const lens = scenes.map((s) => +(s.end - s.start).toFixed(1));
console.log(`scenes ${scenes.length}, types ${new Set(scenes.map((s) => s.type)).size}, captions ${captions.length}, total ${TOTAL}s`);
console.log("beat lengths:", lens.join(" "));
const dup = scenes.filter((s, i) => i && s.type === scenes[i - 1].type).map((s) => s.id);
console.log("consecutive same type:", dup.length ? dup.join(",") : "none");
