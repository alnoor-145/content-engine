import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import fxFile from "../wordfx.json";
import { ART, BN, C, EN, STICKER_LABELS, Tone, tone } from "../theme";
import { Coin, Office } from "./Art";
import { MiniIcon } from "./Icons";

// Word-by-word motion layer (bangla-documentary-explainer skill):
// picture-only stickers in the top lane (the word itself is only in the bottom CC),
// camera punch / shake on the scene layer, colour flashes, and a reacting cartoon viewer.
type FxEvent = { at: number; word: string; icon?: string; tone?: Tone; fx: string[]; mood?: string };
const FX = fxFile as FxEvent[];
const STICKERS = FX.filter((e) => e.icon);
const MOODS = FX.filter((e) => e.mood);

const useNowAbs = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { now: f / fps, fps };
};

// ── Glyph icons (80×80, centred) ─────────────────────────────────────────────
const L = { stroke: ART.line, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const Glyph: React.FC<{ name: string; c: string; t: number }> = ({ name, c, t }) => {
  const mini = (n: string, s = 0.55) => <g transform={`scale(${s})`}><MiniIcon name={n} t={t} /></g>;
  switch (name) {
    case "up": case "cylinder": case "ship": case "stove": case "pot": case "cooker": case "factory": case "auto": case "coins": return mini(name);
    case "down": return <g transform="rotate(180)">{mini("up")}</g>;
    case "rig": return <g transform="translate(0 30) scale(0.17)"><path d="M -90 0 L 0 -360 L 90 0" fill="none" stroke={ART.metal} strokeWidth={26} /><rect x={150} y={-300} width={30} height={300} fill="#6B6F7A" /><path d="M 135 -300 Q 130 -360 165 -420 Q 200 -360 195 -300 Z" fill="#FF8C1A" /></g>;
    case "coin": return <Coin r={30} />;
    case "building": return <g transform="translate(0 32) scale(0.16)"><Office /></g>;
    case "tag": return <g><path d="M -30 -22 L 14 -22 L 34 0 L 14 22 L -30 22 Z" fill={C.paper} {...L} /><circle cx={16} cy={0} r={5} fill={ART.line} /><text x={-10} y={11} textAnchor="middle" fontSize={30} fontWeight={900} fill={ART.line} fontFamily="sans-serif">৳</text></g>;
    case "flame": return <g><path d="M -22 24 Q -30 -6 0 -34 Q 30 -6 22 24 Z" fill="#4DA3FF" {...L} /><path d="M -9 24 Q -12 6 0 -10 Q 12 6 9 24 Z" fill="#BFE3FF" /></g>;
    case "calendar": return <g><rect x={-30} y={-26} width={60} height={54} rx={8} fill="#F4F4F6" {...L} /><rect x={-30} y={-26} width={60} height={16} rx={6} fill={C.bad} {...L} />{[-12, 12].map((x) => <line key={x} x1={x} y1={-34} x2={x} y2={-20} stroke={ART.line} strokeWidth={5} />)}{[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-20 + k * 14} y={-4 + r * 10} width={9} height={6} rx={2} fill={C.muted} />))}</g>;
    case "check": return <g><circle r={30} fill={C.good} {...L} /><path d="M -14 0 L -3 12 L 16 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
    case "cross": return <g><circle r={30} fill={C.bad} {...L} /><path d="M -12 -12 L 12 12 M 12 -12 L -12 12" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
    case "question": return <g transform={`rotate(${Math.sin(t * 6) * 8})`}><circle r={30} fill={C.accent} {...L} /><text y={14} textAnchor="middle" fontSize={44} fontWeight={900} fill={C.onAccent} fontFamily="sans-serif">?</text></g>;
    case "globe": return <g transform={`rotate(${t * 40})`}><circle r={30} fill="#2D6E9E" {...L} /><ellipse rx={13} ry={30} fill="none" stroke="#9FD3F5" strokeWidth={3} /><line x1={-30} y1={0} x2={30} y2={0} stroke="#9FD3F5" strokeWidth={3} /><path d="M -26 -14 Q 0 -8 26 -14 M -26 14 Q 0 8 26 14" stroke="#9FD3F5" strokeWidth={3} fill="none" /></g>;
    case "warning": return <g><path d="M 0 -32 L 34 28 L -34 28 Z" fill={C.warn} {...L} /><rect x={-4} y={-12} width={8} height={24} rx={3} fill={ART.line} /><circle cx={0} cy={19} r={4} fill={ART.line} /></g>;
    case "pipe": return <g><rect x={-36} y={-12} width={72} height={24} rx={6} fill="#6B6F7A" {...L} />{[-22, 22].map((x) => <rect key={x} x={x - 5} y={-18} width={10} height={36} rx={3} fill="#9AA3B2" {...L} strokeWidth={3} />)}<circle cx={((t * 50) % 60) - 30} cy={0} r={5} fill={C.data} /></g>;
    case "gap": return <g><rect x={-34} y={-12} width={40} height={24} rx={6} fill={C.data} {...L} /><rect x={8} y={-12} width={26} height={24} rx={6} fill="none" stroke={C.bad} strokeWidth={4} strokeDasharray="5 4" /></g>;
    case "molecule": return <g transform={`rotate(${t * 30})`}>{[[0, -16], [18, 12], [-18, 12]].map(([x, y], i) => <line key={i} x1={0} y1={0} x2={x} y2={y} stroke={C.muted} strokeWidth={5} />)}<circle r={11} fill={C.accent} {...L} strokeWidth={3} />{[[0, -16], [18, 12], [-18, 12]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill={C.data} {...L} strokeWidth={3} />)}</g>;
    case "calculator": return <g><rect x={-24} y={-32} width={48} height={64} rx={8} fill="#3A3D46" {...L} /><rect x={-16} y={-24} width={32} height={14} rx={3} fill={C.good} />{[0, 1, 2].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-16 + k * 12} y={-4 + r * 11} width={8} height={7} rx={2} fill={C.text} />))}</g>;
    case "bell": return <g transform={`rotate(${Math.sin(t * 14) * 14})`}><path d="M -22 14 Q -22 -24 0 -26 Q 22 -24 22 14 L 28 20 L -28 20 Z" fill={C.accent} {...L} /><circle cy={26} r={6} fill={C.accent} {...L} strokeWidth={3} /></g>;
    case "comment": return <g><rect x={-32} y={-26} width={64} height={42} rx={14} fill={C.data} {...L} /><path d="M -14 16 L -20 30 L -2 16 Z" fill={C.data} {...L} />{[-14, 0, 14].map((x) => <circle key={x} cx={x} cy={-5} r={4} fill="#fff" />)}</g>;
    case "share": return <g><path d="M -26 22 Q -26 -10 10 -10 L 10 -24 L 32 -2 L 10 20 L 10 6 Q -14 6 -26 22 Z" fill={C.accent} {...L} /></g>;
    case "expert": return <g><circle cy={-12} r={14} fill={ART.metal} {...L} /><path d="M -26 30 Q -26 6 0 6 Q 26 6 26 30 Z" fill="#3E7CB1" {...L} /><circle cx={-6} cy={-12} r={6} fill="none" stroke={ART.line} strokeWidth={3} /><circle cx={8} cy={-12} r={6} fill="none" stroke={ART.line} strokeWidth={3} /></g>;
    case "briefcase": return <g><rect x={-30} y={-16} width={60} height={42} rx={8} fill="#7A5638" {...L} /><path d="M -12 -16 L -12 -26 L 12 -26 L 12 -16" fill="none" {...L} /><line x1={-30} y1={0} x2={30} y2={0} stroke={ART.line} strokeWidth={3} /></g>;
    case "paper": return <g><rect x={-24} y={-32} width={48} height={64} rx={6} fill={C.paper} {...L} />{[-16, -4, 8, 20].map((y) => <line key={y} x1={-14} y1={y} x2={14} y2={y} stroke={C.muted} strokeWidth={4} />)}</g>;
    case "magnifier": return <g><circle cx={-6} cy={-6} r={20} fill="rgba(90,200,250,0.25)" stroke="#D8D2C0" strokeWidth={7} /><line x1={8} y1={8} x2={28} y2={28} stroke="#7A5638" strokeWidth={10} strokeLinecap="round" /></g>;
    case "loop": return <g transform={`rotate(${t * 120})`}><path d="M 24 -14 A 28 28 0 1 1 -24 -14" fill="none" stroke={C.bad} strokeWidth={8} strokeLinecap="round" /><path d="M 30 -26 L 26 -6 L 10 -16 Z" fill={C.bad} /></g>;
    case "bulb": return <g><circle cy={-8} r={22} fill="#FFE08A" {...L} /><rect x={-10} y={12} width={20} height={16} rx={4} fill={ART.metal} {...L} strokeWidth={3} />{[0, 1, 2, 3, 4].map((k) => <line key={k} x1={0} y1={-38} x2={0} y2={-46} stroke="#FFE08A" strokeWidth={4} transform={`rotate(${-60 + k * 30} 0 -8)`} />)}</g>;
    case "drop": return <g><path d="M 0 -32 Q 26 0 22 14 Q 16 32 0 32 Q -16 32 -22 14 Q -26 0 0 -32 Z" fill="#5AC8FA" {...L} /><path d="M -10 8 Q -10 20 0 22" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /></g>;
    case "quote": return <text y={30} textAnchor="middle" fontSize={84} fontWeight={900} fill={C.accent} fontFamily="Georgia, serif">“</text>;
    case "stamp": return <g transform="rotate(-12)"><rect x={-32} y={-18} width={64} height={36} rx={6} fill="none" stroke={C.warn} strokeWidth={5} /><text y={8} textAnchor="middle" fontSize={20} fontWeight={900} fill={C.warn} fontFamily="sans-serif">OK</text></g>;
    case "market": return <g><rect x={-30} y={-6} width={60} height={34} rx={4} fill="#D8D2C0" {...L} /><path d="M -36 -6 L -28 -28 L 28 -28 L 36 -6 Z" fill={C.bad} {...L} />{[-18, 0, 18].map((x) => <line key={x} x1={x - 6} y1={-28} x2={x - 10} y2={-6} stroke="#fff" strokeWidth={4} />)}</g>;
    case "cart": return <g><path d="M -34 -22 L -22 -22 L -14 14 L 24 14 L 30 -12 L -18 -12" fill="none" stroke={C.text} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /><circle cx={-10} cy={26} r={6} fill={C.text} /><circle cx={20} cy={26} r={6} fill={C.text} /></g>;
    case "pin": return <g><path d="M 0 32 C -8 18 -24 6 -24 -10 A 24 24 0 1 1 24 -10 C 24 6 8 18 0 32 Z" fill={C.bad} {...L} /><circle cy={-10} r={9} fill="#fff" /></g>;
    case "family": return <g>{[[-22, 1, "#3E7CB1"], [0, 1.15, "#C2674A"], [22, 0.8, "#4E9A6A"]].map(([x, s, col], i) => <g key={i} transform={`translate(${x} 10) scale(${s})`}><circle cy={-16} r={10} fill={ART.metal} {...L} strokeWidth={3} /><path d="M -14 18 Q -14 -2 0 -2 Q 14 -2 14 18 Z" fill={col as string} {...L} strokeWidth={3} /></g>)}</g>;
    case "play": return <g><circle r={30} fill={C.bad} {...L} /><path d="M -8 -14 L 16 0 L -8 14 Z" fill="#fff" /></g>;
    default: return <circle r={24} fill={C.muted} />;
  }
};

