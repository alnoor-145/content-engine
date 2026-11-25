import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Round logo reveal with ripples: the round badge pops in, rings ripple outward on a
// steady beat (like a drop in water), then the name wipes in under it. Use your own
// logo image (public/) or initials.
export const logoRippleSchema = z.object({
  logoSrc: z.string(),
  initials: z.string(),
  name: z.string(),
  tagline: z.string(),
  color: z.string(),
  background: z.string(),
  ringEvery: z.number().int().min(6), // frames between ripples (e.g. 15 = 120 BPM at 30fps)
  ringCount: z.number().int().min(1).max(12),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));

export const LogoRipple: React.FC<z.infer<typeof logoRippleSchema>> = ({ logoSrc, initials, name, tagline, color, background, ringEvery, ringCount }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = useBase();
  const R = base * 0.13;
  const pop = spring({ frame: frame - 4, fps, config: { damping: 11, stiffness: 160 } });
  const nameStart = 18 + ringEvery;
  const wipe = interpolate(frame, [nameStart, nameStart + 16], [0, 1], { easing: Easing.bezier(0.7, 0, 0.2, 1), ...clamp });
  const tagIn = interpolate(frame, [nameStart + 10, nameStart + 26], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });
  // Badge "breathes" on each ripple.
  const sinceRing = (frame - 6) % ringEvery;
  const thump = frame > 6 ? interpolate(sinceRing, [0, 4, ringEvery], [1.05, 1, 1], clamp) : 1;

  return (
    <AbsoluteFill style={{ background, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ position: "relative", width: R * 2, height: R * 2, transform: `translateY(${-base * 0.06 * wipe}px)` }}>
        <svg style={{ position: "absolute", left: -base, top: -base, width: R * 2 + base * 2, height: R * 2 + base * 2, overflow: "visible" }}>
          {Array.from({ length: ringCount }, (_, i) => {
            const start = 6 + i * ringEvery;
            const t = interpolate(frame - start, [0, ringEvery * 3], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
            if (frame < start || t >= 1) return null;
            return <circle key={i} cx={base + R} cy={base + R} r={R * (1 + t * 2.6)} fill="none" stroke={color} strokeWidth={base * 0.006 * (1 - t) + 1} opacity={(1 - t) * 0.8} />;
          })}
        </svg>
        <div style={{
          position: "absolute", inset: 0, borderRadius: "50%", background: color, overflow: "hidden",
          transform: `scale(${pop * thump})`, display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: `0 ${base * 0.01}px ${base * 0.04}px rgba(0,0,0,0.25)`,
        }}>
          {logoSrc ? <Img src={resolve(logoSrc)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : (
            <span style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: R * 0.8, color: "#fff" }}>{initials}</span>
          )}
        </div>
      </div>
      <div style={{ position: "absolute", top: "50%", marginTop: R * 0.85, textAlign: "center", width: "90%" }}>
        <div style={{ clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`, fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.075, color: theme.colors.text }}>{name}</div>
        <div style={{ opacity: tagIn, transform: `translateY(${(1 - tagIn) * base * 0.015}px)`, fontFamily: theme.fonts.body, fontWeight: 500, fontSize: base * 0.032, color: theme.colors.muted, marginTop: base * 0.008 }}>{tagline}</div>
      </div>
    </AbsoluteFill>
  );
};
