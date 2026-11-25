import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Shape burst (technique learned from mo·js, MIT, github.com/mojs/mojs): an emphasis
// "pop" — a shockwave ring, rays and small shapes fly out on curved swirl paths with
// stagger and shrink as they go, while the centre word/emoji bounces in. Use it to hit a
// key word, a like, a milestone. Several bursts can fire in sequence.
export const shapeBurstSchema = z.object({
  bursts: z.array(z.object({
    text: z.string(),
    at: z.number().int().min(0), // frame
    x: z.number().min(0).max(1),
    y: z.number().min(0).max(1),
  })).min(1),
  shape: z.enum(["circle", "line", "triangle", "star", "mix"]),
  count: z.number().int().min(4).max(32),
  swirl: z.number().min(0).max(1),
  colors: z.array(z.string()).min(1),
  background: z.string(),
});

const STAR = "M0,-1 L0.24,-0.31 L0.95,-0.31 L0.38,0.12 L0.59,0.81 L0,0.4 L-0.59,0.81 L-0.38,0.12 L-0.95,-0.31 L-0.24,-0.31 Z";
const TRI = "M0,-1 L0.87,0.5 L-0.87,0.5 Z";

const Burst: React.FC<{ local: number; cx: number; cy: number; text: string } & Omit<z.infer<typeof shapeBurstSchema>, "bursts" | "background">> = ({ local, cx, cy, text, shape, count, swirl, colors }) => {
  const { fps } = useVideoConfig();
  const base = useBase();
  if (local < 0) return null;
  const R = base * 0.3;
  const ring = interpolate(local, [0, 16], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const pop = spring({ frame: local - 2, fps, config: { damping: 8, stiffness: 200, mass: 0.7 } });
  const textOut = interpolate(local, [40, 52], [1, 0], clamp);

  return (
    <>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        {/* shockwave ring */}
        <circle cx={cx} cy={cy} r={R * 0.9 * ring} fill="none" stroke={colors[0]} strokeWidth={base * 0.03 * (1 - ring)} opacity={1 - ring} />
        {Array.from({ length: count }, (_, i) => {
          const delay = (i % 3) * 1.5;
          const t = interpolate(local - delay, [0, 26], [0, 1], { easing: Easing.out(Easing.quad), ...clamp });
          if (t <= 0 || t >= 1) return null;
          const a0 = (i / count) * Math.PI * 2;
          const a = a0 + swirl * 0.9 * t * (i % 2 ? 1 : -1); // curved swirl path
          const dist = R * (0.35 + 0.75 * t) * (i % 2 ? 1 : 0.78);
          const x = cx + Math.cos(a) * dist;
          const y = cy + Math.sin(a) * dist;
          const size = base * 0.022 * (1 - t) * (i % 3 === 0 ? 1.4 : 1);
          const color = colors[i % colors.length];
          const kind = shape === "mix" ? (["circle", "line", "triangle", "star"] as const)[i % 4] : shape;
          if (kind === "line") {
            const len = base * 0.07 * (1 - t);
            return <line key={i} x1={x} y1={y} x2={x - Math.cos(a) * len} y2={y - Math.sin(a) * len} stroke={color} strokeWidth={base * 0.008} strokeLinecap="round" />;
          }
          if (kind === "circle") return <circle key={i} cx={x} cy={y} r={size} fill={color} />;
          return <path key={i} d={kind === "star" ? STAR : TRI} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + t * 180}) scale(${size * 1.3})`} fill={color} />;
        })}
      </svg>
      {text ? (
        <div style={{
          position: "absolute", left: cx, top: cy, transform: `translate(-50%, -50%) scale(${pop * textOut})`, opacity: textOut,
          fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.11, color: theme.colors.text, whiteSpace: "nowrap",
          textShadow: `0 ${base * 0.006}px ${base * 0.03}px rgba(0,0,0,0.45)`,
        }}>{text}</div>
      ) : null}
    </>
  );
};

export const ShapeBurst: React.FC<z.infer<typeof shapeBurstSchema>> = ({ bursts, background, ...rest }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {bursts.map((b, i) => <Burst key={i} local={frame - b.at} cx={b.x * width} cy={b.y * height} text={b.text} {...rest} />)}
    </AbsoluteFill>
  );
};
