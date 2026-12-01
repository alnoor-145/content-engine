import React from "react";
import { ART as T } from "../theme";

// Icon-style flat art for the gas-price documentary. Origin (0,0) = bottom-centre.
const S = { stroke: T.line, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** 12 kg LPG cylinder (generic, no brand). Height ≈ 300. */
export const Cylinder: React.FC<{ body?: string; glow?: string }> = ({ body = "#3E7CB1", glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
    <rect x={-80} y={-18} width={160} height={18} rx={4} fill="#2A2F3A" {...S} />
    <rect x={-95} y={-262} width={190} height={250} rx={70} fill={body} {...S} />
    <rect x={-95} y={-160} width={190} height={16} fill="rgba(0,0,0,0.18)" />
    <path d="M -55 -262 Q -55 -300 0 -300 Q 55 -300 55 -262" fill="#2A2F3A" {...S} />
    <rect x={-46} y={-300} width={92} height={18} rx={6} fill="none" stroke={T.line} strokeWidth={4} />
    <rect x={-14} y={-326} width={28} height={30} rx={5} fill={T.metal} {...S} />
    <circle cx={0} cy={-334} r={10} fill="#D8D2C0" {...S} strokeWidth={3} />
    <path d="M -70 -230 Q -76 -170 -66 -120" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.25} fill="none" />
    <text x={0} y={-188} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill="rgba(255,255,255,0.85)">LPG</text>
    <text x={0} y={-120} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={30} fill="rgba(255,255,255,0.7)">12 kg</text>
  </g>
);

/** Shop counter (origin = floor centre), width w. */
export const Counter: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <g>
    <rect x={-w / 2} y={-150} width={w} height={150} fill={T.wood2} {...S} />
    <rect x={-w / 2 - 14} y={-166} width={w + 28} height={22} rx={6} fill={T.wood} {...S} />
    {[-1, 0, 1].map((k) => <rect key={k} x={k * (w / 3) - w / 7} y={-128} width={(w / 3.6)} height={104} rx={8} fill="rgba(0,0,0,0.15)" />)}
  </g>
);

/** Ship, side view. kind "lpg" = cylinder tanks on deck, "lng" = spherical domes. Width ≈ 460. ghost = dashed outline only. */
export const Ship: React.FC<{ kind?: "lpg" | "lng"; ghost?: boolean; hull?: string }> = ({ kind = "lng", ghost, hull = "#C2674A" }) => {
  const st = ghost ? { stroke: T.muted, strokeWidth: 4, strokeDasharray: "14 10", fill: "none" } : S;
  const f = (c: string) => (ghost ? "none" : c);
  return (
    <g opacity={ghost ? 0.7 : 1}>
      <path d="M -230 -70 L 230 -70 L 200 0 L -205 0 Z" fill={f(hull)} {...st} />
      <rect x={-230} y={-82} width={460} height={14} fill={f("#E8E2D0")} {...st} strokeWidth={3} />
      {kind === "lng"
        ? [-130, -30, 70].map((x) => <path key={x} d={`M ${x - 46} -82 A 46 46 0 0 1 ${x + 46} -82 Z`} fill={f("#E8E2D0")} {...st} />)
        : [-130, -30, 70].map((x) => <rect key={x} x={x - 44} y={-128} width={88} height={46} rx={23} fill={f("#D8D2C0")} {...st} />)}
      <rect x={140} y={-150} width={64} height={70} rx={6} fill={f("#F2F2F4")} {...st} />
      <rect x={150} y={-138} width={44} height={14} fill={f(T.glass)} />
      <rect x={168} y={-180} width={14} height={32} fill={f("#2A2F3A")} {...st} strokeWidth={3} />
    </g>
  );
};

