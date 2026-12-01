import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { evolvePath, getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill } from "remotion";
import { feature } from "topojson-client";
import world50 from "world-atlas/countries-50m.json";
import { AutoRickshaw, Counter, Cylinder, Magnifier, Pump, Rig, Sea, Ship } from "../components/Art";
import { At, Chip, Rise, Title } from "../components/Common";
import { INOUT, ramp, useEnter, useNow } from "../lib/helpers";
import { BN, C } from "../theme";
import type { SP } from "./TextScenes";

/* eslint-disable @typescript-eslint/no-explicit-any */
const COUNTRIES: any[] = (feature(world50 as any, (world50 as any).objects.countries) as any).features;

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>
);

// ═══ MapZoom: map + animated sea route + pulsing trouble spot ═══
export const MapZoom: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const box: [[number, number], [number, number]] = [[40, 380], [1040, 1220]];
  const { paths, proj, route } = useMemo(() => {
    const pr = geoMercator().fitExtent(box, { type: "MultiPoint", coordinates: data.fit } as any);
    const gp = geoPath(pr);
    const ps = COUNTRIES.map((c) => ({ d: gp(c) ?? "", name: c.properties.name as string }));
    const pts = (data.route as [number, number][]).map((ll) => pr(ll) as [number, number]);
    const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
    return { paths: ps, proj: (ll: [number, number]) => pr(ll) as [number, number], route: d };
  }, [data.fit, data.route]);
  const k = ramp(now, data.routeAt, data.routeDur ?? 3, INOUT);
  const ev = evolvePath(k, route);
  const len = getLength(route);
  const ship = k > 0 ? getPointAtLength(route, len * k) : null;
  const pulse = data.pulse ? proj(data.pulse.lonlat) : null;
  const ph = pulse && now >= data.pulse.at ? ((now - data.pulse.at) / 1.1) % 1 : -1;
  return (
    <AbsoluteFill>
      <Svg>
        <defs><clipPath id="mapclip"><rect x={0} y={330} width={1080} height={940} rx={24} /></clipPath></defs>
        <rect x={0} y={330} width={1080} height={940} rx={24} fill="#0E1A26" />
        <g clipPath="url(#mapclip)">
          {paths.map((p, i) => <path key={i} d={p.d} fill={(data.highlight ?? []).includes(p.name) ? "rgba(255,212,59,0.55)" : C.map} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />)}
        </g>
        <path d={route} fill="none" stroke={C.data} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} style={{ filter: `drop-shadow(0 0 8px ${C.data})` }} />
        {pulse && ph >= 0 ? [0, 0.5].map((o) => { const q = (ph + o) % 1; return <circle key={o} cx={pulse[0]} cy={pulse[1]} r={20 + q * 70} fill="none" stroke={C.bad} strokeWidth={6} opacity={0.8 * (1 - q)} />; }) : null}
        {pulse && ph >= 0 ? <circle cx={pulse[0]} cy={pulse[1]} r={14} fill={C.bad} /> : null}
        {ship ? <g transform={`translate(${ship.x} ${ship.y})`}><circle r={18} fill={C.accent} stroke={C.bg} strokeWidth={5} /></g> : null}
      </Svg>
      {(data.labels ?? []).map((l: any, i: number) => {
        const [x, y] = proj(l.lonlat);
        return (
          <div key={i} style={{ position: "absolute", left: x + (l.dx ?? 0) - 200, top: y + (l.dy ?? 0) - 30, width: 400, textAlign: "center", opacity: Math.min(1, enter(l.at)) }}>
            <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 40, color: l.tone === "bad" ? C.bad : C.text, padding: "4px 14px", borderRadius: 12, background: "rgba(11,11,16,0.8)" }}>{l.text}</span>
          </div>
        );
      })}
      {data.chip ? <At y={1240}><Rise p={enter(data.chip.at)}><Chip t={data.chip.tone}>{data.chip.text}</Chip></Rise></At> : null}
    </AbsoluteFill>
  );
};

