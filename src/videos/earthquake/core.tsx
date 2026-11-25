import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILIES } from "../../brand/fonts";
import timing from "./timing.json";

// ── Theme: role-based colours (diagram-explainer-style default palette) ──
export const T = {
  bg: "#0A090C", surface: "#17171B", surfaceHi: "#222126", border: "rgba(255,255,255,0.09)",
  text: "#F2F2F4", muted: "#8A8A92", accent: "#D8F838", onAccent: "#0A090C",
  data: "#5AC8FA", flow: "#4A8BF5", good: "#2E9A4A", warn: "#E89808", bad: "#E84838",
  indicator: "rgba(232,152,8,0.45)",
  // illustration neutrals (derived from the palette)
  line: "#0E0D12", skin: "#E0B48C", skin2: "#B9835E", wall: "#1C1B22", wall2: "#24232B", floor: "#2A2730",
  wood: "#7A5638", wood2: "#5E4129", metal: "#9AA3B2", glass: "#2D4E66", cloth1: "#3E7CB1", cloth2: "#C2674A", cloth3: "#4E9A6A", hair: "#2A1E18",
};
export const BN = `${FONT_FAMILIES.bangla}, 'Nirmala UI', sans-serif`;
export const EN = `${FONT_FAMILIES.poppins}, ${FONT_FAMILIES.bangla}, sans-serif`;

// ── 9:16 layout (skill §4.2) ──
export const L = { w: 1080, h: 1920, margin: 70, tabY: 150, labelY: 262, stageTop: 280, stageBottom: 1300, captionY: 1398, reserveFrom: 1500 };
export const FPS = 30;

// ── Timing ──
type Word = { w: string; s: number; e: number };
export const WORDS: Word[] = (timing as { words: Word[] }).words;
export const AUDIO_SECONDS: number = (timing as { duration: number }).duration;
/** Cue for word i: its start − 0.08 s (skill §8 sync rule). */
export const W = (i: number) => WORDS[i].s - 0.08;
/** Exact start, for numbers and stamps. */
export const WX = (i: number) => WORDS[i].s;

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const SMOOTH = Easing.bezier(0.22, 1, 0.36, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const ramp = (t: number, a: number, d: number, ease = SMOOTH) => interpolate(t, [a, a + d], [0, 1], { easing: ease, ...clamp });
export const SPRING = {
  pop: { damping: 11, stiffness: 170, mass: 0.8 },
  soft: { damping: 20, stiffness: 120, mass: 1 },
  snap: { damping: 14, stiffness: 260, mass: 0.6 },
};
/** Spring progress from second `at` (0 before). */
export const useSpringAt = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (at: number, cfg: keyof typeof SPRING = "pop") => (f < at * fps ? 0 : spring({ frame: f - at * fps, fps, config: SPRING[cfg] }));
};
export const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

/** Deterministic earthquake shake offset (px) between a and b seconds. */
export const shake = (t: number, a: number, b: number, amp: number) => {
  const env = interpolate(t, [a, a + 0.25, b - 0.4, b], [0, 1, 1, 0], clamp);
  return { x: (Math.sin(t * 47) + Math.sin(t * 29.3) * 0.6) * amp * env, y: (Math.sin(t * 53.7) * 0.7 + Math.sin(t * 31) * 0.4) * amp * env, env };
};

// ── Background: bg + dot grid + soft centre glow (skill components) ──
export const Background: React.FC = () => (
  <AbsoluteFill style={{ background: T.bg }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)", backgroundSize: "48px 48px" }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle 700px at 50% 790px, rgba(90,200,250,0.10), transparent 70%)` }} />
  </AbsoluteFill>
);

// ── Scene wrapper: crossfade + blur in/out ──
export const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from - 0.05 || t > to + 0.5) return null;
  const inP = ramp(t, from - 0.05, 0.45);
  const outP = 1 - ramp(t, to, 0.4);
  const o = Math.min(inP, outP);
  return <AbsoluteFill style={{ opacity: o, filter: o < 0.99 ? `blur(${(1 - o) * 10}px)` : undefined }}>{children}</AbsoluteFill>;
};

