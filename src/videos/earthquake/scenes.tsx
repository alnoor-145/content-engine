import React, { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { interpolate } from "remotion";
import { BRANDS } from "../../brand/theme";
import { COUNTRIES_HD } from "../../lib/geo";
import {
  Almirah, Bag, Bookshelf, Bottle, Bubble, Building, Car, Chair, Fan, Flag, FoodPack, HangingLamp, LiftDoor, MainSwitch, Mirror, Papers,
  Person, Pole, RailingPiece, Stairs, Stove, Table, Torch, Tree, Wall, WallClock, Window, Wires,
} from "./art";
import {
  BN, CheckMark, Chip, Headline, INOUT, L, Pop, RingPulse, Scene, StampIn, StepLabel, T, TabBar, Tag, W, WX, XMark,
  clamp, ramp, shake, toBn, useSpringAt, useT,
} from "./core";

const FLOOR = 1180;
const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={L.w} height={L.h} viewBox={`0 0 ${L.w} ${L.h}`} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>{children}</svg>
);
const G: React.FC<{ x: number; y: number; s?: number; r?: number; o?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, s = 1, r = 0, o = 1, children, style }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} style={style}>{children}</g>
);
/** Pop-in for SVG groups (rise + fade + scale, spring). */
const PopG: React.FC<{ at: number; x: number; y: number; s?: number; children: React.ReactNode; until?: number }> = ({ at, x, y, s = 1, children, until }) => {
  const t = useT();
  const sp = useSpringAt();
  const p = sp(at, "pop");
  if (p <= 0.001) return null;
  const out = until !== undefined ? 1 - ramp(t, until, 0.3) : 1;
  if (out <= 0.001) return null;
  return <G x={x} y={y + (1 - p) * 60 + (1 - out) * 20} s={s * (0.9 + 0.1 * Math.min(p, 1.05))} o={Math.min(1, p) * out}>{children}</G>;
};
const bob = (t: number, amp = 3, speed = 2) => Math.sin(t * speed) * amp;
const lerp = (t: number, a: number, d: number, from: number, to: number) => from + (to - from) * ramp(t, a, d, INOUT);

/** Interior: wall, ceiling, floor (shared by room scenes). */
const Room: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g>
    <rect x={0} y={300} width={L.w} height={FLOOR - 300} fill={T.wall} />
    <rect x={0} y={300} width={L.w} height={22} fill={T.wall2} />
    <rect x={0} y={FLOOR} width={L.w} height={130} fill={T.floor} />
    <line x1={0} y1={FLOOR} x2={L.w} y2={FLOOR} stroke={T.line} strokeWidth={6} />
    {Array.from({ length: 9 }, (_, i) => <line key={i} x1={i * 140 - 40} y1={FLOOR + 6} x2={i * 140 - 120} y2={FLOOR + 130} stroke="rgba(255,255,255,0.04)" strokeWidth={3} />)}
    {children}
  </g>
);
/** Seismic waves along the floor while shaking. */
const FloorWaves: React.FC<{ a: number; b: number; y?: number }> = ({ a, b, y = FLOOR + 40 }) => {
  const t = useT();
  if (t < a || t > b) return null;
  const env = interpolate(t, [a, a + 0.3, b - 0.4, b], [0, 1, 1, 0], clamp);
  const d = Array.from({ length: 28 }, (_, i) => `${i === 0 ? "M" : "L"} ${i * 40} ${y + Math.sin(i * 0.9 - t * 14) * 12 * env}`).join(" ");
  return <path d={d} stroke={T.warn} strokeWidth={5} fill="none" opacity={0.7 * env} />;
};

// ═════════ S1: the room shakes [0 – 10.8] ═════════
export const S1: React.FC = () => {
  const t = useT();
  const a = W(8), b = W(21) + 0.2;
  const sh = shake(t, a, b, 14);
  const scared = t >= a + 0.25;
  const qDim = ramp(t, W(18), 0.3) * (1 - ramp(t, W(21), 0.3));
  return (
    <Scene from={0} to={10.8}>
      <Svg>
        <G x={sh.x} y={sh.y}>
          <Room>
            <G x={250} y={520}><WallClock h={10} m={30} /></G>
            <G x={560} y={800}><Window w={240} h={300} /></G>
            <G x={560} y={322}><Fan swing={Math.sin(t * 6) * 14 * sh.env} spin={t * 900} /></G>
            <G x={880} y={FLOOR} r={Math.sin(t * 9) * 4 * sh.env}><Almirah /></G>
            <G x={250} y={FLOOR}>
              {scared ? null : <Chair />}
              <G x={scared ? 20 : 0} y={scared ? 0 : bob(t, 2)}>
                <Person pose={scared ? "scared" : "sit"} scale={1.25} cloth={T.cloth1} />
              </G>
            </G>
          </Room>
          <FloorWaves a={a} b={b} />
        </G>
      </Svg>
      <Pop at={W(1)} x={L.margin} y={380} anchor="left" until={W(16) - 0.3}><Chip tone="data" big={`${toBn(10)}:${toBn(30)}`} small="সকাল" /></Pop>
      <Pop at={W(8)} x={L.w - L.margin} y={380} anchor="right" until={W(18)}><Tag tone="warn">মেঝে কাঁপছে</Tag></Pop>
      <Timer26 at={W(16)} x={L.margin + 10} y={380} until={W(21)} />
      {qDim > 0 ? <div style={{ position: "absolute", inset: 0, background: `rgba(10,9,12,${0.55 * qDim})` }} /> : null}
      <Pop at={W(18)} x={540} y={760} until={W(21)}><Headline size={92} color={T.accent}>এখন কী করবেন?</Headline></Pop>
    </Scene>
  );
};

