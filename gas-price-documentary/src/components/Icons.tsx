import React from "react";
import { ART, C } from "../theme";
import { AutoRickshaw, Coin, Cylinder, Factory, Pot, PressureCooker, Ship, Wallet } from "./Art";

const S = { stroke: ART.line, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Gas stove with flames; flame 0..1. Origin bottom-centre. */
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
  </g>
);

export const UpArrow: React.FC<{ color?: string }> = ({ color = C.bad }) => (
  <g>
    <path d="M 0 -150 L 70 -70 L 30 -70 L 30 0 L -30 0 L -30 -70 L -70 -70 Z" fill={color} {...S} />
  </g>
);

/** Small icon in a 140×140 box, drawn by name (centre of box = origin). */
export const MiniIcon: React.FC<{ name: string; t: number }> = ({ name, t }) => {
  const at = (s: number, dy: number, el: React.ReactNode) => <g transform={`translate(0 ${dy}) scale(${s})`}>{el}</g>;
  switch (name) {
    case "up": return at(0.6, 45, <UpArrow />);
    case "ship": return at(0.27, 25, <Ship kind="lpg" />);
    case "stove": return at(0.45, 30, <Stove flame={1} t={t} />);
    case "auto": return at(0.38, 50, <AutoRickshaw />);
    case "factory": return at(0.36, 55, <Factory t={t} />);
    case "pot": return at(0.42, 45, <Pot lid={1} />);
    case "cooker": return at(0.34, 40, <PressureCooker t={t} />);
    case "cylinder": return at(0.36, 60, <Cylinder />);
    case "wallet": return at(0.5, 35, <Wallet />);
    case "coins": return <g>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${(k - 1) * 30} ${-k * 8 + 10})`}><Coin r={30} /></g>)}</g>;
    default: return <circle r={30} fill={C.muted} />;
  }
};
