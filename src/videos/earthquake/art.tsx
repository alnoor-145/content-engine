import React from "react";
import { T } from "./core";

// Icon-style flat 2D art (skill illustration-kit). Every piece: origin (0,0) = bottom-centre
// (where it touches the ground), fill + 4px outline, whole-object animation only.
const S = { stroke: T.line, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ── Person ──────────────────────────────────────────────────────────────
export type Pose = "stand" | "walk" | "sit" | "scared" | "crouch" | "cover" | "hold" | "run" | "calm";
type PersonProps = { pose?: Pose; cloth?: string; hair?: string; skin?: string; scale?: number; flip?: boolean; dim?: number; long?: boolean };

const Arm: React.FC<{ d: string; skin: string }> = ({ d, skin }) => (
  <>
    <path d={d} stroke={T.line} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={skin} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);
const Leg: React.FC<{ d: string; color: string }> = ({ d, color }) => (
  <>
    <path d={d} stroke={T.line} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);
const Head: React.FC<{ x: number; y: number; skin: string; hair: string; face?: "smile" | "o" | "flat"; long?: boolean }> = ({ x, y, skin, hair, face = "smile", long }) => (
  <g transform={`translate(${x} ${y})`}>
    {long ? <path d="M -32 -4 Q -36 40 -20 46 L 20 46 Q 36 40 32 -4 Z" fill={hair} /> : null}
    <circle r={30} fill={skin} {...S} />
    <path d="M -30 -4 Q -28 -36 0 -36 Q 28 -36 30 -4 Q 12 -20 -30 -4 Z" fill={hair} />
    <circle cx={-10} cy={2} r={3.5} fill={T.line} />
    <circle cx={10} cy={2} r={3.5} fill={T.line} />
    {face === "o" ? <ellipse cx={0} cy={15} rx={6} ry={7} fill={T.line} /> : face === "flat" ? <line x1={-8} y1={15} x2={8} y2={15} stroke={T.line} strokeWidth={3.5} strokeLinecap="round" /> : <path d="M -9 13 Q 0 20 9 13" stroke={T.line} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
  </g>
);

export const Person: React.FC<PersonProps> = ({ pose = "stand", cloth = T.cloth1, hair = T.hair, skin = T.skin, scale = 1, flip, dim = 1, long }) => {
  const pants = "#2B2F3A";
  let body: React.ReactNode;
  switch (pose) {
    case "sit":
      body = (<>
        <Leg d="M -12 -78 L 40 -78 L 40 -8" color={pants} />
        <Leg d="M 8 -78 L 56 -78 L 56 -8" color={pants} />
        <rect x={-34} y={-150} width={64} height={82} rx={24} fill={cloth} {...S} />
        <Arm d="M 18 -132 L 46 -96" skin={skin} />
        <Head x={0} y={-180} skin={skin} hair={hair} long={long} />
      </>);
      break;
    case "scared":
      body = (<>
        <Leg d="M -12 -70 L -16 -6" color={pants} /><Leg d="M 12 -70 L 16 -6" color={pants} />
        <rect x={-33} y={-142} width={66} height={80} rx={26} fill={cloth} {...S} />
        <Arm d="M -28 -126 L -52 -168 L -40 -196" skin={skin} /><Arm d="M 28 -126 L 52 -168 L 40 -196" skin={skin} />
        <Head x={0} y={-172} skin={skin} hair={hair} face="o" long={long} />
      </>);
      break;
    case "crouch":
      body = (<>
        <Leg d="M -10 -46 L 26 -30 L 6 -6" color={pants} /><Leg d="M 12 -46 L 44 -26 L 30 -6" color={pants} />
        <rect x={-30} y={-112} width={62} height={72} rx={24} fill={cloth} {...S} transform="rotate(18 0 -76)" />
        <Arm d="M 14 -96 L 44 -60 L 52 -10" skin={skin} />
        <Head x={22} y={-134} skin={skin} hair={hair} face="flat" long={long} />
      </>);
      break;
    case "cover":
      body = (<>
        <Leg d="M -14 -40 L 22 -26 L 4 -6" color={pants} /><Leg d="M 8 -40 L 42 -22 L 28 -6" color={pants} />
        <rect x={-30} y={-100} width={62} height={68} rx={24} fill={cloth} {...S} transform="rotate(34 0 -66)" />
        <Head x={36} y={-104} skin={skin} hair={hair} face="flat" long={long} />
        <Arm d="M 0 -96 L 26 -142 L 62 -120" skin={skin} /><Arm d="M 14 -86 L 50 -132 L 74 -100" skin={skin} />
      </>);
      break;
    case "hold":
      body = (<>
        <Leg d="M -14 -40 L 22 -26 L 4 -6" color={pants} /><Leg d="M 8 -40 L 42 -22 L 28 -6" color={pants} />
        <rect x={-30} y={-100} width={62} height={68} rx={24} fill={cloth} {...S} transform="rotate(30 0 -66)" />
        <Head x={34} y={-108} skin={skin} hair={hair} face="flat" long={long} />
        <Arm d="M 6 -96 L 30 -144 L 64 -124" skin={skin} />
        <Arm d="M 20 -78 L 64 -70 L 96 -76" skin={skin} />
      </>);
      break;
    case "run":
      body = (<>
        <Leg d="M -6 -72 L -40 -40 L -58 -8" color={pants} /><Leg d="M 8 -72 L 36 -40 L 30 -6" color={pants} />
        <rect x={-30} y={-146} width={62} height={80} rx={24} fill={cloth} {...S} transform="rotate(16 0 -106)" />
        <Arm d="M 12 -128 L 52 -110 L 66 -136" skin={skin} /><Arm d="M -14 -126 L -46 -104 L -64 -116" skin={skin} />
        <Head x={22} y={-176} skin={skin} hair={hair} face="o" long={long} />
      </>);
      break;
    case "walk":
    case "calm":
      body = (<>
        <Leg d="M -8 -70 L -24 -6" color={pants} /><Leg d="M 8 -70 L 22 -6" color={pants} />
        <rect x={-33} y={-142} width={66} height={80} rx={26} fill={cloth} {...S} />
        <Arm d="M -28 -126 L -40 -76" skin={skin} /><Arm d="M 28 -126 L 42 -78" skin={skin} />
        <Head x={0} y={-172} skin={skin} hair={hair} long={long} />
      </>);
      break;
    default:
      body = (<>
        <Leg d="M -12 -70 L -14 -6" color={pants} /><Leg d="M 12 -70 L 14 -6" color={pants} />
        <rect x={-33} y={-142} width={66} height={80} rx={26} fill={cloth} {...S} />
        <Arm d="M -28 -126 L -38 -72" skin={skin} /><Arm d="M 28 -126 L 38 -72" skin={skin} />
        <Head x={0} y={-172} skin={skin} hair={hair} long={long} />
      </>);
  }
  return <g transform={`scale(${(flip ? -1 : 1) * scale} ${scale})`} opacity={dim}>{body}</g>;
};

// ── Room pieces ─────────────────────────────────────────────────────────
export const Fan: React.FC<{ swing: number; spin: number }> = ({ swing, spin }) => (
  // origin = ceiling mount
  <g transform={`rotate(${swing})`}>
    <line x1={0} y1={0} x2={0} y2={120} stroke={T.metal} strokeWidth={10} />
    <g transform="translate(0 130) scale(1 0.32)">
      <g transform={`rotate(${spin})`}>
        {[0, 120, 240].map((a) => <path key={a} d="M 0 -14 L 190 -30 Q 205 0 190 30 L 0 14 Z" fill="#B8BFCC" stroke={T.line} strokeWidth={8} transform={`rotate(${a})`} />)}
      </g>
    </g>
    <ellipse cx={0} cy={130} rx={34} ry={20} fill={T.metal} {...S} />
  </g>
);

export const Almirah: React.FC<{ tilt?: number; bolted?: number; glow?: string }> = ({ tilt = 0, bolted = 0, glow }) => (
  <g transform={`rotate(${tilt})`} style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
    <rect x={-95} y={-420} width={190} height={420} rx={8} fill={T.wood} {...S} />
    <line x1={0} y1={-410} x2={0} y2={-30} stroke={T.line} strokeWidth={4} />
    <rect x={-80} y={-400} width={72} height={360} rx={4} fill={T.wood2} opacity={0.5} />
    <rect x={8} y={-400} width={72} height={360} rx={4} fill={T.wood2} opacity={0.5} />
    <rect x={-16} y={-240} width={8} height={40} rx={3} fill="#D8C08A" /><rect x={8} y={-240} width={8} height={40} rx={3} fill="#D8C08A" />
    <rect x={-95} y={-30} width={190} height={30} fill={T.wood2} {...S} />
    {bolted > 0 ? (
      <g opacity={bolted}>
        {[-340, -120].map((y) => (
          <g key={y}>
            <rect x={95} y={y} width={46} height={20} rx={4} fill={T.metal} {...S} strokeWidth={3} />
            <circle cx={128} cy={y + 10} r={5} fill={T.line} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

export const Bookshelf: React.FC<{ bolted?: number; heavyLow?: number; glow?: string }> = ({ bolted = 0, heavyLow = 0, glow }) => {
  // heavy box moves from top shelf (0) to bottom shelf (1)
  const boxY = -330 + heavyLow * 260;
  return (
    <g style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
      <rect x={-90} y={-380} width={180} height={380} rx={6} fill={T.wood} {...S} />
      {[-290, -200, -110].map((y) => <rect key={y} x={-84} y={y} width={168} height={12} fill={T.wood2} />)}
      {[-370, -280, -190].map((y, i) => (
        <g key={y}>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-76 + k * 20 + (i % 2) * 40} y={y + 30} width={16} height={50} rx={2} fill={[T.cloth1, T.cloth2, T.cloth3, T.warn][(k + i) % 4]} stroke={T.line} strokeWidth={2} />)}
        </g>
      ))}
      <rect x={10} y={boxY} width={70} height={60} rx={4} fill="#8C6B4A" {...S} />
      <line x1={10} y1={boxY + 20} x2={80} y2={boxY + 20} stroke={T.line} strokeWidth={3} />
      {bolted > 0 ? (
        <g opacity={bolted}>
          {[-330, -110].map((y) => (
            <g key={y}><rect x={-136} y={y} width={46} height={20} rx={4} fill={T.metal} {...S} strokeWidth={3} /><circle cx={-122} cy={y + 10} r={5} fill={T.line} /></g>
          ))}
        </g>
      ) : null}
    </g>
  );
};

export const Window: React.FC<{ glow?: string; w?: number; h?: number }> = ({ glow, w = 220, h = 260 }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill="#3B6E8F" {...S} strokeWidth={6} />
    <circle cx={w / 4} cy={-h * 0.72} r={22} fill="#F2D27A" opacity={0.85} />
    <line x1={0} y1={-h} x2={0} y2={0} stroke={T.line} strokeWidth={6} />
    <line x1={-w / 2} y1={-h / 2} x2={w / 2} y2={-h / 2} stroke={T.line} strokeWidth={6} />
    <path d={`M ${-w / 2 + 16} ${-h + 20} L ${-w / 2 + 50} ${-h + 20} L ${-w / 2 + 16} ${-h + 60} Z`} fill="#fff" opacity={0.25} />
  </g>
);

export const Mirror: React.FC<{ glow?: string }> = ({ glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
    <ellipse cx={0} cy={-110} rx={62} ry={100} fill="#BFD3E0" stroke={T.wood} strokeWidth={14} />
    <ellipse cx={0} cy={-110} rx={62} ry={100} fill="none" stroke={T.line} strokeWidth={4} />
    <path d="M -30 -170 L -6 -170 L -36 -120 Z" fill="#fff" opacity={0.6} />
  </g>
);

export const HangingLamp: React.FC<{ swing?: number; glow?: string }> = ({ swing = 0, glow }) => (
  // origin = ceiling
  <g transform={`rotate(${swing})`} style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
    <line x1={0} y1={0} x2={0} y2={150} stroke={T.metal} strokeWidth={5} />
    <path d="M -60 210 L -30 150 L 30 150 L 60 210 Z" fill="#D9A441" {...S} />
    <ellipse cx={0} cy={214} rx={20} ry={10} fill="#FFE8A3" />
  </g>
);

export const WallClock: React.FC<{ h?: number; m?: number }> = ({ h = 10, m = 30 }) => {
  const ma = (m / 60) * 360;
  const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  return (
    <g>
      <circle r={58} fill="#F2F2F4" stroke={T.line} strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-46} x2={0} y2={-38} stroke={T.line} strokeWidth={4} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-26} stroke={T.line} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ha})`} />
      <line x1={0} y1={0} x2={0} y2={-40} stroke={T.bad} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ma})`} />
      <circle r={5} fill={T.line} />
    </g>
  );
};

export const Chair: React.FC = () => (
  <g>
    <rect x={-40} y={-90} width={120} height={18} rx={6} fill={T.wood} {...S} />
    <rect x={-44} y={-220} width={18} height={150} rx={6} fill={T.wood} {...S} />
    <line x1={-30} y1={-72} x2={-30} y2={0} stroke={T.wood2} strokeWidth={12} strokeLinecap="round" />
    <line x1={66} y1={-72} x2={66} y2={0} stroke={T.wood2} strokeWidth={12} strokeLinecap="round" />
  </g>
);

export const Table: React.FC<{ w?: number; glow?: string }> = ({ w = 320, glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
    <rect x={-w / 2} y={-190} width={w} height={34} rx={8} fill={T.wood} {...S} />
    <rect x={-w / 2 + 18} y={-158} width={24} height={158} rx={6} fill={T.wood2} {...S} />
    <rect x={w / 2 - 42} y={-158} width={24} height={158} rx={6} fill={T.wood2} {...S} />
  </g>
);

export const Stairs: React.FC<{ steps?: number; glow?: string }> = ({ steps = 6, glow }) => {
  const sw = 60, sh = 46;
  const d = ["M 0 0"];
  for (let i = 0; i < steps; i++) d.push(`L ${i * sw} ${-(i + 1) * sh} L ${(i + 1) * sw} ${-(i + 1) * sh}`);
  d.push(`L ${steps * sw} 0 Z`);
  return (
    <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
      <path d={d.join(" ")} fill="#3A3842" {...S} />
      <path d={`M 10 -60 L ${steps * sw - 10} ${-steps * sh - 60}`} stroke={T.metal} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

export const LiftDoor: React.FC<{ glow?: string }> = ({ glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
    <rect x={-90} y={-300} width={180} height={300} rx={6} fill="#4A4F5C" {...S} />
    <line x1={0} y1={-290} x2={0} y2={0} stroke={T.line} strokeWidth={4} />
    <rect x={-80} y={-290} width={74} height={286} fill={T.metal} opacity={0.35} />
    <rect x={6} y={-290} width={74} height={286} fill={T.metal} opacity={0.35} />
    <rect x={110} y={-190} width={36} height={70} rx={8} fill="#2A2730" {...S} strokeWidth={3} />
    <path d="M 128 -178 L 120 -164 L 136 -164 Z" fill={T.accent} /><path d="M 128 -132 L 120 -146 L 136 -146 Z" fill={T.muted} />
    <text x={0} y={-320} textAnchor="middle" fontSize={32} fontWeight={800} fill={T.muted} fontFamily="sans-serif">LIFT</text>
  </g>
);

// ── Outdoor pieces ──────────────────────────────────────────────────────
export const Building: React.FC<{ w: number; h: number; fill?: string; lit?: number[]; dim?: number; cracks?: number; glow?: string; balcony?: boolean; railingGone?: boolean }> =
  ({ w, h, fill = "#2E3442", lit = [], dim = 1, cracks = 0, glow, balcony, railingGone }) => {
    const cols = Math.max(1, Math.floor((w - 12) / 46));
    const rows = Math.max(1, Math.floor((h - 40) / 62));
    const x0 = (w - cols * 46) / 2;
    return (
      <g transform={`translate(${-w / 2} ${-h})`} opacity={dim} style={glow ? { filter: `drop-shadow(0 0 18px ${glow})` } : undefined}>
        <rect width={w} height={h} rx={6} fill={fill} {...S} />
        <rect x={-8} y={-14} width={w + 16} height={18} rx={4} fill={T.wall2} {...S} strokeWidth={3} />
        {Array.from({ length: rows * cols }, (_, k) => {
          const r = Math.floor(k / cols), c = k % cols;
          return <rect key={k} x={x0 + c * 46 + 8} y={24 + r * 62} width={30} height={38} rx={3} fill={lit.includes(k) ? "rgba(232,152,8,0.55)" : "rgba(255,255,255,0.08)"} />;
        })}
        {balcony ? (
          <g transform={`translate(${w * 0.5} ${h * 0.34})`}>
            <rect x={-80} y={0} width={160} height={14} fill={T.wall2} {...S} strokeWidth={3} />
            {!railingGone ? <g>{[-70, -40, -10, 20, 50, 70].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={-46} stroke={T.metal} strokeWidth={5} />)}<line x1={-76} y1={-46} x2={76} y2={-46} stroke={T.metal} strokeWidth={7} strokeLinecap="round" /></g> : null}
          </g>
        ) : null}
        {cracks > 0 ? (
          <path d={`M ${w * 0.3} ${h * 0.05} L ${w * 0.42} ${h * 0.2} L ${w * 0.33} ${h * 0.34} L ${w * 0.5} ${h * 0.52} L ${w * 0.44} ${h * 0.7} M ${w * 0.42} ${h * 0.2} L ${w * 0.58} ${h * 0.26} M ${w * 0.7} ${h * 0.4} L ${w * 0.62} ${h * 0.55} L ${w * 0.75} ${h * 0.66}`}
            fill="none" stroke={T.bad} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={2000} strokeDashoffset={2000 * (1 - cracks)} />
        ) : null}
      </g>
    );
  };

/** A loose railing piece (for the falling moment): origin = its centre. */
export const RailingPiece: React.FC = () => (
  <g>
    {[-70, -40, -10, 20, 50, 70].map((x) => <line key={x} x1={x} y1={23} x2={x} y2={-23} stroke={T.metal} strokeWidth={5} />)}
    <line x1={-76} y1={-23} x2={76} y2={-23} stroke={T.metal} strokeWidth={7} strokeLinecap="round" />
  </g>
);

export const Wall: React.FC<{ w?: number; h?: number; glow?: string }> = ({ w = 220, h = 140, glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
    <rect x={-w / 2} y={-h} width={w} height={h} fill="#8A5A44" {...S} />
    {Array.from({ length: Math.floor(h / 28) }, (_, r) => (
      <g key={r}>{Array.from({ length: Math.ceil(w / 56) + 1 }, (_, c) => <rect key={c} x={-w / 2 + c * 56 - (r % 2) * 28} y={-h + r * 28} width={56} height={28} fill="none" stroke="#6E4434" strokeWidth={3} />)}</g>
    ))}
  </g>
);

export const Pole: React.FC<{ h?: number; glow?: string }> = ({ h = 460, glow }) => (
  <g style={glow ? { filter: `drop-shadow(0 0 16px ${glow})` } : undefined}>
    <rect x={-10} y={-h} width={20} height={h} rx={4} fill="#6B6F7A" {...S} />
    <rect x={-70} y={-h + 30} width={140} height={14} rx={4} fill="#6B6F7A" {...S} strokeWidth={3} />
    {[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={-h + 26} r={7} fill="#D8D2C0" {...S} strokeWidth={2} />)}
  </g>
);

export const Wires: React.FC<{ x1: number; x2: number; y: number; sag?: number; color?: string }> = ({ x1, x2, y, sag = 60, color = "#1E1E24" }) => (
  <g>{[-60, 0, 60].map((o) => <path key={o} d={`M ${x1 + o} ${y} Q ${(x1 + x2) / 2} ${y + sag} ${x2 + o} ${y}`} stroke={color} strokeWidth={4} fill="none" />)}</g>
);

export const Car: React.FC<{ body?: string; withDriver?: boolean; wheelRot?: number }> = ({ body = T.cloth1, withDriver, wheelRot = 0 }) => (
  <g>
    <path d="M -150 -40 L -150 -86 Q -146 -100 -126 -102 L -76 -104 L -40 -150 Q -32 -158 -20 -158 L 70 -158 Q 84 -158 92 -146 L 120 -104 L 140 -100 Q 156 -96 156 -80 L 156 -40 Z" fill={body} {...S} />
    <path d="M -28 -142 L 30 -142 L 30 -106 L -60 -106 Z" fill={T.glass} {...S} strokeWidth={3} />
    <path d="M 42 -142 L 76 -142 L 102 -106 L 42 -106 Z" fill={T.glass} {...S} strokeWidth={3} />
    {withDriver ? <g transform="translate(6 -104) scale(0.36)"><circle cy={-60} r={30} fill={T.skin} {...S} /><path d="M -30 -64 Q -28 -96 0 -96 Q 28 -96 30 -64 Q 12 -80 -30 -64 Z" fill={T.hair} /></g> : null}
    <rect x={140} y={-88} width={16} height={12} rx={3} fill="#FFE08A" />
    {[-96, 100].map((cx) => (
      <g key={cx} transform={`translate(${cx} -38)`}>
        <circle r={34} fill="#1D1D22" {...S} />
        <g transform={`rotate(${wheelRot})`}><circle r={14} fill={T.metal} /><line x1={-14} y1={0} x2={14} y2={0} stroke="#1D1D22" strokeWidth={5} /></g>
      </g>
    ))}
  </g>
);

export const Tree: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-12} y={-120} width={24} height={120} rx={6} fill={T.wood2} {...S} />
    <circle cx={0} cy={-170} r={70} fill="#2F7A4A" {...S} />
    <circle cx={-48} cy={-130} r={46} fill="#2F7A4A" {...S} />
    <circle cx={50} cy={-132} r={48} fill="#2F7A4A" {...S} />
  </g>
);

// ── Home safety pieces ──────────────────────────────────────────────────
export const Stove: React.FC<{ flame: number; t: number }> = ({ flame, t }) => (
  <g>
    <rect x={-120} y={-60} width={240} height={60} rx={10} fill="#3A3D46" {...S} />
    {[-60, 60].map((x) => <ellipse key={x} cx={x} cy={-62} rx={44} ry={10} fill="#22242A" {...S} strokeWidth={3} />)}
    {flame > 0.01 ? [-60, 60].map((x) => (
      <g key={x} transform={`translate(${x} -66) scale(${flame} ${flame * (1 + Math.sin(t * 18 + x) * 0.08)})`}>
        <path d="M -30 0 Q -26 -40 0 -64 Q 26 -40 30 0 Z" fill="#4DA3FF" opacity={0.9} />
        <path d="M -14 0 Q -12 -24 0 -38 Q 12 -24 14 0 Z" fill="#BFE3FF" />
      </g>
    )) : null}
    <circle cx={-90} cy={-30} r={10} fill={T.metal} {...S} strokeWidth={2} /><circle cx={90} cy={-30} r={10} fill={T.metal} {...S} strokeWidth={2} />
  </g>
);

export const MainSwitch: React.FC<{ down: number }> = ({ down }) => (
  <g>
    <rect x={-80} y={-200} width={160} height={200} rx={12} fill="#D8D2C0" {...S} />
    <rect x={-40} y={-160} width={80} height={120} rx={10} fill="#3A3D46" {...S} strokeWidth={3} />
    <rect x={-22} y={-150 + down * 56} width={44} height={44} rx={8} fill={down > 0.5 ? T.bad : T.good} {...S} strokeWidth={3} />
    <text x={0} y={-176} textAnchor="middle" fontSize={22} fontWeight={800} fill={T.line} fontFamily="sans-serif">MAIN</text>
    <path d="M 0 -26 L -10 -10 L 2 -12 L -4 4" stroke={T.warn} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

export const Bag: React.FC = () => (
  <g>
    <path d="M -110 0 L -120 -230 Q -118 -270 -80 -274 L 80 -274 Q 118 -270 120 -230 L 110 0 Z" fill="#C2674A" {...S} />
    <path d="M -50 -274 Q -50 -330 0 -330 Q 50 -330 50 -274" stroke={T.line} strokeWidth={14} fill="none" />
    <rect x={-80} y={-150} width={160} height={100} rx={14} fill="#A65538" {...S} strokeWidth={3} />
    <path d="M -110 -200 L 110 -200" stroke={T.line} strokeWidth={4} />
  </g>
);
export const Torch: React.FC = () => (
  <g>
    <rect x={-22} y={-110} width={44} height={110} rx={10} fill="#3A3D46" {...S} />
    <path d="M -34 -110 L 34 -110 L 26 -150 L -26 -150 Z" fill="#9AA3B2" {...S} />
    <ellipse cx={0} cy={-150} rx={26} ry={8} fill="#FFE08A" />
  </g>
);
export const Bottle: React.FC = () => (
  <g>
    <rect x={-28} y={-130} width={56} height={130} rx={14} fill="#5AC8FA" opacity={0.85} {...S} />
    <rect x={-14} y={-160} width={28} height={32} rx={6} fill="#1E5F8A" {...S} />
    <rect x={-28} y={-90} width={56} height={34} fill="#fff" opacity={0.5} />
  </g>
);
export const FoodPack: React.FC = () => (
  <g>
    <path d="M -50 0 L -56 -120 L 56 -120 L 50 0 Z" fill="#E8B23A" {...S} />
    <path d="M -56 -120 L -46 -136 L 46 -136 L 56 -120" fill="#C9962A" {...S} />
    <circle cx={0} cy={-62} r={22} fill="#fff" opacity={0.6} />
  </g>
);
export const Papers: React.FC = () => (
  <g>
    <rect x={-50} y={-130} width={100} height={130} rx={6} fill="#F2F2F4" {...S} transform="rotate(-8)" />
    <rect x={-46} y={-136} width={100} height={130} rx={6} fill="#FFFFFF" {...S} />
    {[-110, -90, -70, -50].map((y) => <line key={y} x1={-30} y1={y} x2={34} y2={y} stroke={T.muted} strokeWidth={5} strokeLinecap="round" />)}
  </g>
);
export const Flag: React.FC<{ wave: number }> = ({ wave }) => (
  <g>
    <rect x={-6} y={-260} width={12} height={260} rx={4} fill={T.metal} {...S} strokeWidth={3} />
    <path d={`M 6 -256 Q ${50} ${-268 + wave * 10} 100 -250 L 100 -180 Q 50 ${-196 + wave * 10} 6 -186 Z`} fill={T.good} {...S} strokeWidth={3} />
  </g>
);
export const Bubble: React.FC<{ w?: number; h?: number; fill?: string }> = ({ w = 220, h = 150, fill = T.surfaceHi }) => (
  <g>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={30} fill={fill} stroke={T.data} strokeWidth={4} />
    <path d={`M -30 0 L -50 40 L 10 0 Z`} fill={fill} stroke={T.data} strokeWidth={4} strokeLinejoin="round" />
    {[-h * 0.68, -h * 0.42].map((y, i) => <line key={y} x1={-w / 2 + 34} y1={y} x2={w / 2 - 34 - i * 50} y2={y} stroke={T.muted} strokeWidth={10} strokeLinecap="round" />)}
  </g>
);
