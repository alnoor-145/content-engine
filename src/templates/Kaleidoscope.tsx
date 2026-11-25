import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Kaleidoscope intro: one picture (your photo, or built-in drifting shapes) is cut into
// mirrored wedges around the centre. The source turns and zooms, so the pattern blooms;
// then a title slide wipes in over it. Alternate wedges are mirrored, so seams always match.
export const kaleidoscopeSchema = z.object({
  src: z.string(),
  segments: z.number().int().min(3).max(16),
  spin: z.number(), // source turns over the whole video
  palette: z.array(z.string()).min(2),
  background: z.string(),
  title: z.string(),
  subtitle: z.string(),
  titleAt: z.number().int().min(0),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const hash = (n: number) => { const x = Math.sin(n * 43.17 + 3.7) * 43758.5453; return x - Math.floor(x); };

export const Kaleidoscope: React.FC<z.infer<typeof kaleidoscopeSchema>> = ({ src, segments, spin, palette, background, title, subtitle, titleAt }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const base = useBase();
  const R = Math.hypot(width, height) / 2 + 4;
  const prog = frame / durationInFrames;
  const rot = prog * spin * 360;
  const zoom = interpolate(prog, [0, 1], [1.4, 0.9], { easing: Easing.inOut(Easing.sin) });
  const half = Math.PI / segments;
  const wedge = `M 0 0 L ${Math.cos(-half) * R} ${Math.sin(-half) * R} A ${R} ${R} 0 0 1 ${Math.cos(half) * R} ${Math.sin(half) * R} Z`;
  const id = `kal-${segments}`;

  // The source picture drawn around (0,0).
  const source = src ? (
    <image href={resolve(src)} x={-R} y={-R} width={R * 2} height={R * 2} preserveAspectRatio="xMidYMid slice"
      transform={`rotate(${rot}) scale(${zoom}) translate(${R * 0.15} 0)`} />
  ) : (
    <g transform={`rotate(${rot}) scale(${zoom})`}>
      {Array.from({ length: 40 }, (_, i) => {
        const a = hash(i) * Math.PI * 2 + prog * (hash(i + 9) - 0.5) * 6;
        const dist = R * (0.03 + Math.pow(hash(i + 3), 1.6) * 0.6);
        const x = Math.cos(a) * dist;
        const y = Math.sin(a) * dist;
        const s = base * (0.03 + hash(i + 5) * 0.12);
        const c = palette[i % palette.length];
        return i % 3 === 0
          ? <circle key={i} cx={x} cy={y} r={s} fill={c} opacity={0.9} />
          : i % 3 === 1
            ? <rect key={i} x={x - s} y={y - s * 0.3} width={s * 2} height={s * 0.6} rx={s * 0.3} fill={c} transform={`rotate(${hash(i + 1) * 180 + prog * 120} ${x} ${y})`} />
            : <polygon key={i} points={`${x},${y - s} ${x + s * 0.87},${y + s * 0.5} ${x - s * 0.87},${y + s * 0.5}`} fill="none" stroke={c} strokeWidth={base * 0.008} />;
      })}
    </g>
  );

  const tIn = interpolate(frame, [titleAt, titleAt + 18], [0, 1], { easing: Easing.bezier(0.7, 0, 0.2, 1), ...clamp });
  const bloom = interpolate(frame, [0, 20], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });

  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        <defs><clipPath id={id}><path d={wedge} /></clipPath></defs>
        <g transform={`translate(${width / 2} ${height / 2}) scale(${bloom}) rotate(${-rot * 0.3})`}>
          {Array.from({ length: segments }, (_, k) => (
            <g key={k} transform={`rotate(${(k * 360) / segments})`}>
              <g transform={k % 2 ? "scale(1,-1)" : undefined}>
                <g clipPath={`url(#${id})`}>{source}</g>
              </g>
            </g>
          ))}
        </g>
      </svg>
      {/* title slide: a band wipes across, text sits on it */}
      {title ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: "100%", padding: `${base * 0.05}px 0`, background: "rgba(10,10,16,0.78)", clipPath: `inset(0 ${(1 - tIn) * 100}% 0 0)`, textAlign: "center" }}>
            <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.09, color: "#fff", letterSpacing: base * 0.002 }}>{title}</div>
            {subtitle ? <div style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: base * 0.032, color: "rgba(255,255,255,0.8)", marginTop: base * 0.008 }}>{subtitle}</div> : null}
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