/** Timer chip: ring fills, number counts to 26 (skill timer chip). */
const Timer26: React.FC<{ at: number; x: number; y: number; until?: number; dur?: number; label?: string }> = ({ at, x, y, until, dur = 1.4, label = "সেকেন্ড" }) => {
  const t = useT();
  const p = ramp(t, at, dur, INOUT);
  const n = Math.round(26 * (1 - Math.pow(1 - p, 3)));
  return (
    <Pop at={at} x={x} y={y} anchor="left" until={until}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 26px 14px 16px", borderRadius: 24, background: "#121116", border: `2px solid ${T.data}`, boxShadow: `0 0 18px ${T.data}44` }}>
        <svg width={96} height={96} viewBox="-50 -50 100 100">
          <circle r={40} fill="none" stroke={T.surfaceHi} strokeWidth={8} />
          <circle r={40} fill="none" stroke={T.data} strokeWidth={8} strokeLinecap="round" strokeDasharray={251} strokeDashoffset={251 * (1 - p)} transform="rotate(-90)" />
          <line x1={0} y1={0} x2={0} y2={-30} stroke={T.text} strokeWidth={5} strokeLinecap="round" transform={`rotate(${p * 360})`} />
        </svg>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 64, color: T.data }}>{toBn(n)}</span>
          <span style={{ fontFamily: BN, fontWeight: 600, fontSize: 28, color: T.muted }}>{label}</span>
        </div>
      </div>
    </Pop>
  );
};

