import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Documentary: evidence / investigation board. Items are pinned one by one on a cork
// board, red string connects them, and the camera drifts from pin to pin, then pulls out
// to show the whole web. Positions x/y are 0–1 across the board.
export const evidenceBoardSchema = z.object({
  title: z.string(),
  framesPerItem: z.number().int().min(20),
  items: z.array(z.object({
    kind: z.enum(["photo", "note", "doc"]),
    label: z.string(),
    src: z.string(), // optional photo in public/ (for kind "photo")
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
  })).min(1),
  links: z.array(z.tuple([z.number().int(), z.number().int()])),
});

const RED = "#C8372D";
const INK = "#1E1B18";
const HAND = `'Segoe Print', 'Comic Sans MS', ${theme.fonts.bangla}`;
const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const hash = (n: number) => { const x = Math.sin(n * 57.3 + 7.1) * 43758.5453; return x - Math.floor(x); };

export const EvidenceBoard: React.FC<z.infer<typeof evidenceBoardSchema>> = ({ title, framesPerItem, items, links }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const base = useBase();
  // Board is bigger than the screen so the camera has room to travel.
  const BW = width * 1.5;
  const BH = height * 1.5;
  const itemW = base * 0.3;
  const pos = (i: number) => ({ x: items[i].x * BW, y: items[i].y * BH });

  const FOCUS = 1.45; // zoom when the camera visits a pin
  const introEnd = 20;
  const tourEnd = introEnd + items.length * framesPerItem;
  // Camera target: overview → each item in turn → overview.
  const step = Math.floor((frame - introEnd) / framesPerItem);
  let cx = BW / 2, cy = BH / 2, zoom = width / BW * 1.02;
  if (frame >= introEnd && frame < tourEnd) {
    const i = Math.max(0, Math.min(items.length - 1, step));
    const prev = i === 0 ? { x: BW / 2, y: BH / 2 } : pos(i - 1);
    const cur = pos(i);
    const t = interpolate(frame - introEnd - i * framesPerItem, [0, framesPerItem * 0.5], [0, 1], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
    cx = interpolate(t, [0, 1], [prev.x, cur.x]);
    cy = interpolate(t, [0, 1], [prev.y, cur.y]);
    const zFrom = i === 0 ? width / BW * 1.02 : FOCUS;
    zoom = interpolate(t, [0, 1], [zFrom, FOCUS]);
  } else if (frame >= tourEnd) {
    const last = pos(items.length - 1);
    const t = interpolate(frame - tourEnd, [0, 40], [0, 1], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
    cx = interpolate(t, [0, 1], [last.x, BW / 2]);
    cy = interpolate(t, [0, 1], [last.y, BH / 2]);
    zoom = interpolate(t, [0, 1], [FOCUS, width / BW * 1.02]);
  }
  // Keep the view inside the board so its edge never shows.
  const halfW = width / 2 / zoom;
  const halfH = height / 2 / zoom;
  cx = Math.min(Math.max(cx, halfW), BW - halfW);
  cy = Math.min(Math.max(cy, halfH), BH - halfH);
  const drift = Math.sin(frame / 40) * base * 0.004;

  const appear = (i: number) => introEnd + i * framesPerItem + framesPerItem * 0.35;

  return (
    <AbsoluteFill style={{ background: "#2A1C12", overflow: "hidden" }}>
      <div style={{
        position: "absolute", left: 0, top: 0, width: BW, height: BH, transformOrigin: "0 0",
        transform: `translate(${width / 2}px, ${height / 2}px) scale(${zoom}) translate(${-cx + drift}px, ${-cy}px)`,
        background: "#B98A5A",
        backgroundImage: "radial-gradient(rgba(70,40,15,0.35) 1.5px, transparent 1.5px), radial-gradient(rgba(255,230,190,0.25) 1px, transparent 1px)",
        backgroundSize: `${base * 0.014}px ${base * 0.014}px, ${base * 0.021}px ${base * 0.021}px`,
        boxShadow: `inset 0 0 ${base * 0.12}px rgba(40,20,5,0.7)`,
      }}>
        {/* Red string between pins */}
        <svg width={BW} height={BH} style={{ position: "absolute", inset: 0, zIndex: 5, overflow: "visible" }}>
          {links.map(([a, b], k) => {
            if (!items[a] || !items[b]) return null;
            const start = Math.max(appear(a), appear(b)) + 8;
            const t = interpolate(frame, [start, start + 18], [0, 1], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
            if (t <= 0) return null;
            const p1 = pos(a), p2 = pos(b);
            const sag = Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.08;
            const d = `M ${p1.x} ${p1.y} Q ${(p1.x + p2.x) / 2} ${(p1.y + p2.y) / 2 + sag} ${p2.x} ${p2.y}`;
            const len = Math.hypot(p2.x - p1.x, p2.y - p1.y) * 1.05;
            return <path key={k} d={d} fill="none" stroke={RED} strokeWidth={base * 0.006} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - t)} style={{ filter: "drop-shadow(0 3px 2px rgba(0,0,0,0.4))" }} />;
          })}
        </svg>
        {items.map((it, i) => {
          const s = spring({ frame: frame - appear(i), fps, config: { damping: 13, stiffness: 140 } });
          if (s <= 0.001) return null;
          const rot = (hash(i) - 0.5) * 10;
          const p = pos(i);
          const w = it.kind === "note" ? itemW * 0.8 : itemW;
          let body: React.ReactNode;
          if (it.kind === "photo") {
            body = (
              <div style={{ background: "#F7F4EC", padding: `${w * 0.06}px ${w * 0.06}px ${w * 0.2}px` }}>
                {it.src ? (
                  <Img src={resolve(it.src)} style={{ width: "100%", height: w * 0.9, objectFit: "cover", filter: "grayscale(0.6) contrast(1.1)" }} />
                ) : (
                  // Silhouette stand-in when no photo is supplied
                  <svg viewBox="0 0 100 90" style={{ width: "100%", height: w * 0.9, background: "#8E8A82", display: "block" }}>
                    <circle cx={50} cy={36} r={17} fill="#3A3833" />
                    <path d="M 18 90 Q 50 50 82 90 Z" fill="#3A3833" />
                    <text x={50} y={40} textAnchor="middle" fontSize={16} fill="#8E8A82" fontWeight={900}>?</text>
                  </svg>
                )}
                <div style={{ fontFamily: HAND, fontSize: w * 0.09, color: INK, textAlign: "center", marginTop: w * 0.04 }}>{it.label}</div>
              </div>
            );
          } else if (it.kind === "note") {
            body = (
              <div style={{ background: "#F7DF6B", padding: w * 0.1, minHeight: w * 0.75, boxSizing: "border-box", fontFamily: HAND, fontSize: w * 0.12, color: INK, lineHeight: 1.25 }}>{it.label}</div>
            );
          } else {
            body = (
              <div style={{ background: "#F2EEE3", padding: w * 0.08, minHeight: w * 1.1, boxSizing: "border-box" }}>
                <div style={{ fontFamily: `Georgia, ${theme.fonts.bangla}`, fontWeight: 800, fontSize: w * 0.085, color: INK, borderBottom: `2px solid ${INK}`, paddingBottom: w * 0.03, marginBottom: w * 0.04 }}>{it.label}</div>
                {Array.from({ length: 9 }, (_, l) => <div key={l} style={{ height: w * 0.025, width: `${70 + hash(i * 9 + l) * 30}%`, background: INK, opacity: 0.2, marginBottom: w * 0.04, borderRadius: 2 }} />)}
              </div>
            );
          }
          return (
            <div key={i} style={{
              position: "absolute", left: p.x, top: p.y, width: w, zIndex: 3,
              transform: `translate(-50%, -12%) rotate(${rot}deg) scale(${interpolate(s, [0, 1], [1.4, 1])})`, opacity: Math.min(1, s * 1.5),
              boxShadow: `0 ${base * 0.012}px ${base * 0.03}px rgba(0,0,0,${0.5 * s})`,
            }}>
              {body}
              {/* pin */}
              <div style={{ position: "absolute", left: "50%", top: -base * 0.012, width: base * 0.03, height: base * 0.03, borderRadius: "50%", transform: "translateX(-50%)", background: `radial-gradient(circle at 35% 35%, #FF8A7A, ${RED} 60%, #7A1A12)`, boxShadow: "0 3px 4px rgba(0,0,0,0.5)", zIndex: 6 }} />
            </div>
          );
        })}
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.6))", pointerEvents: "none" }} />
      {title ? (
        <div style={{
          position: "absolute", top: base * 0.05, left: 0, right: 0, textAlign: "center", opacity: interpolate(frame, [0, 15], [0, 1], clamp),
          fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.06, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,0.8)",
        }}>{title}</div>
      ) : null}
    </AbsoluteFill>
  );
};