/** Gentle sea strip (origin = waterline left), width w. */
export const Sea: React.FC<{ w: number; t: number; y?: number }> = ({ w, t, y = 0 }) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={0} y={0} width={w} height={150} fill="#16324A" />
    {[0, 1, 2].map((r) => (
      <path key={r} d={Array.from({ length: Math.ceil(w / 60) + 2 }, (_, i) => `${i === 0 ? "M" : "L"} ${i * 60 - ((t * 40 + r * 25) % 60)} ${20 + r * 40 + Math.sin(i + t * 2 + r) * 5}`).join(" ")}
        stroke="rgba(255,255,255,0.18)" strokeWidth={4} fill="none" />
    ))}
  </g>
);

/** Gas field rig with a flare stack; flare 0..1 = flame size. */
export const Rig: React.FC<{ flare: number; t: number }> = ({ flare, t }) => (
  <g>
    <path d="M -90 0 L 0 -360 L 90 0" fill="none" stroke="#9AA3B2" strokeWidth={10} strokeLinejoin="round" />
    {[-280, -200, -120, -40].map((y, i) => <line key={y} x1={-(90 * (-y / 360)) + 0} y1={y} x2={90 * (-y / 360)} y2={y} stroke="#9AA3B2" strokeWidth={6} opacity={0.9 - i * 0.1} />)}
    <path d="M -70 -80 L 50 -200 M 70 -80 L -50 -200" stroke="#9AA3B2" strokeWidth={5} opacity={0.7} />
    <rect x={-120} y={-20} width={240} height={20} rx={4} fill="#4A4F5C" {...S} />
    <rect x={150} y={-300} width={16} height={300} fill="#6B6F7A" {...S} strokeWidth={3} />
    {flare > 0.02 ? (
      <g transform={`translate(158 -300) scale(${flare} ${flare * (1 + Math.sin(t * 14) * 0.08)})`}>
        <path d="M -30 0 Q -34 -50 0 -100 Q 34 -50 30 0 Z" fill="#FF8C1A" />
        <path d="M -14 0 Q -14 -30 0 -56 Q 14 -30 14 0 Z" fill="#FFE08A" />
      </g>
    ) : null}
  </g>
);

/** Spherical storage tank on legs with a label underneath (label drawn by caller). */
export const Tank: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <line x1={-50} y1={0} x2={-40} y2={-70} stroke={T.metal} strokeWidth={8} />
    <line x1={50} y1={0} x2={40} y2={-70} stroke={T.metal} strokeWidth={8} />
    <circle cx={0} cy={-150} r={90} fill={color} {...S} />
    <path d="M -55 -200 Q -30 -228 6 -232" stroke="#fff" strokeWidth={10} opacity={0.3} fill="none" strokeLinecap="round" />
  </g>
);

/** Balance scale. tilt in degrees (+ = left pan lower). Pans hang from beam ends at ±220. */
export const Scale: React.FC<{ tilt: number; left?: React.ReactNode; right?: React.ReactNode }> = ({ tilt, left, right }) => {
  const r = (tilt * Math.PI) / 180;
  const lx = -220 * Math.cos(r), ly = -220 * Math.sin(r) * -1;
  const rx = 220 * Math.cos(r), ry = 220 * Math.sin(r) * -1;
  // beam pivot at (0,-420)
  const pan = (x: number, y: number, content: React.ReactNode) => (
    <g transform={`translate(${x} ${-420 + y})`}>
      <line x1={0} y1={0} x2={-80} y2={150} stroke={T.metal} strokeWidth={4} />
      <line x1={0} y1={0} x2={80} y2={150} stroke={T.metal} strokeWidth={4} />
      <path d="M -110 150 Q 0 210 110 150 Z" fill="#B8BFCC" {...S} />
      <g transform="translate(0 150)">{content}</g>
    </g>
  );
  return (
    <g>
      <rect x={-90} y={-24} width={180} height={24} rx={6} fill="#6B6F7A" {...S} />
      <rect x={-14} y={-420} width={28} height={400} fill="#9AA3B2" {...S} />
      <g transform={`translate(0 -420) rotate(${-tilt})`}>
        <rect x={-240} y={-10} width={480} height={20} rx={10} fill="#D8D2C0" {...S} />
      </g>
      <circle cx={0} cy={-420} r={16} fill={T.warn} {...S} />
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
    </g>
  );
};