// ═════════ Map helpers ═════════
const BD = COUNTRIES_HD.find((c) => c.properties.name === "Bangladesh")!;
const NEAR = COUNTRIES_HD.filter((c) => ["India", "Myanmar", "Nepal", "Bhutan", "China"].includes(c.properties.name));
const MapLayer: React.FC<{ box: [[number, number], [number, number]]; fitTo: "bd" | [[number, number], [number, number]]; children?: (proj: (lonlat: [number, number]) => [number, number]) => React.ReactNode; dim?: number }> = ({ box, fitTo, children, dim = 1 }) => {
  const { pathBD, pathsNear, proj } = useMemo(() => {
    const target = fitTo === "bd" ? BD : ({ type: "MultiPoint", coordinates: [fitTo[0], fitTo[1]] } as never);
    const pr = geoMercator().fitExtent(box, target);
    const gp = geoPath(pr);
    return { pathBD: gp(BD) ?? "", pathsNear: NEAR.map((c) => gp(c) ?? ""), proj: (ll: [number, number]) => pr(ll) as [number, number] };
  }, [box, fitTo]);
  return (
    <g opacity={dim}>
      {pathsNear.map((d, i) => <path key={i} d={d} fill="#15161C" stroke="rgba(255,255,255,0.08)" strokeWidth={2} />)}
      <path d={pathBD} fill={T.surfaceHi} stroke={T.data} strokeWidth={3} strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${T.data}55)` }} />
      {children?.(proj)}
    </g>
  );
};
const MADHABDI: [number, number] = [90.73, 23.96];
const DHAKA: [number, number] = [90.41, 23.81];
const NARAYANGANJ: [number, number] = [90.5, 23.62];
const NARSINGDI: [number, number] = [90.72, 23.92];

const Pin: React.FC<{ at: number; p: [number, number]; color?: string; label?: string; labelSide?: "left" | "right" }> = ({ at, p, color = T.bad, label, labelSide = "right" }) => {
  const sp = useSpringAt();
  const k = sp(at, "pop");
  if (k <= 0.001) return null;
  return (
    <g transform={`translate(${p[0]} ${p[1] - (1 - Math.min(k, 1)) * 60})`} opacity={Math.min(1, k)}>
      <path d="M 0 0 C -10 -18 -26 -30 -26 -50 A 26 26 0 1 1 26 -50 C 26 -30 10 -18 0 0 Z" fill={color} stroke={T.line} strokeWidth={4} />
      <circle cy={-50} r={10} fill="#fff" />
      {label ? (
        <g transform={`translate(${labelSide === "right" ? 36 : -36} -50)`}>
          <text x={0} y={12} textAnchor={labelSide === "right" ? "start" : "end"} fontFamily={BN} fontWeight={700} fontSize={36} fill={T.text} stroke={T.bg} strokeWidth={8} paintOrder="stroke">{label}</text>
        </g>
      ) : null}
    </g>
  );
};

// ═════════ S2: when & where (+ mid CTA) [10.8 – 30.8] ═════════
export const S2: React.FC = () => {
  const t = useT();
  const cta = ramp(t, W(58), 0.3) * (1 - ramp(t, W(64), 0.3));
  return (
    <Scene from={10.8} to={30.8}>
      <Svg>
        <MapLayer box={[[110, 470], [970, 1270]]} fitTo="bd" dim={1 - 0.6 * cta}>
          {(proj) => {
            const m = proj(MADHABDI);
            const d = proj(DHAKA);
            return (
              <g>
                <circle cx={d[0]} cy={d[1]} r={9} fill={T.muted} />
                <text x={d[0] - 18} y={d[1] + 8} textAnchor="end" fontFamily={BN} fontWeight={600} fontSize={30} fill={T.muted}>ঢাকা</text>
                <RingPulse at={W(44)} x={m[0]} y={m[1]} r={34} color={T.bad} />
                <RingPulse at={W(44) + 0.4} x={m[0]} y={m[1]} r={60} color={T.warn} period={1.6} />
                <Pin at={W(44)} p={m} label="মাধবদী, নরসিংদী" />
              </g>
            );
          }}
        </MapLayer>
      </Svg>
      <Pop at={W(26)} x={L.margin} y={360} anchor="left"><Chip tone="data" big={`${toBn(21)} নভেম্বর`} small="শুক্রবার" size={0.85} /></Pop>
      <Pop at={W(29)} x={L.w - L.margin} y={360} anchor="right"><Chip tone="data" big={`${toBn(10)}:${toBn(38)}`} small="সকাল" size={0.85} /></Pop>
      <Pop at={W(36)} x={L.margin} y={1180} anchor="left">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
          <span style={{ fontFamily: BN, fontWeight: 600, fontSize: 26, color: T.muted }}>আবহাওয়া অধিদপ্তর · মাত্রা</span>
          <MagChip at={WX(41)} />
        </div>
      </Pop>
      <Timer26 at={W(50)} x={L.w - L.margin - 330} y={1190} label="সেকেন্ড (প্রায়)" />
      {cta > 0 ? <FollowPill at={W(59)} clickAt={WX(61)} y={820} /> : null}
    </Scene>
  );
};
const MagChip: React.FC<{ at: number }> = ({ at }) => {
  const t = useT();
  const p = ramp(t, at, 1.0, INOUT);
  const v = (5.7 * (1 - Math.pow(1 - p, 3))).toFixed(1);
  return <Chip tone="bad" big={toBn(v)} small="রিখটার" size={1.1} />;
};

/** Small follow/subscribe pill with cursor click (user's own channels). */
const FollowPill: React.FC<{ at: number; clickAt: number; y: number }> = ({ at, clickAt, y }) => {
  const t = useT();
  const clicked = t >= clickAt;
  const cur = ramp(t, at + 0.2, 0.6, INOUT);
  const press = clicked ? 1 - ramp(t, clickAt, 0.25) * 0.08 : 1;
  return (
    <Pop at={at} x={540} y={y}>
      <div style={{ position: "relative", display: "flex", gap: 16, transform: `scale(${press})` }}>
        <div style={{ padding: "18px 34px", borderRadius: 40, background: clicked ? T.accent : "transparent", border: `3px solid ${T.accent}`, color: clicked ? T.onAccent : T.accent, fontFamily: EN_FONT, fontWeight: 800, fontSize: 44 }}>{clicked ? "✓ Following" : "Follow"}</div>
        <div style={{ padding: "18px 34px", borderRadius: 40, background: clicked ? "#FF0000" : "transparent", border: "3px solid #FF0000", color: "#fff", fontFamily: EN_FONT, fontWeight: 800, fontSize: 44 }}>{clicked ? "✓ Subscribed" : "Subscribe"}</div>
        <svg width={70} height={90} style={{ position: "absolute", left: 160 + (1 - cur) * 300, top: 40 + (1 - cur) * 200 }} viewBox="0 0 40 56"><path d="M3 3 L3 41 L12.5 32 L19 47 L25.5 44.2 L19.2 29.8 L32 29.8 Z" fill="#0B0B0B" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" /></svg>
      </div>
    </Pop>
  );
};
const EN_FONT = `Poppins, ${BN}`;

// ═════════ S4: casualties (somber) [30.8 – 46.6] ═════════
export const S4: React.FC = () => {
  return (
    <Scene from={30.8} to={46.6}>
      <Svg>
        <MapLayer box={[[120, 330], [960, 920]]} fitTo={[[90.2, 23.5], [90.95, 24.08]]}>
          {(proj) => (
            <g>
              <Pin at={W(65)} p={proj(DHAKA)} color={T.muted} label="ঢাকা" labelSide="left" />
              <Pin at={W(66)} p={proj(NARAYANGANJ)} color={T.muted} label="নারায়ণগঞ্জ" />
              <Pin at={W(68)} p={proj(NARSINGDI)} color={T.muted} label="নরসিংদী" />
            </g>
          )}
        </MapLayer>
      </Svg>
      <Pop at={W(69)} x={540} y={960} until={W(72) - 0.2}><Tag tone="muted" size={1.2}>প্রাণহানি</Tag></Pop>
      <div style={{ position: "absolute", top: 1010, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22 }}>
        <ReportCard at={W(72)} label="প্রথম দিকের খবর" big={`${toBn(5)} জন`} bigAt={WX(77)} />
        <ReportCard at={W(78)} label="পরে কিছু প্রতিবেদনে" big={`${toBn(10)} জন`} bigAt={WX(81)} />
        <ReportCard at={W(85)} label="আহত" big="শতাধিক" bigAt={WX(87)} tone="warn" />
      </div>
      <StampIn at={WX(90)} x={540} y={1245} tone="warn" until={W(92)}>সংখ্যা সূত্রভেদে আলাদা</StampIn>
      <Pop at={W(92)} x={540} y={1245}><Chip tone="data" small="সঠিক হিসাব: সরকারি ঘোষণা দেখুন" icon={<span style={{ fontSize: 40 }}>📄</span>} /></Pop>
    </Scene>
  );
};
const ReportCard: React.FC<{ at: number; label: string; big: string; bigAt: number; tone?: "muted" | "warn" }> = ({ at, label, big, bigAt, tone = "muted" }) => {
  const t = useT();
  const sp = useSpringAt();
  const p = sp(at, "pop");
  const shown = t >= bigAt;
  const c = tone === "warn" ? T.warn : T.text;
  return (
    <div style={{ width: 300, height: 170, borderRadius: 24, background: T.surface, border: `2px solid ${tone === "warn" ? T.warn : T.border}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(p, 1)) * 40}px)` }}>
      <span style={{ fontFamily: BN, fontWeight: 600, fontSize: 26, color: T.muted }}>{label}</span>
      <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 60, color: c, opacity: shown ? 1 : 0.15 }}>{shown ? big : "—"}</span>
    </div>
  );
};

// ═════════ S5: panic is the danger [46.6 – 60.4] ═════════
export const S5: React.FC = () => {
  const t = useT();
  const brk = WX(114);
  const fallP = ramp(t, brk, 0.7, (x) => x * x);
  const balconyY = FLOOR - 780 + 780 * 0.34 - 23;
  const landed = t >= brk + 0.7;
  const hitDim = landed ? 0.35 : 1;
  const crowdAt = W(119);
  const walkersOut = 1 - ramp(t, crowdAt - 0.3, 0.4);
  return (
    <Scene from={46.6} to={60.4}>
      <Svg>
        {/* back skyline */}
        {[[90, 300, 520], [250, 200, 640], [420, 240, 470]].map(([x, w, h], i) => <G key={i} x={x} y={FLOOR} o={0.35}><Building w={w} h={h} fill="#20242E" /></G>)}
        <G x={790} y={FLOOR}><Building w={360} h={780} balcony railingGone={t >= brk} lit={[3, 8, 14]} /></G>
        {/* street */}
        <rect x={0} y={FLOOR} width={L.w} height={26} fill="#4A4752" />
        <rect x={0} y={FLOOR + 26} width={L.w} height={104} fill="#2A2730" />
        <line x1={0} y1={FLOOR + 78} x2={L.w} y2={FLOOR + 78} stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeDasharray="44 36" />
        {/* falling railing */}
        {t >= brk && !landed ? <G x={790 - 60 * fallP} y={balconyY + (FLOOR - 30 - balconyY) * fallP} r={-50 * fallP}><RailingPiece /></G> : null}
        {landed ? <G x={730} y={FLOOR - 12} r={-8}><RailingPiece /></G> : null}
        <RingPulse at={brk + 0.7} x={730} y={FLOOR - 10} r={40} color={T.bad} loops={2} />
        {/* three pedestrians */}
        <g opacity={walkersOut}>
          {[0, 1, 2].map((i) => {
            const x = lerp(t, 46.6, brk + 0.6 - 46.6, -80 - i * 110, 610 - i * 110);
            return <G key={i} x={x} y={FLOOR + (i === 1 ? 4 : 0) + bob(t * 4, 3)} o={hitDim}><Person pose="walk" scale={1} cloth={[T.cloth2, T.cloth3, T.cloth1][i]} long={i === 1} /></G>;
          })}
        </g>
        {/* panicked crowd */}
        {t >= crowdAt ? [0, 1, 2, 3, 4].map((i) => {
          const dir = i % 2 ? -1 : 1;
          const x0 = i % 2 ? 1150 : -100;
          const x = lerp(t, crowdAt + i * 0.12, 1.4, x0, 300 + i * 110);
          return (
            <g key={i}>
              <ellipse cx={x} cy={FLOOR + 6} rx={70} ry={12} fill={T.bad} opacity={0.35} />
              <G x={x} y={FLOOR + bob(t * 6 + i, 4)}><Person pose="run" flip={dir < 0} scale={0.95} cloth={[T.cloth1, T.cloth2, T.cloth3, "#8E5BB5", T.warn][i]} /></G>
            </g>
          );
        }) : null}
        {t >= crowdAt + 1.2 ? [0, 1].map((k) => <RingPulse key={k} at={crowdAt + 1.2 + k * 0.4} x={470 + k * 120} y={FLOOR - 120} r={26} color={T.bad} loops={3} />) : null}
      </Svg>
      <Pop at={W(104)} x={540} y={360}><Headline size={84}><span style={{ color: T.bad }}>আতঙ্কই</span> বিপদ বাড়ায়</Headline></Pop>
      <Pop at={W(110)} x={L.w - L.margin} y={470} anchor="right"><Tag tone="data">কসাইটুলি, ঢাকা</Tag></Pop>
      <Pop at={WX(114)} x={L.margin} y={470} anchor="left"><Tag tone="bad">রেলিং ভেঙে পড়ল</Tag></Pop>
      <Pop at={crowdAt} x={L.margin} y={1270} anchor="left"><Tag tone="bad">ভয়ে ছোটাছুটি → আহত</Tag></Pop>
    </Scene>
  );
};

// ═════════ S6: three steps [60.4 – 72.6] ═════════
export const S6: React.FC = () => {
  const t = useT();
  const s1 = W(140), s2 = W(142), s3 = W(145);
  const pose = t >= s3 ? "hold" : t >= s2 ? "cover" : t >= s1 ? "crouch" : "stand";
  const sh = shake(t, 60.6, 72.4, 4);
  const sp = useSpringAt();
  const swap = sp(t >= s3 ? s3 : t >= s2 ? s2 : t >= s1 ? s1 : 0, "snap");
  return (
    <Scene from={60.4} to={72.6}>
      <TabBar tabs={["নিচু হোন", "মাথা ঢাকুন", "ধরে থাকুন"]} activeAt={[s1, s2, s3]} from={W(138)} />
      <StepLabel text="বিশেষজ্ঞদের সাধারণ পরামর্শ" at={W(135)} />
      <Svg>
        <G x={sh.x} y={sh.y}>
          <Room>
            <G x={740} y={FLOOR}><Table w={340} /></G>
            <G x={430} y={FLOOR} s={1.55 * (0.96 + 0.04 * Math.min(1, swap))}><Person pose={pose} cloth={T.cloth3} /></G>
          </Room>
          <FloorWaves a={60.6} b={72.4} />
        </G>
      </Svg>
      <Pop at={60.5} x={540} y={420} until={W(138) - 0.1}><Headline size={70}>কাঁপুনি শুরু হলে কী করবেন?</Headline></Pop>
      <div style={{ position: "absolute", top: 1250, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {["DROP", "COVER", "HOLD"].map((w, i) => {
          const at = WX(152 + i);
          const p = sp(at, "pop");
          return <div key={w} style={{ opacity: Math.min(1, p), transform: `translateY(${(1 - Math.min(p, 1)) * 30}px)`, padding: "10px 26px", borderRadius: 18, background: T.accent, color: T.onAccent, fontFamily: EN_FONT, fontWeight: 800, fontSize: 40 }}>{w}</div>;
        })}
      </div>
    </Scene>
  );
};

// ═════════ S7a: indoors — under the table, away from hazards [72.6 – 83.6] ═════════
export const S7a: React.FC = () => {
  const t = useT();
  const toTable = lerp(t, W(157), 1.0, 200, 470);
  const noTable = ramp(t, W(162), 0.5);
  const tableX = 470;
  const pose = t >= W(159) ? "cover" : "walk";
  const px = t >= W(165) ? lerp(t, W(165), 0.6, toTable, 300) : toTable;
  const haz = (i: number) => (t >= W(i) ? T.bad : undefined);
  const awayFrom = ramp(t, W(180), 0.4);
  return (
    <Scene from={72.6} to={83.6}>
      <StepLabel text="ঘরে থাকলে" at={72.7} />
      <Svg>
        <Room>
          <G x={170} y={760}><Window w={200} h={260} glow={haz(173)} /></G>
          <G x={460} y={760}><Mirror glow={haz(174)} /></G>
          <G x={680} y={322}><HangingLamp swing={Math.sin(t * 4) * 6} glow={haz(175)} /></G>
          <G x={920} y={FLOOR}><Almirah glow={haz(178)} tilt={Math.sin(t * 7) * 1.5} /></G>
          <G x={tableX} y={FLOOR} o={1 - noTable}><Table w={330} /></G>
          <G x={px} y={FLOOR} s={1.15}><Person pose={pose} cloth={T.cloth1} /></G>
        </Room>
        {[173, 174, 175, 178].map((i) => <RingPulse key={i} at={W(i)} x={[170, 460, 680, 920][[173, 174, 175, 178].indexOf(i)]} y={[630, 650, 545, 970][[173, 174, 175, 178].indexOf(i)]} r={28} color={T.bad} loops={2} />)}
      </Svg>
      <Pop at={W(157)} x={540} y={400} until={W(162)}><Chip tone="good" small="মজবুত টেবিলের নিচে" /></Pop>
      <Pop at={W(162)} x={540} y={400} until={W(173)}><Chip tone="data" small="টেবিল নেই? মেঝেতে বসে মাথা আর ঘাড় ঢাকুন" /></Pop>
      <Pop at={W(173)} x={540} y={400}><Chip tone="bad" small={awayFrom > 0 ? "এগুলো থেকে দূরে থাকুন" : "জানালা · আয়না · ঝোলানো জিনিস · আলমারি"} /></Pop>
    </Scene>
  );
};

// ═════════ S7b: no stairs, no lift; what injures most [83.6 – 92.0] ═════════
export const S7b: React.FC = () => {
  const t = useT();
  const runX = lerp(t, W(185), 1.2, 140, 300);
  const fallY = lerp(t, W(199), 0.6, 700, 1110);
  return (
    <Scene from={83.6} to={92.0}>
      <StepLabel text="কাঁপুনির মাঝখানে" at={83.7} />
      <Svg>
        <Room>
          <G x={80} y={FLOOR}><Stairs steps={7} glow={t >= W(185) ? T.bad : undefined} /></G>
          <G x={runX} y={FLOOR - (runX - 80) * (46 / 60) + 10} o={t >= W(185) ? 1 : 0}><Person pose="run" scale={0.95} cloth={T.cloth2} /></G>
          <G x={830} y={FLOOR}><LiftDoor glow={t >= W(190) ? T.bad : undefined} /></G>
        </Room>
        <XMark at={W(187)} x={300} y={760} r={52} />
        <XMark at={W(191)} x={830} y={720} r={52} />
        {/* injury causes */}
        {t >= W(196) ? (
          <g opacity={ramp(t, W(196), 0.3)}>
            {[0, 1, 2].map((i) => <G key={i} x={470 + i * 50 + Math.sin(t * 10 + i) * 6} y={FLOOR} s={0.7}><Person pose="run" flip={i === 1} cloth={[T.cloth1, T.cloth3, "#8E5BB5"][i]} /></G>)}
            <ellipse cx={520} cy={FLOOR + 6} rx={110} ry={14} fill={T.bad} opacity={0.35} />
          </g>
        ) : null}
        {t >= W(199) ? <G x={620} y={fallY} r={(fallY - 700) * 0.1}><rect x={-36} y={-36} width={72} height={60} rx={6} fill="#8C6B4A" stroke={T.line} strokeWidth={4} /></G> : null}
      </Svg>
      <Pop at={W(185)} x={300} y={430} until={W(193)}><Tag tone="bad">সিঁড়িতে দৌড় নয়</Tag></Pop>
      <Pop at={W(190)} x={830} y={430} until={W(193)}><Tag tone="bad">lift একদম না</Tag></Pop>
      <Pop at={W(193)} x={540} y={420}><Headline size={60}>বেশিরভাগ আঘাত</Headline></Pop>
      <Pop at={W(196)} x={L.margin} y={520} anchor="left"><Tag tone="bad">ভিড়ের ধাক্কা</Tag></Pop>
      <Pop at={W(199)} x={L.w - L.margin} y={520} anchor="right"><Tag tone="bad">ওপর থেকে পড়া জিনিস</Tag></Pop>
    </Scene>
  );
};

// ═════════ S8: outdoors and in a car [92.0 – 100.5] ═════════
export const S8: React.FC = () => {
  const t = useT();
  const carPhase = W(215);
  const outdoorO = 1 - ramp(t, carPhase - 0.2, 0.4);
  const carO = ramp(t, carPhase - 0.2, 0.4);
  const walkX = lerp(t, W(205), 1.0, 360, 560);
  const stop = W(219) + 0.4;
  const carX = lerp(t, carPhase, stop - carPhase, -200, 600);
  const moving = t < stop;
  return (
    <Scene from={92.0} to={100.5}>
      <StepLabel text={t < carPhase ? "বাইরে থাকলে" : "গাড়িতে থাকলে"} at={92.1} />
      <Svg>
        <rect x={0} y={FLOOR} width={L.w} height={130} fill="#2C3A2A" />
        <line x1={0} y1={FLOOR} x2={L.w} y2={FLOOR} stroke={T.line} strokeWidth={6} />
        <g opacity={outdoorO}>
          <G x={150} y={FLOOR}><Building w={250} h={620} glow={t >= W(208) ? T.bad : undefined} lit={[2, 7]} /></G>
          <G x={340} y={FLOOR}><Wall w={130} h={160} glow={t >= W(209) ? T.bad : undefined} /></G>
          <G x={930} y={FLOOR}><Pole h={500} glow={t >= W(211) ? T.bad : undefined} /></G>
          <Wires x1={930} x2={1200} y={FLOOR - 474} />
          <Wires x1={-200} x2={930} y={FLOOR - 474} sag={90} color={t >= W(211) ? T.bad : "#1E1E24"} />
          <ellipse cx={600} cy={FLOOR + 30} rx={200} ry={40} fill="none" stroke={T.good} strokeWidth={5} strokeDasharray="18 14" opacity={ramp(t, W(205), 0.3)} />
          <G x={walkX} y={FLOOR + bob(t * 5, 3) * (t < W(205) + 1 ? 1 : 0)}><Person pose={t < W(205) + 1 ? "walk" : "stand"} cloth={T.cloth2} /></G>
          <CheckMark at={W(207)} x={walkX} y={FLOOR - 260} />
        </g>
        <g opacity={carO}>
          <G x={300} y={FLOOR - 20} o={0.4}><Tree s={1.2} /></G>
          <rect x={0} y={FLOOR} width={L.w} height={60} fill="#3A3842" />
          <line x1={0} y1={FLOOR + 30} x2={L.w} y2={FLOOR + 30} stroke="rgba(255,255,255,0.35)" strokeWidth={6} strokeDasharray="44 36" strokeDashoffset={moving ? -t * 300 : 0} />
          <G x={carX} y={FLOOR + 10 + (moving ? bob(t * 6, 2) : 0)} s={1.3}><Car withDriver body={T.cloth1} wheelRot={moving ? t * 600 : 0} /></G>
          <CheckMark at={W(220)} x={600} y={FLOOR - 270} />
        </g>
      </Svg>
      <Pop at={W(205)} x={540} y={420} until={carPhase - 0.2}><Chip tone="good" small="খোলা জায়গায় যান" /></Pop>
      <Pop at={W(208)} x={540} y={520} until={carPhase - 0.2}><Tag tone="bad">ভবন · দেয়াল · বিদ্যুতের তার থেকে দূরে</Tag></Pop>
      <Pop at={W(217)} x={540} y={420}><Chip tone="good" small="নিরাপদ জায়গায় থামিয়ে ভেতরেই থাকুন" /></Pop>
    </Scene>
  );
};

// ═════════ S9a: after shaking stops [100.5 – 108.4] ═════════
export const S9a: React.FC = () => {
  const t = useT();
  const flame = 1 - ramp(t, WX(236), 0.4);
  const lever = ramp(t, WX(239), 0.35, INOUT);
  const family: [number, string, boolean, number][] = [[380, T.cloth1, false, 1.05], [520, T.cloth2, true, 1.0], [640, T.cloth3, false, 0.7]];
  return (
    <Scene from={100.5} to={108.4}>
      <StepLabel text="কাঁপুনি থামলে" at={100.6} />
      <Svg>
        <Room>
          {family.map(([x, c, long, s], i) => <G key={i} x={x} y={FLOOR} s={s}><Person pose="calm" cloth={c} long={long} /></G>)}
          {family.map(([x, , , s], i) => <CheckMark key={i} at={W(229) + i * 0.35} x={x} y={FLOOR - 250 * s} r={32} />)}
          <G x={170} y={FLOOR}><rect x={-140} y={-110} width={280} height={110} fill={T.wall2} stroke={T.line} strokeWidth={4} /></G>
          <G x={170} y={FLOOR - 110}><Stove flame={flame} t={t} /></G>
          <G x={900} y={760}><MainSwitch down={lever} /></G>
        </Room>
        <G x={130} y={560} o={1 - ramp(t, W(228), 0.3)}>
          <Person pose="run" cloth={T.cloth2} scale={0.9} />
        </G>
        <XMark at={W(226)} x={150} y={460} r={46} />
      </Svg>
      <Pop at={W(222)} x={540} y={400} until={W(228)}><Chip tone="bad" small="সাথে সাথে ছুটবেন না" /></Pop>
      <Pop at={W(228)} x={540} y={400} until={W(234)}><Chip tone="good" small="আগে নিজেকে আর পরিবারকে দেখুন" /></Pop>
      <Pop at={W(234)} x={L.margin} y={1260} anchor="left"><Tag tone={flame < 0.5 ? "good" : "warn"}>গ্যাসের চুলা বন্ধ</Tag></Pop>
      <Pop at={W(238)} x={L.w - L.margin} y={1260} anchor="right"><Tag tone={lever > 0.5 ? "good" : "warn"}>main switch নামান</Tag></Pop>
    </Scene>
  );
};

// ═════════ S9b: calmly down the stairs; aftershocks [108.4 – 114.7] ═════════
export const S9b: React.FC = () => {
  const t = useT();
  const p = ramp(t, W(242), 2.4, INOUT);
  // Stairs rise to the right from x=440 (7 steps × 60 wide × 46 high). Walk down from the top
  // step (x≈850) along the steps to the bottom, then left onto the open ground.
  const x = interpolate(p, [0, 0.75, 1], [850, 440, 230]);
  const y = x > 440 ? FLOOR - Math.ceil((x - 440) / 60) * 46 : FLOOR;
  const sh = shake(t, W(253), W(256) + 0.5, 5);
  return (
    <Scene from={108.4} to={114.7}>
      <Svg>
        <G x={sh.x} y={sh.y}>
          <rect x={0} y={FLOOR} width={L.w} height={130} fill="#2C3A2A" />
          <line x1={0} y1={FLOOR} x2={L.w} y2={FLOOR} stroke={T.line} strokeWidth={6} />
          <G x={440} y={FLOOR}><Stairs steps={7} /></G>
          <ellipse cx={230} cy={FLOOR + 30} rx={170} ry={36} fill="none" stroke={T.good} strokeWidth={5} strokeDasharray="18 14" opacity={ramp(t, W(246), 0.3)} />
          <G x={x} y={y + bob(t * 5, 3) * (p > 0 && p < 1 ? 1 : 0)}><Person pose={p > 0 && p < 1 ? "walk" : "calm"} flip cloth={T.cloth3} /></G>
          <FloorWaves a={W(253)} b={W(256) + 0.5} />
        </G>
      </Svg>
      <Pop at={W(242)} x={540} y={400} until={W(249)}><Chip tone="good" small="শান্তভাবে সিঁড়ি দিয়ে নেমে খোলা জায়গায়" /></Pop>
      <Pop at={W(249)} x={540} y={400}><Chip tone="warn" small="পরে আবার ছোট কাঁপুনি আসতে পারে" /></Pop>
    </Scene>
  );
};

// ═════════ S10a: secure furniture [114.7 – 121.6] ═════════
export const S10a: React.FC = () => {
  const t = useT();
  const bolt = ramp(t, W(264), 0.5);
  const low = ramp(t, W(268), 1.2, INOUT);
  return (
    <Scene from={114.7} to={121.6}>
      <StepLabel text="আগে থেকেই প্রস্তুতি" at={W(257)} />
      <Svg>
        <Room>
          <G x={330} y={FLOOR} s={1.2}><Almirah bolted={bolt} glow={bolt > 0.5 ? T.good : undefined} /></G>
          <G x={760} y={FLOOR} s={1.25}><Bookshelf bolted={bolt} heavyLow={low} glow={low > 0.9 ? T.good : undefined} /></G>
        </Room>
        <CheckMark at={W(266)} x={330} y={FLOOR - 560} r={34} />
        <CheckMark at={W(271)} x={760} y={FLOOR - 540} r={34} />
      </Svg>
      <Pop at={W(261)} x={540} y={400} until={W(268)}><Chip tone="good" small="আলমারি আর bookshelf দেয়ালে আটকান" /></Pop>
      <Pop at={W(268)} x={540} y={400}><Chip tone="good" small="ভারী জিনিস নিচের তাকে" /></Pop>
    </Scene>
  );
};

// ═════════ S10b: emergency bag [121.6 – 126.2] ═════════
export const S10b: React.FC = () => {
  const t = useT();
  const items: [number, React.ReactNode, string][] = [[WX(275), <Torch key="t" />, "torch"], [WX(276), <Bottle key="b" />, "পানি"], [W(277), <FoodPack key="f" />, "শুকনো খাবার"], [W(280), <Papers key="p" />, "দরকারি কাগজ"]];
  return (
    <Scene from={121.6} to={126.2}>
      <StepLabel text="জরুরি ব্যাগ" at={121.7} />
      <Svg>
        <G x={540} y={FLOOR}><Bag /></G>
        {items.map(([at, node], i) => {
          const pop = ramp(t, at, 0.3);
          const drop = ramp(t, at + 0.7, 0.45, INOUT);
          if (pop <= 0) return null;
          const x0 = 200 + i * 225;
          const x = x0 + (540 - x0) * drop;
          const y = 760 + (FLOOR - 180 - 760) * drop;
          return <G key={i} x={x} y={y + (1 - pop) * 40} s={1 - drop * 0.5} o={pop * (1 - ramp(t, at + 1.05, 0.15))}>{node}</G>;
        })}
      </Svg>
      {items.map(([at, , label], i) => <Pop key={i} at={at} x={200 + i * 225} y={800} until={at + 0.9}><Tag tone="data" size={0.9}>{label}</Tag></Pop>)}
      <Pop at={W(273)} x={540} y={420}><Chip tone="good" small="একটা ব্যাগ গুছিয়ে রাখুন" /></Pop>
    </Scene>
  );
};

// ═════════ S10c: meeting point; cracked building; return when safe [126.2 – 134.4] ═════════
export const S10c: React.FC = () => {
  const t = useT();
  const walk = ramp(t, W(287), 1.4, INOUT);
  const crack = ramp(t, W(292), 0.8);
  const fam: [number, string, boolean, number][] = [[-80, T.cloth1, false, 1], [-200, T.cloth2, true, 0.95], [-300, T.cloth3, false, 0.68]];
  const bldO = ramp(t, W(292) - 0.3, 0.4);
  return (
    <Scene from={126.2} to={134.4}>
      <StepLabel text="পরিবারের পরিকল্পনা" at={126.3} />
      <Svg>
        <rect x={0} y={FLOOR} width={L.w} height={130} fill="#2C3A2A" />
        <line x1={0} y1={FLOOR} x2={L.w} y2={FLOOR} stroke={T.line} strokeWidth={6} />
        <G x={360} y={FLOOR}><Flag wave={Math.sin(t * 4)} /></G>
        <ellipse cx={360} cy={FLOOR + 30} rx={210} ry={40} fill="none" stroke={T.good} strokeWidth={5} strokeDasharray="18 14" />
        {fam.map(([x0, c, long, s], i) => {
          const x = x0 + (300 + i * 70 - x0) * walk;
          return <G key={i} x={x} y={FLOOR + (walk > 0 && walk < 1 ? bob(t * 5 + i, 3) : 0)} s={s}><Person pose={walk > 0 && walk < 1 ? "walk" : "calm"} cloth={c} long={long} /></G>;
        })}
        <G x={860} y={FLOOR} o={bldO}><Building w={300} h={640} cracks={crack} glow={crack > 0.5 && t < W(297) ? T.bad : undefined} lit={[4]} /></G>
        <XMark at={W(295)} x={860} y={720} r={56} />
        <CheckMark at={W(298)} x={860} y={480} r={46} />
      </Svg>
      <Pop at={W(285)} x={540} y={400} until={W(292)}><Chip tone="good" small="বিপদে সবাই কোথায় জড়ো হবেন, ঠিক রাখুন" /></Pop>
      <Pop at={W(292)} x={540} y={400} until={W(297)}><Chip tone="bad" small="ফাটল ধরা ভবনে ঢুকবেন না" /></Pop>
      <Pop at={W(297)} x={540} y={400}><Chip tone="good" small="প্রশাসন নিরাপদ বললে তবেই ফিরুন" /></Pop>
    </Scene>
  );
};

// ═════════ S11: decide today [134.4 – 139.2] ═════════
export const S11: React.FC = () => {
  const t = useT();
  const drain = ramp(t, WX(302), 2.2, INOUT);
  const n = Math.round(26 * (1 - drain));
  const sp = useSpringAt();
  const items = ["নিচু হোন · মাথা ঢাকুন · ধরে থাকুন", "জরুরি ব্যাগ", "জড়ো হওয়ার জায়গা"];
  return (
    <Scene from={134.4} to={139.2}>
      <Svg>
        <g transform="translate(540 600)">
          <circle r={210} fill="none" stroke={T.surfaceHi} strokeWidth={26} />
          <circle r={210} fill="none" stroke={T.data} strokeWidth={26} strokeLinecap="round" strokeDasharray={1319} strokeDashoffset={1319 * drain} transform="rotate(-90)" style={{ filter: `drop-shadow(0 0 16px ${T.data})` }} />
          <text y={30} textAnchor="middle" fontFamily={BN} fontWeight={700} fontSize={150} fill={T.text}>{toBn(n)}</text>
          <text y={100} textAnchor="middle" fontFamily={BN} fontWeight={600} fontSize={40} fill={T.muted}>সেকেন্ড</text>
        </g>
      </Svg>
      <Pop at={W(304)} x={540} y={340} until={W(312) - 0.2}><Tag tone="warn" size={1.2}>ভাবার সময় থাকে না</Tag></Pop>
      <Pop at={W(312)} x={540} y={340}><Headline size={72} color={T.accent}>আজই ঠিক করে রাখুন</Headline></Pop>
      <div style={{ position: "absolute", top: 900, left: 140, right: 140, display: "flex", flexDirection: "column", gap: 18 }}>
        {items.map((s, i) => {
          const p = sp(W(312) + i * 0.3, "pop");
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 18, padding: "14px 22px", borderRadius: 22, background: T.surface, border: `2px solid ${p > 0.5 ? T.good : T.border}`, opacity: Math.min(1, p), transform: `translateX(${(1 - Math.min(p, 1)) * -40}px)` }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: T.good, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 34, fontWeight: 900 }}>✓</div>
              <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 38, color: T.text }}>{s}</span>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

// ═════════ S12: comment, share, follow [139.2 – end] ═════════
export const S12: React.FC = () => {
  const t = useT();
  const shareP = ramp(t, W(327), 1.0, INOUT);
  const cardAt = W(333);
  const sceneOut = ramp(t, cardAt - 0.3, 0.4);
  const yt = BRANDS.youtube, fb = BRANDS.facebook;
  const clickYT = WX(340), clickFB = WX(338);
  return (
    <Scene from={139.2} to={999}>
      <Svg style={{ opacity: 1 - sceneOut }}>
        <PopG at={W(323)} x={300} y={760}><Bubble w={300} h={190} /></PopG>
        <G x={300} y={FLOOR} s={1.1}><Person pose="calm" cloth={T.cloth1} /></G>
        {/* share to elders */}
        {[0, 1, 2].map((i) => {
          const tx = 640 + i * 150;
          return (
            <g key={i}>
              {shareP > 0 ? <circle cx={360 + (tx - 360) * shareP} cy={900 - Math.sin(shareP * Math.PI) * 140} r={14} fill={T.data} style={{ filter: `drop-shadow(0 0 8px ${T.data})` }} opacity={shareP < 1 ? 1 : 0} /> : null}
              <PopG at={W(331) + i * 0.15} x={tx} y={FLOOR} s={0.9}><Person pose="calm" hair="#D8D8DC" cloth={[T.cloth3, T.cloth2, "#8E5BB5"][i]} long={i === 1} /></PopG>
            </g>
          );
        })}
      </Svg>
      <div style={{ opacity: 1 - sceneOut }}>
        <Pop at={W(316)} x={540} y={400} until={W(323) - 0.1}><Headline size={60}>সেদিন আপনি কোথায় ছিলেন?</Headline></Pop>
        <Pop at={W(323)} x={540} y={400}><Chip tone="data" small="কমেন্টে লিখুন" icon={<span style={{ fontSize: 40 }}>💬</span>} /></Pop>
        <Pop at={W(325)} x={830} y={600}><Tag tone="accent">বাসার বড়দের পাঠান</Tag></Pop>
      </div>
      <Pop at={cardAt} x={540} y={780}>
        <div style={{ width: 760, padding: 40, borderRadius: 32, background: T.surface, border: `2px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 26, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
          <div style={{ textAlign: "center", fontFamily: BN, fontWeight: 700, fontSize: 64, color: T.accent, textShadow: `0 0 24px ${T.accent}55` }}>শেয়ার করুন ↗</div>
          {[{ b: fb, click: clickFB, color: "#1877F2", on: "✓ Following", off: "Follow" }, { b: yt, click: clickYT, color: "#FF0000", on: "✓ Subscribed", off: "Subscribe" }].map(({ b, click, color, on, off }) => {
            const done = t >= click;
            return (
              <div key={b.platform} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ width: 76, height: 76, borderRadius: 38, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: EN_FONT, fontWeight: 900, fontSize: 38, color: "#fff" }}>{b.name.slice(0, 1)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: EN_FONT, fontWeight: 800, fontSize: 36, color: T.text }}>{b.name}</div>
                  <div style={{ fontFamily: EN_FONT, fontWeight: 500, fontSize: 24, color: T.muted }}>{b.platform === "youtube" ? `YouTube · ${b.handle}` : "Facebook"}</div>
                </div>
                <div style={{ padding: "14px 28px", borderRadius: 30, border: `3px solid ${color}`, background: done ? color : "transparent", color: "#fff", fontFamily: EN_FONT, fontWeight: 800, fontSize: 30, transform: `scale(${done ? 1 + 0.08 * (1 - ramp(t, click, 0.3)) : 1})` }}>{done ? on : off}</div>
              </div>
            );
          })}
        </div>
      </Pop>
      <Cursor from={[900, 1250]} path={[[860, 860], [860, 990]]} at={cardAt + 0.3} clicks={[clickFB, clickYT]} />
    </Scene>
  );
};

const Cursor: React.FC<{ from: [number, number]; path: [number, number][]; at: number; clicks: number[] }> = ({ from, path, at, clicks }) => {
  const t = useT();
  if (t < at) return null;
  const toFirst = ramp(t, at, Math.max(0.2, clicks[0] - at - 0.1), INOUT);
  let x = from[0] + (path[0][0] - from[0]) * toFirst;
  let y = from[1] + (path[0][1] - from[1]) * toFirst;
  if (clicks[1] !== undefined) {
    const k = ramp(t, clicks[0] + 0.2, Math.max(0.2, clicks[1] - clicks[0] - 0.3), INOUT);
    x += (path[1][0] - path[0][0]) * k;
    y += (path[1][1] - path[0][1]) * k;
  }
  const press = clicks.some((c) => t >= c && t < c + 0.15) ? 0.85 : 1;
  return (
    <svg width={60} height={84} viewBox="0 0 40 56" style={{ position: "absolute", left: x, top: y, transform: `scale(${press})`, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.5))" }}>
      <path d="M3 3 L3 41 L12.5 32 L19 47 L25.5 44.2 L19.2 29.8 L32 29.8 Z" fill="#0B0B0B" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
    </svg>
  );
};
