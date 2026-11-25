import { AbsoluteFill, interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Procedural gradient background that loops seamlessly. Soft colour blobs travel on
// closed paths (every motion is a whole number of sine cycles per loop, so the last
// frame flows into the first), each blob slowly shifts through the palette, and a fine
// film grain keeps it from banding. Use it on its own with a title, or as a backdrop
// (export <GradientBackdrop/>) behind other scenes.
export const gradientLoopSchema = z.object({
  palette: z.array(z.string()).min(2),
  background: z.string(),
  blobs: z.number().int().min(2).max(8),
  loopSeconds: z.number().min(1),
  loops: z.number().int().min(1), // how many times the loop plays in the video
  softness: z.number().min(0).max(1), // 0 = crisp shapes, 1 = very soft
  motion: z.enum(["drift", "swirl"]), // swirl = blobs circle the centre like stirred paint
  grain: z.number().min(0).max(1),
  seed: z.number().int(),
  title: z.string(),
  subtitle: z.string(),
});

export const GRADIENT_PRESETS = {
  sunset: ["#FF7A59", "#FF4D6D", "#FFD84D", "#7B2FF7"],
  ocean: ["#00C2FF", "#3A47D5", "#00F5A0", "#0B1F4B"],
  aurora: ["#7CFFB2", "#4DD4FF", "#9B5CFF", "#0B0F1A"],
  candy: ["#FF9AE0", "#A78BFA", "#7DD3FC", "#FDE68A"],
  bangladesh: ["#006A4E", "#F42A41", "#0FA36B", "#FFD84D"],
} as const;

const hash = (n: number) => { const x = Math.sin(n * 78.233 + 12.9898) * 43758.5453; return x - Math.floor(x); };

type BackdropProps = Pick<z.infer<typeof gradientLoopSchema>, "palette" | "background" | "blobs" | "loopSeconds" | "softness" | "grain" | "seed"> & { motion?: "drift" | "swirl" };

export const GradientBackdrop: React.FC<BackdropProps> = ({ palette, background, blobs, loopSeconds, softness, grain, seed, motion = "drift" }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const base = useBase();
  const loopFrames = Math.round(loopSeconds * fps);
  const theta = ((frame % loopFrames) / loopFrames) * Math.PI * 2; // 0..2π, seamless

  const layers = Array.from({ length: blobs }, (_, i) => {
    const r = (k: number) => hash(seed * 97 + i * 13 + k);
    // Whole-number frequencies (1 or 2 cycles per loop) keep the loop seamless.
    const fx = 1 + Math.floor(r(1) * 2);
    const fy = 1 + Math.floor(r(2) * 2);
    let cx: number, cy: number;
    if (motion === "swirl") {
      // Every blob circles the centre once per loop at its own radius; inner ones lag, like stirring.
      const rad = 0.12 + r(5) * 0.3;
      const a = theta * (i % 2 ? 1 : 2) + r(4) * 6.283 + Math.sin(theta + r(7) * 6.283) * 0.6;
      cx = 0.5 + Math.cos(a) * rad * 1.2;
      cy = 0.5 + Math.sin(a) * rad;
    } else {
      cx = 0.5 + (r(3) - 0.5) * 0.5 + Math.sin(theta * fx + r(4) * 6.283) * (0.22 + r(5) * 0.18);
      cy = 0.5 + (r(6) - 0.5) * 0.5 + Math.cos(theta * fy + r(7) * 6.283) * (0.22 + r(8) * 0.18);
    }
    const size = (0.45 + r(9) * 0.45) * (1 + 0.12 * Math.sin(theta + r(10) * 6.283));
    // Colour travels around the palette once per loop (also seamless).
    const n = palette.length;
    const p = (((theta / (Math.PI * 2)) * n + i * (n / blobs)) % n + n) % n;
    const c0 = palette[Math.floor(p) % n];
    const c1 = palette[(Math.floor(p) + 1) % n];
    const color = interpolateColors(p - Math.floor(p), [0, 1], [c0, c1]);
    return { cx, cy, size, color };
  });

  const blurPx = base * (0.02 + softness * 0.12);
  const filterId = `gl-grain-${seed}`;

  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `blur(${blurPx}px) saturate(1.15)`, transform: "scale(1.15)" }}>
        {layers.map((l, i) => {
          const d = Math.max(width, height) * l.size;
          return (
            <div key={i} style={{
              position: "absolute", left: l.cx * width - d / 2, top: l.cy * height - d / 2, width: d, height: d, borderRadius: "50%",
              background: `radial-gradient(circle at 50% 50%, ${l.color} 0%, ${l.color} ${30 - softness * 20}%, transparent 70%)`,
              mixBlendMode: i === 0 ? "normal" : "screen", opacity: 0.9,
            }} />
          );
        })}
      </AbsoluteFill>
      {grain > 0 ? (
        <>
          <svg width={0} height={0} style={{ position: "absolute" }}>
            <filter id={filterId}>
              {/* grain changes every 2 frames, like film */}
              <feTurbulence type="fractalNoise" baseFrequency={0.85} numOctaves={2} seed={Math.floor(frame / 2) % 50} />
              <feColorMatrix type="saturate" values="0" />
            </filter>
          </svg>
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18 * grain, mixBlendMode: "overlay" }}>
            <rect width="100%" height="100%" filter={`url(#${filterId})`} />
          </svg>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

export const GradientLoop: React.FC<z.infer<typeof gradientLoopSchema>> = ({ title, subtitle, loops: _loops, ...backdrop }) => {
  const frame = useCurrentFrame();
  const base = useBase();
  const textIn = interpolate(frame, [8, 26], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <GradientBackdrop {...backdrop} />
      {title || subtitle ? (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", padding: base * 0.08 }}>
          {title ? (
            <div style={{
              opacity: textIn, transform: `translateY(${(1 - textIn) * base * 0.03}px)`, filter: `blur(${(1 - textIn) * 8}px)`,
              fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.1, color: "#fff", lineHeight: 1.05,
              textShadow: `0 ${base * 0.006}px ${base * 0.04}px rgba(0,0,0,0.25)`,
            }}>{title}</div>
          ) : null}
          {subtitle ? (
            <div style={{ marginTop: base * 0.02, opacity: textIn * 0.9, fontFamily: theme.fonts.body, fontWeight: 600, fontSize: base * 0.04, color: "rgba(255,255,255,0.9)" }}>{subtitle}</div>
          ) : null}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
