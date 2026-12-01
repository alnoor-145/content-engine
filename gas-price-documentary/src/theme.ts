import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Palette from the bangla-documentary-explainer skill. Use these, never raw hex in scenes.
export const C = {
  bg: "#0B0B10", surface: "#16161D", surfaceHi: "#20202A", paper: "#EFE8D8", ink: "#1A1A1A",
  text: "#F4F4F6", muted: "#8C8C96", accent: "#FFD43B", onAccent: "#0B0B10",
  data: "#5AC8FA", good: "#2E9A4A", warn: "#F08C00", bad: "#E5383B", map: "#2A2F3A", mapHi: "#FFD43B",
  border: "rgba(255,255,255,0.10)",
};
// Neutrals for the drawn icons.
export const ART = { line: "#0E0D12", metal: "#9AA3B2", glass: "#2D4E66", muted: C.muted, wood: "#7A5638", wood2: "#5E4129", warn: C.warn };

export type Tone = "accent" | "data" | "good" | "warn" | "bad" | "muted" | "text";
export const tone = (t?: Tone) => (t ? (t === "text" ? C.text : C[t]) : C.text);

// User rule (bangla-documentary-explainer): word-synced CC always stays at the bottom.
export const SHOW_CAPTIONS = true;
// The spoken word lives only in the CC. Word stickers show only a picture, never the word again.
export const STICKER_LABELS = false;

// 9:16 canvas and zones
export const W = 1080, H = 1920, FPS = 30;
export const Z = { stageTop: 260, stageBottom: 1300, captionY: 1400, safeBottom: 1500, margin: 70, cx: 540 };
export const F = { caption: 62, big: 150, title: 64, label: 30 };

const hind = loadHind("normal", { weights: ["500", "600", "700"], subsets: ["bengali", "latin"] });
const inter = loadInter("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const BN = `${hind.fontFamily}, 'Nirmala UI', sans-serif`;
export const EN = `${inter.fontFamily}, ${hind.fontFamily}, sans-serif`;
