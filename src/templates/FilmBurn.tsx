import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { useBase } from "../lib/useBase";

// Film burn transition: warm orange-red light blooms across picture A, flares almost to
// white, and burns away into picture B, with a little flicker. Made procedurally (no
// stock footage needed). Put the cut point anywhere with `burnAt`.
export const filmBurnSchema = z.object({
  fromSrc: z.string(),
  toSrc: z.string(),
  burnAt: z.number().int().min(0), // frame where the burn peaks (the cut)
  burnFrames: z.number().int().min(8), // total length of the burn
  tint: z.enum(["warm", "red", "gold"]),
  seed: z.number().int(),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const hash = (n: number) => { const x = Math.sin(n * 91.3 + 47.1) * 43758.5453; return x - Math.floor(x); };
const TINTS = {
  warm: ["#FF5A1F", "#FF9A3C", "#FFD27A"],
  red: ["#C8102E", "#FF3B30", "#FF9A7A"],
  gold: ["#E09A1A", "#FFC94D", "#FFF1C1"],
} as const;
const cover: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

export const FilmBurn: React.FC<z.infer<typeof filmBurnSchema>> = ({ fromSrc, toSrc, burnAt, burnFrames, tint, seed }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const base = useBase();
  const half = burnFrames / 2;
  // 0 → 1 (peak at burnAt) → 0
  const k = interpolate(frame, [burnAt - half, burnAt, burnAt + half], [0, 1, 0], { easing: Easing.inOut(Easing.quad), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flicker = 1 + (hash(frame + seed * 7) - 0.5) * 0.25 * k;
  const showB = frame >= burnAt;
  const push = interpolate(frame, [0, durationInFrames], [1.03, 1.1]);
  const colors = TINTS[tint];
  const D = Math.max(width, height);

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={resolve(showB ? toSrc : fromSrc)} style={{ ...cover, transform: `scale(${push})`, filter: `brightness(${1 + k * 0.6}) saturate(${1 - k * 0.3})` }} />
      <AbsoluteFill style={{ mixBlendMode: "screen", opacity: Math.min(1, k * 1.4) * flicker }}>
        {Array.from({ length: 7 }, (_, i) => {
          const r = (j: number) => hash(seed * 31 + i * 7 + j);
          // Blobs drift sideways through the burn.
          const drift = interpolate(frame, [burnAt - half, burnAt + half], [-0.15, 0.15]) * (r(1) > 0.5 ? 1 : -1);
          const cx = (r(2) + drift) * width;
          const cy = r(3) * height;
          const size = D * (0.35 + r(4) * 0.55) * (0.6 + k * 0.6);
          const c = colors[i % colors.length];
          return <div key={i} style={{ position: "absolute", left: cx - size / 2, top: cy - size / 2, width: size, height: size, borderRadius: "50%", background: `radial-gradient(circle, ${c} 0%, ${c}AA 25%, transparent 65%)`, filter: `blur(${base * 0.03}px)` }} />;
        })}
        {/* hot white core at the peak */}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 55% 45%, #FFF8E8 0%, rgba(255,240,210,0.6) 30%, transparent 70%)", opacity: Math.pow(k, 3) }} />
      </AbsoluteFill>
      {/* edge burn vignette */}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${base * 0.25 * k}px ${colors[0]}`, opacity: k }} />
    </AbsoluteFill>
  );
};