// ═══ IconScene: drawn flat scenes (whole objects move) ═══
export const IconScene: React.FC<SP> = ({ data, start, end }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const GROUND = 1180;
  let art: React.ReactNode = null;
  if (data.scene === "auto") {
    const k = ramp(now, data.labelAt - 0.3, 1.6, INOUT);
    const x = -260 + (430 + 260) * k;
    const moving = k > 0 && k < 1;
    art = (
      <g>
        <rect x={0} y={GROUND} width={1080} height={120} fill="#2A2730" />
        <line x1={0} y1={GROUND + 60} x2={1080} y2={GROUND + 60} stroke="rgba(255,255,255,0.3)" strokeWidth={6} strokeDasharray="44 36" strokeDashoffset={moving ? -now * 300 : 0} />
        <g transform={`translate(830 ${GROUND}) scale(1.3)`}><Pump /></g>
        <g transform={`translate(${x} ${GROUND + (moving ? Math.sin(now * 20) * 2 : 0)}) scale(1.35)`}><AutoRickshaw wheelRot={moving ? now * 700 : 0} /></g>
      </g>
    );
  } else if (data.scene === "ship") {
    const k = (now - start) / Math.max(0.1, end - start);
    art = (
      <g>
        {[[200, 640], [760, 580], [520, 720]].map(([cx, cy], i) => <g key={i} opacity={0.35} transform={`translate(${cx + Math.sin(now * 0.3 + i) * 20} ${cy})`}><circle r={40} fill="#C8D3DD" /><circle cx={45} cy={10} r={32} fill="#C8D3DD" /><circle cx={-42} cy={12} r={28} fill="#C8D3DD" /></g>)}
        <Sea w={1080} t={now} y={1020} />
        <g transform={`translate(${180 + 640 * k} ${1040 + Math.sin(now * 2) * 5}) rotate(${Math.sin(now * 1.6) * 1.2}) scale(1.35)`}><Ship kind="lpg" /></g>
      </g>
    );
  } else if (data.scene === "rig") {
    const flare = 1 - 0.7 * ramp(now, data.shrinkAt ?? end, 1.0);
    art = (
      <g>
        <rect x={0} y={GROUND} width={1080} height={120} fill="#2C3A2A" />
        <g transform={`translate(330 ${GROUND}) scale(1.35)`}><Rig flare={flare} t={now} /></g>
        {[0, 1, 2, 3].map((i) => {
          const p = ramp(now, (data.shrinkAt ?? start) + i * 0.15, 0.4);
          const hgt = (260 - i * 50) * p;
          return <rect key={i} x={720 + i * 70} y={GROUND - 40 - hgt} width={50} height={hgt} rx={8} fill={i === 3 ? C.bad : C.data} opacity={0.9} />;
        })}
        <path d="M 720 820 L 990 990" stroke={C.bad} strokeWidth={8} strokeLinecap="round" opacity={ramp(now, (data.shrinkAt ?? end) + 0.6, 0.4)} />
        <path d="M 990 990 L 950 960 L 975 1012 Z" fill={C.bad} opacity={ramp(now, (data.shrinkAt ?? end) + 0.6, 0.4)} />
      </g>
    );
  } else if (data.scene === "pricecheck") {
    const mk = ramp(now, data.labelAt + 0.3, 1.6, INOUT);
    const ok = ramp(now, data.checkAt ?? end, 0.3);
    art = (
      <g>
        <g transform={`translate(540 ${GROUND})`}><Counter w={640} /></g>
        <g transform={`translate(430 ${GROUND - 166})`}><Cylinder /></g>
        <line x1={505} y1={GROUND - 470} x2={640} y2={GROUND - 520} stroke={C.muted} strokeWidth={4} />
        <g transform={`translate(${380 + 400 * mk} ${GROUND - 520 + Math.sin(now * 3) * 6}) rotate(-20)`}><Magnifier /></g>
        {ok > 0 ? <g transform={`translate(860 ${GROUND - 600}) scale(${ok})`}><circle r={46} fill={C.good} stroke="#0E0D12" strokeWidth={4} /><path d="M -20 0 L -4 16 L 22 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </g>
    );
  }
  return (
    <AbsoluteFill>
      <Svg>{art}</Svg>
      {data.scene === "pricecheck" ? (
        <div style={{ position: "absolute", left: 600, top: 1180 - 575, padding: "14px 24px", borderRadius: 14, background: C.paper, color: C.ink, fontFamily: BN, fontWeight: 700, fontSize: 38, transform: "rotate(6deg)", boxShadow: "0 8px 20px rgba(0,0,0,0.4)" }}>BERC-এর দাম</div>
      ) : null}
      <At y={420}><Rise p={enter(data.labelAt ?? start)}><Title size={58}>{data.label}</Title></Rise></At>
      {(data.chips ?? []).map((c: any, i: number) => <At key={i} y={545 + i * 100}><Rise p={enter(c.at)}><Chip t={c.tone}>{c.text}</Chip></Rise></At>)}
    </AbsoluteFill>
  );
};