export const Coin: React.FC<{ r?: number }> = ({ r = 26 }) => (
  <g>
    <circle r={r} fill="#E8B23A" {...S} strokeWidth={3} />
    <circle r={r * 0.68} fill="none" stroke="#C9962A" strokeWidth={3} />
    <text y={r * 0.34} textAnchor="middle" fontSize={r} fontWeight={900} fill="#8C6418" fontFamily="sans-serif">৳</text>
  </g>
);

/** Generic banknote (no real design). Centre origin. */
export const Note: React.FC = () => (
  <g>
    <rect x={-70} y={-36} width={140} height={72} rx={8} fill="#4E9A6A" {...S} strokeWidth={3} />
    <rect x={-58} y={-26} width={116} height={52} rx={6} fill="none" stroke="#2F6B45" strokeWidth={3} />
    <text y={14} textAnchor="middle" fontSize={40} fontWeight={900} fill="#2F6B45" fontFamily="sans-serif">৳</text>
  </g>
);

export const Wallet: React.FC = () => (
  <g>
    <rect x={-110} y={-140} width={220} height={140} rx={22} fill="#7A5638" {...S} />
    <rect x={20} y={-100} width={100} height={60} rx={16} fill="#5E4129" {...S} />
    <circle cx={70} cy={-70} r={10} fill="#D8C08A" />
  </g>
);

/** Cooking pot with a lid. lid 0 = lid lifted off to the right, 1 = closed. */
export const Pot: React.FC<{ lid: number }> = ({ lid }) => (
  <g>
    <path d="M -110 -120 L 110 -120 L 96 0 L -96 0 Z" fill="#9AA3B2" {...S} />
    <rect x={-136} y={-108} width={30} height={14} rx={6} fill="#6B6F7A" {...S} strokeWidth={3} />
    <rect x={106} y={-108} width={30} height={14} rx={6} fill="#6B6F7A" {...S} strokeWidth={3} />
    <g transform={`translate(${(1 - lid) * 170} ${-(1 - lid) * 90}) rotate(${(1 - lid) * 18})`}>
      <path d="M -118 -120 Q 0 -176 118 -120 Z" fill="#B8BFCC" {...S} />
      <rect x={-18} y={-168} width={36} height={18} rx={8} fill="#2A2F3A" {...S} strokeWidth={3} />
    </g>
  </g>
);

export const PressureCooker: React.FC<{ t: number; steam?: boolean }> = ({ t, steam = true }) => (
  <g>
    <rect x={-100} y={-150} width={200} height={150} rx={26} fill="#B8BFCC" {...S} />
    <path d="M -104 -150 Q 0 -190 104 -150 Z" fill="#9AA3B2" {...S} />
    <rect x={100} y={-168} width={150} height={26} rx={12} fill="#2A2F3A" {...S} />
    <rect x={-12} y={-210} width={24} height={30} rx={6} fill="#2A2F3A" {...S} strokeWidth={3} />
    {steam ? [0, 1, 2].map((k) => {
      const ph = ((t * 0.9 + k / 3) % 1);
      return <circle key={k} cx={Math.sin(ph * 6 + k) * 14} cy={-230 - ph * 160} r={16 + ph * 22} fill="#fff" opacity={0.35 * (1 - ph)} />;
    }) : null}
  </g>
);

