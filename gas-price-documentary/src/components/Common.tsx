import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import captions from "../captions.json";
import { clamp, ramp } from "../lib/helpers";
import { BN, C, F, Tone, Z, tone } from "../theme";

/** Slow camera push 1.00 → 1.06 over the scene (every scene). */
export const Camera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, 1.06], clamp);
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: `50% ${(Z.stageTop + Z.stageBottom) / 2}px` }}>{children}</AbsoluteFill>;
};

/** Background: dark + faint dot grid + soft glow. */
export const Backdrop: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1.5px, transparent 1.5px)", backgroundSize: "48px 48px" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle 700px at 50% 780px, rgba(255,212,59,0.07), transparent 70%)" }} />
  </AbsoluteFill>
);

/** Text with a marker stroke that sweeps under it from `at`. */
export const Highlight: React.FC<{ now: number; at: number; color?: string; children: React.ReactNode }> = ({ now, at, color = C.accent, children }) => {
  const p = ramp(now, at, 0.45);
  return (
    <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
      <span style={{ position: "absolute", left: -6, right: -6, bottom: "6%", height: "38%", background: color, opacity: 0.45, transformOrigin: "0 50%", transform: `scaleX(${p})`, borderRadius: 6 }} />
      <span style={{ position: "relative" }}>{children}</span>
    </span>
  );
};

/** Fade + rise wrapper driven by an entrance progress p (0..1). */
export const Rise: React.FC<{ p: number; dy?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ p, dy = 40, children, style }) => (
  <div style={{ opacity: Math.min(1, p), transform: `translateY(${(1 - p) * dy}px)`, ...style }}>{children}</div>
);

export const Kicker: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = C.muted }) => (
  <div style={{ fontFamily: BN, fontWeight: 600, fontSize: 44, color, textAlign: "center", lineHeight: 1.25 }}>{children}</div>
);

export const Title: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = C.text, size = F.title }) => (
  <div style={{ fontFamily: BN, fontWeight: 700, fontSize: size, color, textAlign: "center", lineHeight: 1.2, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{children}</div>
);

export const Chip: React.FC<{ t?: Tone; children: React.ReactNode; size?: number }> = ({ t = "accent", children, size = 1 }) => {
  const c = tone(t);
  return <div style={{ display: "inline-block", padding: `${12 * size}px ${30 * size}px`, borderRadius: 20 * size, border: `3px solid ${c}`, background: "rgba(11,11,16,0.85)", color: c, fontFamily: BN, fontWeight: 700, fontSize: 44 * size, boxShadow: `0 0 22px ${c}33`, whiteSpace: "nowrap" }}>{children}</div>;
};

/** Absolute-positioned centred block (y = vertical centre). */
export const At: React.FC<{ y: number; x?: number; w?: number; children: React.ReactNode }> = ({ y, x = 540, w = 940, children }) => (
  <div style={{ position: "absolute", left: x - w / 2, width: w, top: y, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>{children}</div>
);

// ── Word-synced caption (always at y≈1400) ──
type Word = { w: string; s: number; e: number };
type Chunk = { words: Word[]; start: number; end: number };
const CH = captions as Chunk[];

export const Caption: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  let st: { c: Chunk; active: number } | null = null;
  for (let i = 0; i < CH.length; i++) {
    const c = CH[i], next = CH[i + 1];
    const until = next ? Math.min(next.start, c.end + 0.35) : c.end + 0.35;
    if (t >= c.start - 0.02 && t < until) {
      let active = -1;
      c.words.forEach((w, k) => { if (t >= w.s) active = k; });
      st = { c, active };
      break;
    }
  }
  if (!st) return null;
  const enter = interpolate(t - st.c.start, [0, 0.12], [0, 1], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: Z.captionY, transform: `translateY(-50%) translateY(${(1 - enter) * 8}px)`, display: "flex", justifyContent: "center", opacity: enter }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 20px", minHeight: 112, boxSizing: "border-box", borderRadius: 30, background: C.surfaceHi, border: `1.5px solid ${C.border}`, fontFamily: BN, fontWeight: 700, fontSize: F.caption, lineHeight: 1.15, maxWidth: 1000 }}>
        {st.c.words.map((w, k) => {
          const on = k === st!.active, done = k < st!.active;
          return <span key={k} style={{ padding: "4px 14px", borderRadius: 14, background: on ? C.accent : "transparent", color: on ? C.onAccent : done ? C.text : C.muted, opacity: on || done ? 1 : 0.55, whiteSpace: "nowrap" }}>{w.w.replace(/[।,]$/, "")}</span>;
        })}
      </div>
    </div>
  );
};