// ── HTML annotation helpers ──
export const Pop: React.FC<{ at: number; x: number; y: number; anchor?: "center" | "left" | "right"; cfg?: keyof typeof SPRING; until?: number; children: React.ReactNode; style?: React.CSSProperties }> =
  ({ at, x, y, anchor = "center", cfg = "pop", until, children, style }) => {
    const t = useT();
    const sp = useSpringAt();
    const p = sp(at, cfg);
    if (p <= 0.001) return null;
    const out = until !== undefined ? 1 - ramp(t, until, 0.25) : 1;
    if (out <= 0.001) return null;
    const tx = anchor === "center" ? "-50%" : anchor === "right" ? "-100%" : "0";
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translate(${tx}, -50%) translateY(${(1 - p) * 40 + (1 - out) * 20}px) scale(${0.9 + 0.1 * Math.min(p, 1.05)})`, opacity: Math.min(1, p) * out, filter: `blur(${(1 - Math.min(1, p)) * 8}px)`, ...style }}>
        {children}
      </div>
    );
  };

type Tone = "accent" | "data" | "good" | "warn" | "bad" | "muted";
const toneColor = (tone: Tone) => (tone === "accent" ? T.accent : tone === "data" ? T.data : tone === "good" ? T.good : tone === "warn" ? T.warn : tone === "bad" ? T.bad : T.muted);

export const Chip: React.FC<{ tone?: Tone; big?: string; small?: string; icon?: React.ReactNode; size?: number }> = ({ tone = "data", big, small, icon, size = 1 }) => {
  const c = toneColor(tone);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 * size, padding: `${12 * size}px ${24 * size}px`, borderRadius: 22 * size, background: "#121116", border: `2px solid ${c}`, boxShadow: `0 0 18px ${c}44`, whiteSpace: "nowrap" }}>
      {icon}
      {big ? <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 56 * size, color: c, lineHeight: 1.05 }}>{big}</span> : null}
      {small ? <span style={{ fontFamily: BN, fontWeight: 600, fontSize: 28 * size, color: big ? T.muted : T.text, lineHeight: 1.2 }}>{small}</span> : null}
    </div>
  );
};

export const Tag: React.FC<{ tone?: Tone; children: React.ReactNode; size?: number }> = ({ tone = "data", children, size = 1 }) => {
  const c = toneColor(tone);
  return <div style={{ padding: `${6 * size}px ${18 * size}px`, borderRadius: 14 * size, border: `2px solid ${c}`, color: c, background: "rgba(10,9,12,0.85)", fontFamily: BN, fontWeight: 600, fontSize: 28 * size, whiteSpace: "nowrap" }}>{children}</div>;
};

export const Headline: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = T.text, size = 76 }) => (
  <div style={{ fontFamily: BN, fontWeight: 700, fontSize: size, color, lineHeight: 1.15, textAlign: "center", textShadow: "0 4px 24px rgba(0,0,0,0.6)", whiteSpace: "nowrap" }}>{children}</div>
);

export const Stamp: React.FC<{ tone?: Tone; children: React.ReactNode }> = ({ tone = "bad", children }) => {
  const c = toneColor(tone);
  return <div style={{ padding: "8px 26px", border: `4px solid ${c}`, color: c, borderRadius: 12, fontFamily: BN, fontWeight: 700, fontSize: 44, transform: "rotate(-3deg)", boxShadow: `0 0 22px ${c}55`, background: "rgba(10,9,12,0.8)", whiteSpace: "nowrap" }}>{children}</div>;
};

/** Stamp entrance (scale 1.5→1, rotate) — skill motion table. */
export const StampIn: React.FC<{ at: number; x: number; y: number; tone?: Tone; children: React.ReactNode; until?: number }> = ({ at, x, y, tone = "bad", children, until }) => {
  const t = useT();
  const sp = useSpringAt();
  const p = sp(at, "pop");
  if (p <= 0.001) return null;
  const out = until !== undefined ? 1 - ramp(t, until, 0.25) : 1;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${1.5 - 0.5 * Math.min(p, 1)}) rotate(${-6 + 3 * Math.min(p, 1)}deg)`, opacity: Math.min(1, p) * out }}>
      <Stamp tone={tone}>{children}</Stamp>
    </div>
  );
};

// ── SVG annotation helpers ──
export const XMark: React.FC<{ at: number; x: number; y: number; r?: number }> = ({ at, x, y, r = 46 }) => {
  const t = useT();
  const a = ramp(t, at, 0.12, Easing.linear);
  const b = ramp(t, at + 0.12, 0.12, Easing.linear);
  if (a <= 0) return null;
  const L1 = r * 2 * Math.SQRT2;
  return (
    <g transform={`translate(${x} ${y})`} style={{ filter: `drop-shadow(0 0 10px ${T.bad})` }}>
      <circle r={r * 1.25} fill="rgba(10,9,12,0.75)" stroke={T.bad} strokeWidth={5} opacity={a} />
      <line x1={-r * 0.6} y1={-r * 0.6} x2={r * 0.6} y2={r * 0.6} stroke={T.bad} strokeWidth={10} strokeLinecap="round" strokeDasharray={L1} strokeDashoffset={L1 * (1 - a)} />
      <line x1={r * 0.6} y1={-r * 0.6} x2={-r * 0.6} y2={r * 0.6} stroke={T.bad} strokeWidth={10} strokeLinecap="round" strokeDasharray={L1} strokeDashoffset={L1 * (1 - b)} />
    </g>
  );
};

export const CheckMark: React.FC<{ at: number; x: number; y: number; r?: number }> = ({ at, x, y, r = 40 }) => {
  const t = useT();
  const sp = useSpringAt();
  const p = sp(at, "snap");
  const d = ramp(t, at, 0.3, Easing.linear);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`} style={{ filter: `drop-shadow(0 0 10px ${T.good})` }}>
      <circle r={r} fill={T.good} stroke={T.line} strokeWidth={4} />
      <path d={`M ${-r * 0.45} 0 L ${-r * 0.1} ${r * 0.35} L ${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={r * 2} strokeDashoffset={r * 2 * (1 - d)} />
    </g>
  );
};

