import { evolvePath, getLength, getPointAtLength as rawPointAt, getTangentAtLength as rawTangentAt } from "@remotion/paths";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Product reveal on a track: a curved track draws itself across the frame, the product
// rides along it, and at each stop a feature callout pops out on a leader line. Ends with
// the product settled big in the centre and its name. Product = your PNG (transparent
// background works best) or an emoji/icon stand-in.
export const productTrackSchema = z.object({
  productSrc: z.string(),
  productIcon: z.string(),
  productName: z.string(),
  tagline: z.string(),
  accent: z.string(),
  framesPerStop: z.number().int().min(20),
  features: z.array(z.string()).min(1).max(5),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const getPointAtLength = (d: string, l: number) => rawPointAt(d, l) ?? { x: 0, y: 0 };
const getTangentAtLength = (d: string, l: number) => rawTangentAt(d, l) ?? { x: 1, y: 0 };

export const ProductTrack: React.FC<z.infer<typeof productTrackSchema>> = ({ productSrc, productIcon, productName, tagline, accent, framesPerStop, features }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const base = useBase();
  const landscape = width > height;
  // An S-curve across the frame (left→right in 16:9, top→bottom in 9:16).
  const d = landscape
    ? `M ${width * 0.06} ${height * 0.72} C ${width * 0.3} ${height * 0.15}, ${width * 0.55} ${height * 0.95}, ${width * 0.94} ${height * 0.3}`
    : `M ${width * 0.2} ${height * 0.12} C ${width * 1.05} ${height * 0.3}, ${width * -0.05} ${height * 0.62}, ${width * 0.8} ${height * 0.86}`;
  const len = getLength(d);
  const drawEnd = 24;
  const draw = interpolate(frame, [0, drawEnd], [0, 1], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
  const evolved = evolvePath(draw, d);

  const n = features.length;
  const travelEnd = drawEnd + n * framesPerStop;
  // Product moves stop to stop: ease between stops, pause at each.
  const seg = Math.min(n - 1, Math.max(0, Math.floor((frame - drawEnd) / framesPerStop)));
  const local = frame - drawEnd - seg * framesPerStop;
  const stopAt = (k: number) => (k + 1) / (n + 1);
  const from = seg === 0 ? 0.02 : stopAt(seg - 1);
  const move = interpolate(local, [0, framesPerStop * 0.45], [0, 1], { easing: Easing.bezier(0.7, 0, 0.2, 1), ...clamp });
  let progress = frame < drawEnd ? 0.02 : from + (stopAt(seg) - from) * move;
  // Finale: leave the track and fly to centre.
  const fin = interpolate(frame, [travelEnd, travelEnd + 22], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });
  if (frame >= travelEnd) progress = stopAt(n - 1);
  const pt = getPointAtLength(d, len * progress);
  const tan = getTangentAtLength(d, len * progress);
  const angle = (Math.atan2(tan.y, tan.x) * 180) / Math.PI;
  const px = interpolate(fin, [0, 1], [pt.x, width / 2]);
  const py = interpolate(fin, [0, 1], [pt.y, height * 0.45]);
  const pScale = interpolate(fin, [0, 1], [1, 2.3]);
  const pRot = interpolate(fin, [0, 1], [angle * 0.15, 0]);
  const size = base * 0.16;
  const trackFade = 1 - fin;
  const nameIn = interpolate(frame, [travelEnd + 12, travelEnd + 30], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });

  return (
    <AbsoluteFill style={{ background: theme.colors.background, overflow: "hidden" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: trackFade }}>
        <path d={d} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={base * 0.03} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
        <path d={d} fill="none" stroke={accent} strokeWidth={base * 0.006} strokeLinecap="round" strokeDasharray={evolved.strokeDasharray} strokeDashoffset={evolved.strokeDashoffset} />
        {features.map((_, k) => {
          const p = getPointAtLength(d, len * stopAt(k));
          return <circle key={k} cx={p.x} cy={p.y} r={base * 0.012} fill={theme.colors.background} stroke={accent} strokeWidth={base * 0.005} opacity={draw} />;
        })}
      </svg>
      {/* callouts */}
      {features.map((f, k) => {
        const at = drawEnd + k * framesPerStop + framesPerStop * 0.45;
        const s = spring({ frame: frame - at, fps, config: { damping: 14, stiffness: 160 } });
        if (s <= 0.001) return null;
        const p = getPointAtLength(d, len * stopAt(k));
        const up = landscape ? (k % 2 === 0 ? -1 : 1) : -1;
        const side = landscape ? 0 : p.x > width / 2 ? -1 : 1;
        const lx = p.x + side * base * 0.2 * s;
        const ly = p.y + up * base * 0.17 * s;
        const out = 1 - fin;
        return (
          <div key={k} style={{ opacity: Math.min(1, s) * out }}>
            <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <line x1={p.x} y1={p.y} x2={lx} y2={ly} stroke="rgba(255,255,255,0.5)" strokeWidth={2} />
            </svg>
            <div style={{
              position: "absolute", left: lx, top: ly, transform: `translate(-50%, ${up < 0 ? "-100%" : "0"}) scale(${0.8 + 0.2 * s})`,
              background: theme.colors.surface, border: `2px solid ${accent}`, borderRadius: base * 0.02, padding: `${base * 0.012}px ${base * 0.022}px`,
              fontFamily: theme.fonts.heading, fontWeight: 700, fontSize: base * 0.03, color: theme.colors.text, whiteSpace: "nowrap",
            }}>{f}</div>
          </div>
        );
      })}
      {/* product */}
      <div style={{
        position: "absolute", left: px, top: py, width: size, height: size, transform: `translate(-50%, -50%) scale(${frame < drawEnd ? draw : pScale}) rotate(${pRot}deg)`,
        display: "flex", alignItems: "center", justifyContent: "center", filter: `drop-shadow(0 ${base * 0.015}px ${base * 0.02}px rgba(0,0,0,0.5))`,
      }}>
        {productSrc ? <Img src={resolve(productSrc)} style={{ width: "100%", height: "100%", objectFit: "contain" }} /> : <span style={{ fontSize: size * 0.85, lineHeight: 1 }}>{productIcon}</span>}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: height * 0.45 + size * 1.3, textAlign: "center", opacity: nameIn, transform: `translateY(${(1 - nameIn) * base * 0.02}px)` }}>
        <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.075, color: theme.colors.text }}>{productName}</div>
        <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.032, color: theme.colors.muted }}>{tagline}</div>
      </div>
    </AbsoluteFill>
  );
};
