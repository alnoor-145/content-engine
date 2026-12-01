import React from "react";
import { AbsoluteFill } from "remotion";
import { At, Chip, Highlight, Kicker, Rise, Title } from "../components/Common";
import { MiniIcon } from "../components/Icons";
import { fmtBn, INOUT, ramp, useEnter, useNow } from "../lib/helpers";
import { BN, C, EN, Tone, tone } from "../theme";
import type { SP } from "./TextScenes";

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg>
);

// ═══ LineTrend: price line draws point by point ═══
export const LineTrend: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const pts: { label: string; value: number; at: number; delta?: string; deltaAt?: number }[] = data.points;
  const lo = 1400, hi = 2200, top = 600, bottom = 1120;
  const xs = pts.map((_, i) => 200 + (i * 680) / Math.max(1, pts.length - 1));
  const ys = pts.map((p) => bottom - ((p.value - lo) / (hi - lo)) * (bottom - top));
  return (
    <AbsoluteFill>
      <At y={410}><Rise p={enter(start + 0.05)}><Title size={54}>{data.title}</Title></Rise></At>
      <Svg>
        {[0, 1, 2, 3].map((k) => <line key={k} x1={110} x2={970} y1={top + k * ((bottom - top) / 3)} y2={top + k * ((bottom - top) / 3)} stroke={C.border} strokeWidth={2} />)}
        <line x1={110} x2={970} y1={bottom} y2={bottom} stroke={C.muted} strokeWidth={3} />
        {pts.map((p, i) => {
          if (i === 0) return null;
          const k = ramp(now, p.at - 0.6, 0.6, INOUT);
          const x2 = xs[i - 1] + (xs[i] - xs[i - 1]) * k, y2 = ys[i - 1] + (ys[i] - ys[i - 1]) * k;
          return k > 0 ? <line key={i} x1={xs[i - 1]} y1={ys[i - 1]} x2={x2} y2={y2} stroke={C.bad} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 10px ${C.bad})` }} /> : null;
        })}
        {pts.map((p, i) => {
          const e = enter(p.at);
          return e > 0 ? <circle key={i} cx={xs[i]} cy={ys[i]} r={18 * Math.min(1, e)} fill={i === pts.length - 1 ? C.accent : C.text} stroke={C.bg} strokeWidth={5} /> : null;
        })}
      </Svg>
      {pts.map((p, i) => (
        <React.Fragment key={i}>
          <div style={{ position: "absolute", left: xs[i] - 160, width: 320, top: ys[i] - 95, textAlign: "center", opacity: Math.min(1, enter(p.at)) }}>
            <span style={{ fontFamily: BN, fontWeight: 700, fontSize: 50, color: i === pts.length - 1 ? C.accent : C.text }}>৳{fmtBn(p.value)}</span>
          </div>
          <div style={{ position: "absolute", left: xs[i] - 160, width: 320, top: bottom + 22, textAlign: "center", fontFamily: BN, fontWeight: 600, fontSize: 36, color: C.muted, opacity: Math.min(1, enter(i === 0 ? start + 0.1 : p.at - 0.6)) }}>{p.label}</div>
          {p.delta ? (
            <div style={{ position: "absolute", left: (xs[i] + xs[i - 1]) / 2 - 150, width: 300, top: bottom + 95, textAlign: "center", opacity: Math.min(1, enter(p.deltaAt ?? p.at)) }}>
              <Chip t="bad" size={0.85}>{p.delta}</Chip>
            </div>
          ) : null}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

// ═══ BarCompare: horizontal bars grow one by one ═══
export const BarCompare: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const bars: { label: string; value: number; valueText: string; at: number; tone?: Tone }[] = data.bars;
  const max = Math.max(...bars.map((b) => b.value));
  const x0 = 100, full = 880, h = 120;
  const rowY = (i: number) => 680 + i * 280;
  return (
    <AbsoluteFill>
      <At y={430}><Rise p={enter(data.titleAt ?? start)}><Title size={54}>{data.title}</Title></Rise></At>
      {bars.map((b, i) => {
        const g = ramp(now, b.at, 0.8, INOUT);
        const wFull = Math.max(14, (b.value / max) * full);
        const w = wFull * g;
        const inside = wFull > 520;
        const c = tone(b.tone);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: x0, top: rowY(i) - 70, fontFamily: BN, fontWeight: 700, fontSize: 44, color: C.text, opacity: Math.min(1, enter(b.at - 0.3)) }}>{b.label}</div>
            <div style={{ position: "absolute", left: x0, top: rowY(i), width: full, height: h, borderRadius: 20, background: C.surface }} />
            <div style={{ position: "absolute", left: x0, top: rowY(i), width: w, height: h, borderRadius: 20, background: c, boxShadow: `0 0 26px ${c}55` }} />
            {b.valueText ? (
              <div style={{ position: "absolute", top: rowY(i), height: h, display: "flex", alignItems: "center", left: inside ? x0 + w - 520 : x0 + w + 20, width: 500, justifyContent: inside ? "flex-end" : "flex-start", fontFamily: BN, fontWeight: 700, fontSize: 46, color: inside ? C.onAccent : c, opacity: g }}>{b.valueText}</div>
            ) : null}
          </React.Fragment>
        );
      })}
      {data.gap ? (() => {
        const g = ramp(now, data.gap.at, 0.5);
        const xs = x0 + (bars[1].value / max) * full, xe = x0 + full;
        if (g <= 0) return null;
        return (
          <>
            <div style={{ position: "absolute", left: xs, top: rowY(1), width: (xe - xs) * g, height: h, borderRadius: 16, border: `4px dashed ${C.bad}`, boxSizing: "border-box", background: "repeating-linear-gradient(45deg, rgba(229,56,59,0.35) 0 14px, transparent 14px 28px)" }} />
            <div style={{ position: "absolute", left: xs, width: xe - xs, top: rowY(1) + h + 16, textAlign: "center", fontFamily: BN, fontWeight: 700, fontSize: 48, color: C.bad, opacity: g }}>{data.gap.text}</div>
          </>
        );
      })() : null}
    </AbsoluteFill>
  );
};

// ═══ SplitVS: two sides, VS in the middle ═══
const Side: React.FC<{ x: number; s: { label: string; value: string; at: number; tone?: Tone }; icon: string; now: number; p: number }> = ({ x, s, icon, now, p }) => {
  const c = tone(s.tone);
  return (
    <div style={{ position: "absolute", left: x - 230, top: 540, width: 460, height: 600, borderRadius: 28, background: C.surface, border: `3px solid ${p > 0.5 ? c : C.border}`, opacity: 0.35 + 0.65 * Math.min(1, p), display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 60, boxSizing: "border-box", boxShadow: p > 0.5 ? `0 0 30px ${c}33` : "none" }}>
      <div style={{ fontFamily: BN, fontWeight: 600, fontSize: 46, color: C.muted }}>{s.label}</div>
      <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 92, color: c, marginTop: 30, transform: `scale(${0.8 + 0.2 * Math.min(1, p)})`, whiteSpace: "nowrap" }}>{s.value}</div>
      <svg width={300} height={220} viewBox="-150 -150 300 220" style={{ marginTop: 40 }}><g transform="scale(1.7)"><MiniIcon name={icon} t={now} /></g></svg>
    </div>
  );
};
export const SplitVS: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  return (
    <AbsoluteFill>
      <At y={420}><Rise p={enter(data.titleAt ?? start)}><Title size={56}>{data.title}</Title></Rise></At>
      <Side x={285} s={data.left} icon="ship" now={now} p={enter(data.left.at)} />
      <Side x={795} s={data.right} icon="stove" now={now} p={enter(data.right.at)} />
      <div style={{ position: "absolute", left: 540 - 60, top: 840 - 60, width: 120, height: 120, borderRadius: 60, background: C.accent, color: C.onAccent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: EN, fontWeight: 800, fontSize: 48, boxShadow: `0 0 30px ${C.accent}66` }}>VS</div>
    </AbsoluteFill>
  );
};

// ═══ FlowDiagram: merge (A + B → C) or loop (cycle of 4) ═══
const Node: React.FC<{ x: number; y: number; w: number; h: number; text: string; p: number; t?: Tone; size?: number }> = ({ x, y, w, h, text, p, t, size = 50 }) => {
  const c = t ? tone(t) : C.text;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 26, background: C.surface, border: `3px solid ${t ? c : C.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: /^[A-Za-z]/.test(text) ? EN : BN, fontWeight: 800, fontSize: size, color: c, opacity: Math.min(1, p), transform: `scale(${0.85 + 0.15 * Math.min(1, p)})`, boxShadow: t ? `0 0 26px ${c}44` : "none", textAlign: "center", lineHeight: 1.15 }}>{text}</div>
  );
};
export const FlowDiagram: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const nodes: { text: string; at: number; tone?: Tone }[] = data.nodes;
  if (data.mode === "loop") {
    const cx = 540, cy = 830, R = 300;
    const pos = nodes.map((_, i) => { const a = (-90 + (i * 360) / nodes.length) * (Math.PI / 180); return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; });
    const allIn = Math.max(...nodes.map((n) => n.at)) + 0.3;
    const spin = now > allIn ? (now - allIn) * 1.6 : 0;
    return (
      <AbsoluteFill>
        {data.note ? <At y={400}><Rise p={enter(data.note.at)}><Kicker color={C.text}>{data.note.text}</Kicker></Rise></At> : null}
        <Svg>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.muted} strokeWidth={5} strokeDasharray="20 16" opacity={Math.min(1, enter(nodes[0].at))} />
          {now > allIn ? [0, 1, 2].map((k) => { const a = spin + (k * 2 * Math.PI) / 3 - Math.PI / 2; return <circle key={k} cx={cx + Math.cos(a) * R} cy={cy + Math.sin(a) * R} r={16} fill={C.bad} style={{ filter: `drop-shadow(0 0 10px ${C.bad})` }} />; }) : null}
          {pos.map(([x, y], i) => { const a = Math.atan2(y - cy, x - cx) + 0.5; const ax = cx + Math.cos(a) * R, ay = cy + Math.sin(a) * R; return <path key={i} d="M -18 -14 L 14 0 L -18 14 Z" fill={C.muted} transform={`translate(${ax} ${ay}) rotate(${(a * 180) / Math.PI + 90})`} opacity={Math.min(1, enter(nodes[i].at))} />; })}
        </Svg>
        {nodes.map((n, i) => <Node key={i} x={pos[i][0]} y={pos[i][1]} w={290} h={120} text={n.text} p={enter(n.at)} t={n.tone} size={44} />)}
        <At y={cy} w={330}><Rise p={enter(data.titleAt)}><Title size={50} color={C.accent}>{data.title}</Title></Rise></At>
      </AbsoluteFill>
    );
  }
  // merge
  const P = [[280, 640], [280, 1000], [800, 820]];
  // gas dots start flowing into LPG once both ingredients are on screen
  const outP = ramp(now, Math.max(nodes[0].at, nodes[1].at), 0.5, INOUT);
  return (
    <AbsoluteFill>
      <At y={430}><Rise p={enter(data.titleAt ?? start)}><Title size={60}>{data.title}</Title></Rise></At>
      <Svg>
        {[0, 1].map((i) => {
          const d = `M ${P[i][0] + 150} ${P[i][1]} C 560 ${P[i][1]} 560 820 ${P[2][0] - 160} 820`;
          const k = ramp(now, nodes[i].at + 0.1, 0.6, INOUT);
          return (
            <g key={i}>
              <path d={d} stroke={C.muted} strokeWidth={8} fill="none" strokeDasharray="1000" strokeDashoffset={1000 * (1 - k)} />
              {outP > 0 ? [0, 1, 2].map((j) => { const ph = ((now * 0.8 + j / 3) % 1); const x = P[i][0] + 150 + (P[2][0] - 160 - P[i][0] - 150) * ph; const y = P[i][1] + (820 - P[i][1]) * (ph * ph * (3 - 2 * ph)); return <circle key={j} cx={x} cy={y} r={12} fill={C.data} />; }) : null}
            </g>
          );
        })}
      </Svg>
      {nodes.map((n, i) => <Node key={i} x={P[i][0]} y={P[i][1]} w={300} h={140} text={n.text} p={enter(n.at)} t={n.tone} size={i === 2 ? 72 : 52} />)}
      <div style={{ position: "absolute", left: 280 - 30, top: 820 - 40, fontFamily: EN, fontWeight: 800, fontSize: 64, color: C.muted, opacity: Math.min(1, enter(nodes[1].at)) }}>+</div>
    </AbsoluteFill>
  );
};

