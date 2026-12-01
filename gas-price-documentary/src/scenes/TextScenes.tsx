import React from "react";
import { AbsoluteFill } from "remotion";
import { Coin, Cylinder, MiniShip, Scale, Wallet } from "../components/Art";
import { At, Chip, Highlight, Kicker, Rise, Title } from "../components/Common";
import { Stove } from "../components/Icons";
import { countAt, fmtBn, INOUT, ramp, useEnter, useNow } from "../lib/helpers";
import { BN, C, EN, F, Tone, tone } from "../theme";

/* eslint-disable @typescript-eslint/no-explicit-any */
export type SP = { data: any; start: number; end: number };

const Svg: React.FC<{ children: React.ReactNode; o?: number; blur?: number }> = ({ children, o = 1, blur = 0 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o, filter: blur ? `blur(${blur}px)` : undefined, overflow: "visible" }}>{children}</svg>
);

const BigIcon: React.FC<{ name?: string; now: number }> = ({ name, now }) => {
  if (!name) return null;
  const el = name === "cylinder" ? <Cylinder /> : name === "wallet" ? <Wallet /> : name === "coins" ? <g>{[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${(k % 2) * 60 - 30} ${-k * 22})`}><Coin r={46} /></g>)}</g> : null;
  // coins are drawn around their centre, the others stand on their base
  const y = (name === "coins" ? 1150 : 1290) + Math.sin(now * 1.5) * 4;
  return <Svg o={0.15} blur={2}><g transform={`translate(540 ${y}) scale(${name === "cylinder" ? 1.7 : 2.0})`}>{el}</g></Svg>;
};

// ═══ HookCard: big number or question in the first seconds ═══
export const HookCard: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const b = data.big;
  const bigText: string = b.text ?? `${b.prefix ?? ""}${fmtBn(Math.round(countAt(now, b.at, b.dur ?? 1, b.from, b.to)))}`;
  return (
    <AbsoluteFill>
      <BigIcon name={data.icon} now={now} />
      {data.kicker ? <At y={540}><Rise p={enter(start + 0.05)}><Kicker>{data.kicker}</Kicker></Rise></At> : null}
      <At y={760}><Rise p={enter(b.at)} dy={60}><div style={{ fontFamily: BN, fontWeight: 700, fontSize: F.big, color: C.accent, lineHeight: 1.05, textShadow: `0 0 40px ${C.accent}44`, whiteSpace: "nowrap" }}>{bigText}</div></Rise></At>
      {data.sub ? <At y={960}><Rise p={enter(data.subAt ?? start)}><Title size={52} color={C.text}>{data.sub}</Title></Rise></At> : null}
    </AbsoluteFill>
  );
};

// ═══ StatCounter: number counts up; optional pictogram and note ═══
export const StatCounter: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const v = countAt(now, data.at, data.dur ?? 1, data.from ?? 0, data.to);
  const text = `${data.prefix ?? ""}${fmtBn(Math.round(v))}${data.suffix ?? ""}`;
  const size = text.length > 8 ? 120 : F.big;
  const pic = data.pictogram;
  const c = tone(data.tone as Tone);
  return (
    <AbsoluteFill>
      {!pic ? <BigIcon name={data.icon} now={now} /> : null}
      {data.kicker ? <At y={430}><Rise p={enter(data.kickerAt ?? start)}><Kicker>{data.kicker}</Kicker></Rise></At> : null}
      {data.sub ? <At y={515}><Rise p={enter(data.subAt ?? start)}><Title size={46}>{data.sub}</Title></Rise></At> : null}
      <At y={720}><Rise p={Math.max(enter(start + 0.1), enter(data.at))} dy={50}>
        <div style={{ fontFamily: BN, fontWeight: 700, fontSize: size, color: c, lineHeight: 1.05, whiteSpace: "nowrap", textShadow: `0 0 40px ${c}44` }}>{text}</div>
      </Rise></At>
      {data.unit ? <At y={840}><Rise p={enter(data.at)}><div style={{ fontFamily: BN, fontWeight: 600, fontSize: 52, color: C.muted }}>{data.unit}</div></Rise></At> : null}
      {pic ? (
        <Svg>
          {Array.from({ length: pic.count }, (_, i) => {
            const shown = now >= pic.at + (i / pic.count) * (pic.dur ?? 1.2);
            const col = i % 10, row = Math.floor(i / 10);
            return <g key={i} transform={`translate(${135 + col * 90} ${950 + row * 66}) scale(1.35)`} opacity={shown ? 1 : 0.12}><MiniShip color={shown ? C.data : C.muted} /></g>;
          })}
        </Svg>
      ) : null}
      {data.note ? <At y={pic ? 1235 : 1010}><Rise p={enter(data.note.at)}><Chip t={data.note.tone}>{data.note.text}</Chip></Rise></At> : null}
    </AbsoluteFill>
  );
};

// ═══ KineticText: 2–4 strong lines, one by one ═══
export const KineticText: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const lines: { text: string; at: number; tone?: Tone; big?: boolean }[] = data.lines;
  const heights = lines.map((l) => (l.big ? 160 : 100));
  const total = heights.reduce((a, b) => a + b, 0);
  let y = 820 - total / 2;
  return (
    <AbsoluteFill>
      {data.kicker ? <At y={460}><Rise p={enter(data.kickerAt ?? start)}><Kicker>{data.kicker}</Kicker></Rise></At> : null}
      {lines.map((l, i) => {
        const top = y; y += heights[i];
        const p = enter(l.at);
        return (
          <At key={i} y={top + heights[i] / 2}>
            <div style={{ opacity: Math.min(1, p), transform: `scale(${0.85 + 0.15 * p})`, fontFamily: /^[A-Za-z]/.test(l.text) ? EN : BN, fontWeight: 800, fontSize: l.big ? 132 : 72, color: tone(l.tone), whiteSpace: "nowrap", textShadow: l.tone ? `0 0 36px ${tone(l.tone)}55` : "0 4px 20px rgba(0,0,0,0.5)" }}>{l.text}</div>
          </At>
        );
      })}
    </AbsoluteFill>
  );
};

// ═══ ChapterCard: number + title, wipes in; drawn icon behind ═══
const Pipeline: React.FC<{ now: number; start: number }> = ({ now, start }) => {
  const slow = 1 - 0.7 * ramp(now, start + 1.2, 1.2);
  return (
    <g>
      <rect x={-60} y={1110} width={1200} height={70} rx={16} fill="#4A4F5C" stroke="#0E0D12" strokeWidth={4} />
      {[180, 540, 900].map((x) => <rect key={x} x={x - 20} y={1098} width={40} height={94} rx={8} fill="#6B6F7A" stroke="#0E0D12" strokeWidth={3} />)}
      {Array.from({ length: 12 }, (_, i) => {
        const x = ((i * 100 + (now - start) * 220 * slow) % 1200) - 60;
        return <circle key={i} cx={x} cy={1145} r={12} fill={C.data} opacity={i % 3 === 0 || slow > 0.6 ? 0.9 : 0.15} />;
      })}
    </g>
  );
};
export const ChapterCard: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const wipe = ramp(now, data.at ?? start, 0.4, INOUT);
  return (
    <AbsoluteFill>
      <Svg o={0.55}>
        {data.icon === "kitchen" ? (
          <g>
            <g transform="translate(330 1250) scale(1.25)"><Cylinder /></g>
            <path d="M 330 925 C 430 900 560 980 640 1110" stroke="#2A2F3A" strokeWidth={16} fill="none" strokeLinecap="round" />
            <g transform="translate(720 1250) scale(1.6)"><Stove flame={ramp(now, data.flameAt ?? start, 0.4)} t={now} /></g>
          </g>
        ) : data.icon === "pipeline" ? <Pipeline now={now} start={start} />
          : data.icon === "scale" ? <g transform="translate(540 1300) scale(0.8)"><Scale tilt={8 * ramp(now, start + 0.4, 1)} /></g> : null}
      </Svg>
      <div style={{ position: "absolute", left: 0, top: 560, width: 1080 * wipe, height: 8, background: C.accent }} />
      <At y={680}><div style={{ clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`, fontFamily: EN, fontWeight: 800, fontSize: 170, color: "transparent", WebkitTextStroke: `4px ${C.accent}`, lineHeight: 1 }}>{data.num}</div></At>
      <At y={840}><Rise p={enter((data.at ?? start) + 0.15)}><Title size={72}>{data.title}</Title></Rise></At>
      {data.sub ? <At y={950}><Rise p={enter((data.at ?? start) + 0.3)}><Kicker>{data.sub}</Kicker></Rise></At> : null}
    </AbsoluteFill>
  );
};

