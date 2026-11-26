import React from "react";
import { AbsoluteFill } from "remotion";
import { Person, Table } from "./art";
import { BN, T } from "./core";

// Thumbnails for the earthquake video, drawn with the same art as the video.
// wide = YouTube 1280×720; tall = Reels/Shorts cover 1080×1920.
const Cracks: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <svg width={w} height={h} style={{ position: "absolute", inset: 0 }}>
    <path d={`M ${w * 0.02} ${h * 0.78} L ${w * 0.16} ${h * 0.7} L ${w * 0.22} ${h * 0.82} L ${w * 0.38} ${h * 0.74} M ${w * 0.16} ${h * 0.7} L ${w * 0.2} ${h * 0.58}`}
      stroke={T.bad} strokeWidth={Math.max(4, w * 0.004)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
    <path d={`M ${w * 0.98} ${h * 0.08} L ${w * 0.86} ${h * 0.16} L ${w * 0.9} ${h * 0.26} L ${w * 0.78} ${h * 0.32}`}
      stroke={T.bad} strokeWidth={Math.max(4, w * 0.004)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />
  </svg>
);

/** Shake marks either side of an object (static "motion lines"). */
const ShakeLines: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={T.warn} strokeWidth={8} strokeLinecap="round" fill="none">
    <path d="M -230 -260 q -20 30 0 60 q 20 30 0 60" />
    <path d="M -270 -230 q -20 30 0 60 q 20 30 0 60" opacity={0.6} />
    <path d="M 230 -260 q 20 30 0 60 q -20 30 0 60" />
    <path d="M 270 -230 q 20 30 0 60 q -20 30 0 60" opacity={0.6} />
  </g>
);

const Scene: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={260} ry={22} fill={T.bad} opacity={0.25} />
    <line x1={-320} y1={0} x2={320} y2={0} stroke={T.warn} strokeWidth={8} strokeDasharray="30 18" />
    <Table w={360} />
    <g transform="translate(-20 0) scale(1.15)"><Person pose="cover" cloth={T.cloth3} /></g>
    <ShakeLines x={0} y={0} s={1} />
  </g>
);

const Pill: React.FC<{ children: React.ReactNode; size: number }> = ({ children, size }) => (
  <div style={{ display: "inline-block", padding: `${size * 0.18}px ${size * 0.5}px`, borderRadius: size * 0.4, background: T.bad, color: "#fff", fontFamily: BN, fontWeight: 700, fontSize: size, boxShadow: `0 0 ${size}px ${T.bad}88` }}>{children}</div>
);

export const EarthquakeThumb: React.FC<{ layout: "wide" | "tall" }> = ({ layout }) => {
  const wide = layout === "wide";
  const W = wide ? 1280 : 1080;
  const H = wide ? 720 : 1920;
  return (
    <AbsoluteFill style={{ background: T.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)", backgroundSize: "40px 40px" }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle ${wide ? 520 : 760}px at ${wide ? "30% 70%" : "50% 72%"}, rgba(232,72,56,0.22), transparent 70%)` }} />
      <Cracks w={W} h={H} />
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {wide ? <Scene x={330} y={640} s={1.05} /> : <Scene x={540} y={1560} s={1.45} />}
      </svg>
      {wide ? (
        <div style={{ position: "absolute", right: 56, top: 70, width: 680, textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 92, color: T.text, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>ভূমিকম্পে</div>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 150, color: T.accent, lineHeight: 1.0, textShadow: `0 0 40px ${T.accent}55` }}>২৬ সেকেন্ড</div>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 92, color: T.text, lineHeight: 1.1 }}>কী করবেন?</div>
          <div style={{ marginTop: 18 }}><Pill size={44}>জীবন বাঁচানোর ৩ ধাপ</Pill></div>
        </div>
      ) : (
        <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center" }}>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 120, color: T.text, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>ভূমিকম্পে</div>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 200, color: T.accent, lineHeight: 1.0, textShadow: `0 0 50px ${T.accent}55` }}>২৬ সেকেন্ড</div>
          <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 120, color: T.text, lineHeight: 1.1 }}>কী করবেন?</div>
          <div style={{ marginTop: 30 }}><Pill size={58}>জীবন বাঁচানোর ৩ ধাপ</Pill></div>
        </div>
      )}
    </AbsoluteFill>
  );
};