/** Ring pulse (scale 1→2.2, opacity 0.6→0, 1.2 s loop) from `at`. */
export const RingPulse: React.FC<{ at: number; x: number; y: number; r?: number; color?: string; loops?: number; period?: number }> = ({ at, x, y, r = 30, color = T.data, loops = 99, period = 1.2 }) => {
  const t = useT();
  if (t < at) return null;
  const k = (t - at) / period;
  if (k > loops) return null;
  const rings = [0, 0.5].map((off) => {
    const ph = (k + off) % 1;
    return <circle key={off} cx={x} cy={y} r={r * (1 + ph * 1.6)} fill="none" stroke={color} strokeWidth={4} opacity={0.6 * (1 - ph)} />;
  });
  return <g>{rings}</g>;
};

// ── Step tab bar (skill: only when voice has steps) ──
export const TabBar: React.FC<{ tabs: string[]; activeAt: number[]; from: number }> = ({ tabs, activeAt, from }) => {
  const t = useT();
  const inP = ramp(t, from, 0.4);
  let active = -1;
  activeAt.forEach((a, i) => { if (t >= a) active = i; });
  return (
    <div style={{ position: "absolute", top: L.tabY, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 12, opacity: inP, transform: `translateY(${(1 - inP) * -20}px)` }}>
      {tabs.map((label, i) => {
        const on = i === active;
        const done = i < active;
        return (
          <div key={i} style={{ height: 62, padding: "0 24px", display: "flex", alignItems: "center", gap: 8, borderRadius: 31, background: on ? T.accent : T.surfaceHi, border: `1.5px solid ${on ? T.accent : T.border}`, color: on ? T.onAccent : T.muted, fontFamily: BN, fontWeight: 700, fontSize: 28, boxShadow: on ? `0 0 22px ${T.accent}66` : "none", whiteSpace: "nowrap" }}>
            {done ? <span style={{ width: 10, height: 10, borderRadius: 5, background: T.accent }} /> : null}
            {toBn(i + 1)} · {label}
          </div>
        );
      })}
    </div>
  );
};

export const StepLabel: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const t = useT();
  const p = ramp(t, at, 0.3);
  return (
    <div style={{ position: "absolute", top: L.labelY - 14, left: L.margin, display: "flex", alignItems: "center", gap: 14, opacity: p }}>
      <div style={{ width: 36, height: 4, background: T.accent, borderRadius: 2 }} />
      <div style={{ fontFamily: BN, fontWeight: 600, fontSize: 26, color: T.muted }}>{text}</div>
    </div>
  );
};

// ── Word-synced caption (skill §9) ──
const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
const glen = (s: string) => [...seg.segment(s)].length;
type Chunk = { words: Word[]; start: number; end: number };
const chunkWords = (words: Word[], maxWords = 3, maxChars = 24, gap = 0.45): Chunk[] => {
  const chunks: Word[][] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) { chunks.push(cur); cur = []; } };
  for (const w of words) {
    const chars = glen([...cur, w].map((x) => x.w).join(" "));
    if (cur.length && (cur.length >= maxWords || chars > maxChars)) flush();
    if (cur.length && w.s - cur[cur.length - 1].e > gap) flush();
    cur.push(w);
    if (/[।,?!;:—]$/.test(w.w)) flush();
  }
  flush();
  return chunks.map((c) => ({ words: c, start: c[0].s, end: c[c.length - 1].e }));
};
const CHUNKS = chunkWords(WORDS);

export const Caption: React.FC = () => {
  const t = useT();
  let st: { chunk: Chunk; active: number } | null = null;
  for (let i = 0; i < CHUNKS.length; i++) {
    const c = CHUNKS[i];
    const next = CHUNKS[i + 1];
    const until = next ? Math.min(next.start, c.end + 0.35) : c.end + 0.35;
    if (t >= c.start - 0.02 && t < until) {
      let active = -1;
      c.words.forEach((w, k) => { if (t >= w.s) active = k; });
      st = { chunk: c, active };
      break;
    }
  }
  if (!st) return null;
  const enter = interpolate(t - st.chunk.start, [0, 0.12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: L.captionY, transform: `translateY(-50%) translateY(${(1 - enter) * 8}px)`, display: "flex", justifyContent: "center", opacity: enter }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 22px", minHeight: 115, boxSizing: "border-box", borderRadius: 30, background: T.surfaceHi, border: `1.5px solid ${T.border}`, fontFamily: BN, fontWeight: 700, fontSize: 62, lineHeight: 1.15, maxWidth: 1000 }}>
        {st.chunk.words.map((w, k) => {
          const on = k === st!.active;
          const done = k < st!.active;
          return (
            <span key={k} style={{ padding: "4px 14px", borderRadius: 14, background: on ? T.accent : "transparent", color: on ? T.onAccent : done ? T.text : T.muted, opacity: on || done ? 1 : 0.5, whiteSpace: "nowrap" }}>
              {w.w.replace(/[।,]$/, "")}
            </span>
          );
        })}
      </div>
    </div>
  );
};