/** Green CNG/autogas three-wheeler (generic). Width ≈ 300. */
export const AutoRickshaw: React.FC<{ wheelRot?: number }> = ({ wheelRot = 0 }) => (
  <g>
    <path d="M -140 -50 L -140 -200 Q -140 -236 -100 -238 L 80 -238 Q 120 -236 124 -200 L 150 -96 L 150 -50 Z" fill="#2E8B57" {...S} />
    <path d="M 70 -220 L 116 -200 L 136 -110 L 70 -110 Z" fill={T.glass} {...S} strokeWidth={3} />
    <rect x={-120} y={-206} width={170} height={96} rx={10} fill="#1F6B42" {...S} strokeWidth={3} />
    <rect x={-150} y={-250} width={290} height={20} rx={8} fill="#1F6B42" {...S} />
    {[[-96, 34], [118, 30]].map(([cx, r]) => (
      <g key={cx} transform={`translate(${cx} -34)`}>
        <circle r={r} fill="#1D1D22" {...S} />
        <g transform={`rotate(${wheelRot})`}><circle r={r * 0.4} fill={T.metal} /><line x1={-r * 0.4} y1={0} x2={r * 0.4} y2={0} stroke="#1D1D22" strokeWidth={5} /></g>
      </g>
    ))}
  </g>
);

/** Fuel dispenser (autogas pump). Height ≈ 260. */
export const Pump: React.FC = () => (
  <g>
    <rect x={-60} y={-260} width={120} height={260} rx={14} fill="#D8D2C0" {...S} />
    <rect x={-42} y={-232} width={84} height={60} rx={8} fill="#1D2A36" {...S} strokeWidth={3} />
    <path d="M 60 -150 Q 110 -150 110 -90 L 110 -40" stroke={T.line} strokeWidth={8} fill="none" />
    <rect x={98} y={-44} width={24} height={44} rx={6} fill="#2A2F3A" {...S} strokeWidth={3} />
  </g>
);

export const Factory: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M -170 0 L -170 -170 L -90 -120 L -90 -170 L -10 -120 L -10 -170 L 70 -120 L 70 0 Z" fill="#4A4F5C" {...S} />
    <rect x={90} y={-280} width={50} height={280} fill="#6B6F7A" {...S} />
    {[0, 1, 2].map((k) => { const ph = ((t * 0.5 + k / 3) % 1); return <circle key={k} cx={115 + ph * 40} cy={-300 - ph * 150} r={20 + ph * 30} fill="#8A8A92" opacity={0.4 * (1 - ph)} />; })}
    {[-140, -60, 20].map((x) => <rect key={x} x={x} y={-90} width={44} height={44} rx={4} fill="rgba(232,152,8,0.5)" />)}
  </g>
);

/** Regulator office (generic building with columns). Label drawn by caller. */
export const Office: React.FC = () => (
  <g>
    <path d="M -220 -300 L 0 -380 L 220 -300 Z" fill="#D8D2C0" {...S} />
    <rect x={-210} y={-300} width={420} height={30} fill="#C9C2AE" {...S} />
    {[-160, -80, 0, 80, 160].map((x) => <rect key={x} x={x - 18} y={-270} width={36} height={230} fill="#E8E2D0" {...S} strokeWidth={3} />)}
    <rect x={-230} y={-40} width={460} height={40} fill="#C9C2AE" {...S} />
  </g>
);

/** Proposal paper (centre-bottom origin). Text drawn by caller. */
export const Paper: React.FC = () => (
  <g>
    <rect x={-170} y={-420} width={340} height={420} rx={10} fill="#F2EEE3" {...S} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-130} y1={-300 + i * 34} x2={i % 3 === 2 ? 40 : 130} y2={-300 + i * 34} stroke="#8A8A92" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);

export const Magnifier: React.FC = () => (
  <g>
    <circle r={70} fill="rgba(90,200,250,0.12)" stroke="#D8D2C0" strokeWidth={14} />
    <line x1={50} y1={50} x2={130} y2={130} stroke="#7A5638" strokeWidth={24} strokeLinecap="round" />
  </g>
);

/** Small pictogram ship (for counting cargoes). Centre origin, width ≈ 60. */
export const MiniShip: React.FC<{ color: string }> = ({ color }) => (
  <g>
    <path d="M -30 -6 L 30 -6 L 24 8 L -26 8 Z" fill={color} />
    <path d="M -18 -6 A 8 8 0 0 1 -2 -6 Z M 2 -6 A 8 8 0 0 1 18 -6 Z" fill={color} />
    <rect x={18} y={-20} width={8} height={14} fill={color} />
  </g>
);