// ── Sticker lane (top band, y ≈ 270–360) ─────────────────────────────────────
export const StickerLane: React.FC = () => {
  const { now, fps } = useNowAbs();
  return (
    <>
      {STICKERS.map((e, i) => {
        if (now < e.at) return null;
        const next = STICKERS[i + 1]?.at ?? Infinity;
        const leave = Math.min(e.at + 1.3, next);
        if (now > leave + 0.25) return null;
        const p = spring({ frame: (now - e.at) * fps, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
        const out = Math.max(0, Math.min(1, (now - leave) / 0.25));
        const c = tone(e.tone);
        const x = STICKER_LABELS ? (i % 2 ? 470 : 380) : 200 + (i % 4) * 150; // picture-only stickers hop along the lane
        const rot = (i % 2 ? 6 : -6) * (1 - out);
        const style: React.CSSProperties = { position: "absolute", left: x, top: 315, transform: `translate(-50%, -50%) translateY(${(1 - Math.min(p, 1)) * 30 - out * 50}px) scale(${0.4 + 0.6 * p}) rotate(${rot}deg)`, opacity: Math.min(1, p * 1.5) * (1 - out), boxShadow: `0 8px 26px rgba(0,0,0,0.5), 0 0 22px ${c}55`, border: `3px solid ${c}`, background: "rgba(22,22,29,0.94)" };
        if (!STICKER_LABELS) {
          // picture only: the spoken word is NOT written (user rule)
          return (
            <div key={i} style={{ ...style, width: 120, height: 120, borderRadius: 60 }}>
              <svg width={114} height={114} viewBox="-44 -44 88 88"><Glyph name={e.icon!} c={c} t={now} /></svg>
            </div>
          );
        }
        return (
          <div key={i} style={{ ...style, display: "flex", alignItems: "center", gap: 14, padding: "8px 26px 8px 8px", borderRadius: 50, whiteSpace: "nowrap" }}>
            <svg width={80} height={80} viewBox="-40 -40 80 80" style={{ borderRadius: 40, background: `${c}22` }}><Glyph name={e.icon!} c={c} t={now} /></svg>
            <span style={{ fontFamily: /^[A-Za-z]/.test(e.word) ? EN : BN, fontWeight: 700, fontSize: 40, color: C.text }}>{e.word}</span>
          </div>
        );
      })}
    </>
  );
};

// ── Reacting cartoon viewer (faceless), top-right ────────────────────────────
const MOOD: Record<string, { sym: string; col: string }> = {
  shock: { sym: "!", col: C.bad }, think: { sym: "?", col: C.accent }, worry: { sym: "…", col: C.warn },
  happy: { sym: "✓", col: C.good }, point: { sym: "→", col: C.data },
};
export const Mascot: React.FC = () => {
  const { now, fps } = useNowAbs();
  if (now < 0.4) return null;
  let cur: FxEvent | undefined;
  for (const m of MOODS) { if (m.at <= now) cur = m; else break; }
  const mood = cur?.mood ?? "neutral";
  const since = cur ? now - cur.at : 99;
  const hop = spring({ frame: since * fps, fps, config: { damping: 9, stiffness: 260, mass: 0.5 } });
  const appear = spring({ frame: (now - 0.4) * fps, fps, config: { damping: 200 } });
  const jump = mood === "shock" ? -14 * Math.sin(Math.min(1, since / 0.35) * Math.PI) : 0;
  const bob = Math.sin(now * 2.4) * 3;
  const skin = "#E0B48C", shirt = "#3E7CB1";
  const arm = (d: string) => (<><path d={d} stroke={ART.line} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={d} stroke={skin} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" /></>);
  const arms: Record<string, React.ReactNode> = {
    neutral: <>{arm("M -26 20 L -34 54")}{arm("M 26 20 L 34 54")}</>,
    shock: <>{arm("M -26 18 L -44 -14 L -30 -34")}{arm("M 26 18 L 44 -14 L 30 -34")}</>,
    think: <>{arm("M -26 20 L -34 54")}{arm("M 24 20 L 30 -2 L 10 -12")}</>,
    worry: <>{arm("M -24 18 L -30 -20 L -10 -40")}{arm("M 24 18 L 30 -20 L 10 -40")}</>,
    happy: <>{arm("M -26 18 L -46 -10 L -52 -36")}{arm("M 26 18 L 46 -10 L 52 -36")}</>,
    point: <>{arm("M -24 18 L -60 6 L -84 4")}{arm("M 26 20 L 34 54")}</>,
  };
  const m = MOOD[mood];
  return (
    <div style={{ position: "absolute", left: 985 - 90, top: 300 - 90, width: 180, height: 180, opacity: appear, transform: `translateY(${(1 - appear) * 30 + jump + bob}px)` }}>
      <svg width={180} height={180} viewBox="-90 -90 180 180" style={{ overflow: "visible" }}>
        <g transform={`scale(${0.92 + 0.08 * Math.min(1, hop)})`}>
          <path d="M -40 70 L -40 26 Q -40 6 -18 4 L 18 4 Q 40 6 40 26 L 40 70 Z" fill={shirt} {...L} />
          {arms[mood] ?? arms.neutral}
          <circle cy={-22} r={26} fill={skin} {...L} />
          <path d="M -26 -26 Q -24 -54 0 -54 Q 24 -54 26 -26 Q 10 -40 -26 -26 Z" fill="#2A1E18" />
        </g>
        {m ? (
          <g transform={`translate(-58 -66) scale(${Math.min(1, hop)})`}>
            <circle r={24} fill={m.col} {...L} strokeWidth={3} />
            <text y={10} textAnchor="middle" fontSize={30} fontWeight={900} fill={m.col === C.accent ? C.onAccent : "#fff"} fontFamily="sans-serif">{m.sym}</text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

// ── Camera punch + shake on the scene layer ──────────────────────────────────
const PUNCH = FX.filter((e) => e.fx.includes("punch")).map((e) => e.at);
const SHAKE = FX.filter((e) => e.fx.includes("shake")).map((e) => e.at);
const FLASH = FX.filter((e) => e.fx.includes("flash")).map((e) => e.at);
const FLASH_GOOD = FX.filter((e) => e.fx.includes("flashGood")).map((e) => e.at);
const pulse = (dt: number) => (dt < 0 ? 0 : dt < 0.08 ? dt / 0.08 : Math.exp(-(dt - 0.08) * 7));

export const FxCamera: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { now } = useNowAbs();
  let s = 1;
  for (const a of PUNCH) { const dt = now - a; if (dt >= 0 && dt < 0.7) s += 0.035 * pulse(dt); }
  let dx = 0, dy = 0;
  for (const a of SHAKE) { const dt = now - a; if (dt >= 0 && dt < 0.45) { const k = 1 - dt / 0.45; dx += Math.sin(dt * 90) * 12 * k; dy += Math.cos(dt * 70) * 8 * k; } }
  return <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${Math.min(s, 1.08)})`, transformOrigin: "50% 780px" }}>{children}</AbsoluteFill>;
};

export const FlashOverlay: React.FC = () => {
  const { now } = useNowAbs();
  let bad = 0, good = 0;
  for (const a of FLASH) { const dt = now - a; if (dt >= 0 && dt < 0.5) bad = Math.max(bad, 1 - dt / 0.5); }
  for (const a of FLASH_GOOD) { const dt = now - a; if (dt >= 0 && dt < 0.5) good = Math.max(good, 1 - dt / 0.5); }
  if (!bad && !good) return null;
  return (
    <>
      {bad ? <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 45%, ${C.bad} 130%)`, opacity: 0.55 * bad }} /> : null}
      {good ? <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 45%, ${C.good} 130%)`, opacity: 0.5 * good }} /> : null}
    </>
  );
};