// ═══ QuoteCard: quoted claim on paper, attribution by role (no face) ═══
export const QuoteCard: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const q: string = data.quote;
  const m = data.mark?.text as string | undefined;
  const i = m ? q.indexOf(m) : -1;
  const p = enter(data.quoteAt);
  return (
    <AbsoluteFill>
      {data.kicker ? <At y={400}><Rise p={enter(start + 0.05)}><Title size={60} color={C.warn}>{data.kicker}</Title></Rise></At> : null}
      <At y={480}><Rise p={enter(data.byAt)}><Kicker>{data.by}</Kicker></Rise></At>
      <div style={{ position: "absolute", left: 90, top: 570, width: 900, minHeight: 520, padding: "70px 60px 50px", boxSizing: "border-box", background: C.paper, borderRadius: 18, transform: `rotate(-1.5deg) translateY(${(1 - Math.min(1, enter(data.byAt))) * 60}px)`, opacity: Math.min(1, enter(data.byAt)), boxShadow: "0 24px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ position: "absolute", left: 40, top: -30, fontFamily: EN, fontWeight: 800, fontSize: 200, color: C.accent, lineHeight: 1 }}>“</div>
        <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 60, color: C.ink, lineHeight: 1.45, opacity: Math.min(1, p) }}>
          {i >= 0 ? (<>{q.slice(0, i)}<Highlight now={now} at={data.mark.at} color={C.bad}>{m}</Highlight>{q.slice(i + (m?.length ?? 0))}</>) : q}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ═══ Outro (and mid-video CTA): question, comment/share chips, Follow/Subscribe card ═══
const BrandRow: React.FC<{ name: string; sub: string; color: string; done: boolean; on: string; off: string }> = ({ name, sub, color, done, on, off }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
    <div style={{ width: 84, height: 84, borderRadius: 42, background: color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: EN, fontWeight: 800, fontSize: 40, color: "#fff" }}>{name.slice(0, 1)}</div>
    <div style={{ flex: 1 }}>
      <div style={{ fontFamily: EN, fontWeight: 800, fontSize: 40, color: C.text }}>{name}</div>
      <div style={{ fontFamily: EN, fontWeight: 600, fontSize: 26, color: C.muted }}>{sub}</div>
    </div>
    <div style={{ padding: "14px 30px", borderRadius: 32, border: `3px solid ${color}`, background: done ? color : "transparent", color: "#fff", fontFamily: EN, fontWeight: 800, fontSize: 32 }}>{done ? on : off}</div>
  </div>
);
export const Outro: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const cardY = data.mid ? 820 : 1050;
  const follow = now >= data.followAt, sub = now >= data.subscribeAt;
  // cursor path: in from bottom-right → Follow button → Subscribe button
  const toF = ramp(now, data.cardAt + 0.2, Math.max(0.3, data.followAt - data.cardAt - 0.3), INOUT);
  const toS = ramp(now, data.followAt + 0.15, Math.max(0.3, data.subscribeAt - data.followAt - 0.25), INOUT);
  // buttons sit at about x 830, rows at cardY − 60 (Follow) and cardY + 55 (Subscribe)
  const cx = 1000 + (830 - 1000) * toF;
  const cy = (cardY + 360) + (cardY - 60 - (cardY + 360)) * toF + 115 * toS;
  const press = (follow && now < data.followAt + 0.15) || (sub && now < data.subscribeAt + 0.15) ? 0.85 : 1;
  const cardP = enter(data.cardAt);
  return (
    <AbsoluteFill>
      {/* question sits below the sticker lane (y ≈ 270–360) */}
      {data.question ? <At y={480}><Rise p={enter(data.questionAt)}><Title size={60}>{data.question}</Title></Rise></At> : null}
      {(data.chips ?? []).map((c: { text: string; at: number; icon: string }, i: number) => (
        <At key={i} y={660 + i * 110}><Rise p={enter(c.at)}><Chip t={i === 0 ? "data" : "accent"} size={0.95}>{c.icon} {c.text}</Chip></Rise></At>
      ))}
      {data.mid ? <At y={cardY - 250}><Rise p={cardP}><Kicker>এমন দরকারি কথা জানতে</Kicker></Rise></At> : null}
      <At y={cardY}>
        <Rise p={cardP}>
          <div style={{ width: 820, padding: 40, borderRadius: 32, background: C.surface, border: `2px solid ${C.border}`, display: "flex", flexDirection: "column", gap: 30, boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
            <BrandRow name="Al NUR" sub="Facebook" color="#1877F2" done={follow} on="✓ Following" off="Follow" />
            <BrandRow name="Mr N Boy" sub="YouTube · @SubscribeYt_1" color="#FF0000" done={sub} on="✓ Subscribed" off="Subscribe" />
          </div>
        </Rise>
      </At>
      {now >= data.cardAt + 0.2 ? (
        <svg width={64} height={90} viewBox="0 0 40 56" style={{ position: "absolute", left: cx, top: cy, transform: `scale(${press})`, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.6))" }}>
          <path d="M3 3 L3 41 L12.5 32 L19 47 L25.5 44.2 L19.2 29.8 L32 29.8 Z" fill="#0B0B0B" stroke="#fff" strokeWidth={2.6} strokeLinejoin="round" />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