// ═══ ListReveal: numbered lines, the latest one highlighted ═══
export const ListReveal: React.FC<SP> = ({ data, start }) => {
  const now = useNow(start);
  const enter = useEnter(now);
  const items: { text: string; at: number; icon?: string }[] = data.items;
  let latest = -1;
  items.forEach((it, i) => { if (now >= it.at) latest = i; });
  const gap = items.length > 2 ? 200 : 230;
  return (
    <AbsoluteFill>
      <At y={430}><Rise p={enter(data.titleAt ?? start)}><Title size={66}><Highlight now={now} at={(data.titleAt ?? start) + 0.3}>{data.title}</Highlight></Title></Rise></At>
      {items.map((it, i) => {
        const p = enter(it.at);
        const on = i === latest;
        return (
          <div key={i} style={{ position: "absolute", left: 80, top: 570 + i * gap, width: 920, height: 170, borderRadius: 26, background: C.surface, border: `3px solid ${on ? C.accent : C.border}`, display: "flex", alignItems: "center", gap: 26, padding: "0 30px", boxSizing: "border-box", opacity: Math.min(1, p) * (on ? 1 : 0.8), transform: `translateX(${(1 - Math.min(1, p)) * -60}px)`, boxShadow: on ? `0 0 26px ${C.accent}33` : "none" }}>
            <svg width={140} height={140} viewBox="-70 -70 140 140" style={{ flexShrink: 0 }}><MiniIcon name={it.icon ?? ""} t={now} /></svg>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: it.text.length > 28 ? 46 : 56, color: C.text, lineHeight: 1.25 }}>{it.text}</div>
          </div>
        );
      })}
      {data.footer ? <At y={570 + items.length * gap + 70}><Rise p={enter(data.footer.at)}><Chip t={data.footer.tone}>{data.footer.text}</Chip></Rise></At> : null}
    </AbsoluteFill>
  );
};
