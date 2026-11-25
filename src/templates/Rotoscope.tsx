import { AbsoluteFill, Easing, Freeze, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Style #96 — Rotoscope look. Turns your own footage (or a photo) into a traced,
// hand-drawn animation: ink outlines found from the edges, flat posterized colour,
// held "on twos" so it moves like drawings, and a little line boil so every drawing
// looks re-traced. Put a clip in public/ ("my-clip.mp4") or a photo ("demo-photo.jpg").
export const rotoscopeSchema = z.object({
  src: z.string(),
  look: z.enum(["color", "ink", "neon"]),
  hold: z.number().int().min(1).max(4),
  levels: z.number().int().min(2).max(8),
  lineStrength: z.number().min(0).max(3),
  boil: z.number().min(0).max(8),
  title: z.string(),
  subtitle: z.string(),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const isVideo = (src: string) => /\.(mp4|webm|mov|mkv|m4v)$/i.test(src);

export const Rotoscope: React.FC<z.infer<typeof rotoscopeSchema>> = ({ src, look, hold, levels, lineStrength, boil, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const base = useBase();
  const drawing = Math.floor(frame / hold);
  const heldFrame = drawing * hold; // time only moves on each new drawing
  const id = `roto-${look}-${levels}`;
  const table = Array.from({ length: levels }, (_, i) => (i / (levels - 1)).toFixed(3)).join(" ");
  const slope = -2 - lineStrength * 2;
  const threshold = 0.05;

  // Line colour / paper per look.
  const ink = look === "neon" ? "#0B0B1A" : "#1A1410";
  const media: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", filter: `url(#${id})` };

  // Photos get a slow push-in (stepped too), so a still still feels animated.
  const prog = heldFrame / durationInFrames;
  const push = interpolate(prog, [0, 1], [1.04, 1.16], { easing: Easing.inOut(Easing.sin) });

  const content = isVideo(src) ? (
    <Freeze frame={heldFrame}>
      <OffthreadVideo src={resolve(src)} muted style={media} />
    </Freeze>
  ) : (
    <Img src={resolve(src)} style={{ ...media, transform: `scale(${push})` }} />
  );

  const textIn = interpolate(frame, [8, 22], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: look === "ink" ? "#F4EBD9" : "#111", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          {/* Line boil: a tiny wobble that changes with every drawing */}
          <feTurbulence type="fractalNoise" baseFrequency={0.012} numOctaves={2} seed={drawing % 97} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={boil} xChannelSelector="R" yChannelSelector="G" result="wob" />
          {/* Flat colour bands */}
          <feComponentTransfer in="wob" result="poster">
            <feFuncR type="discrete" tableValues={table} />
            <feFuncG type="discrete" tableValues={table} />
            <feFuncB type="discrete" tableValues={table} />
          </feComponentTransfer>
          {/* Ink outlines from edges: grayscale → edge kernel → invert/threshold */}
          <feColorMatrix in="wob" type="saturate" values="0" result="gray" />
          {/* Blur first so photo grain / compression noise doesn't turn into speckles */}
          <feGaussianBlur in="gray" stdDeviation={2.2} result="soft" />
          {/* Trace the borders between flat tone bands (clean, like hand-traced shapes) */}
          <feComponentTransfer in="soft" result="bands">
            <feFuncR type="discrete" tableValues={table} />
            <feFuncG type="discrete" tableValues={table} />
            <feFuncB type="discrete" tableValues={table} />
          </feComponentTransfer>
          <feConvolveMatrix in="bands" order={3} kernelMatrix="-1 -1 -1 -1 8 -1 -1 -1 -1" preserveAlpha result="edge" />
          {/* Ignore weak edges (grain) below the threshold, darken strong ones to ink */}
          <feComponentTransfer in="edge" result="lines">
            <feFuncR type="linear" slope={slope} intercept={1 - slope * threshold} />
            <feFuncG type="linear" slope={slope} intercept={1 - slope * threshold} />
            <feFuncB type="linear" slope={slope} intercept={1 - slope * threshold} />
          </feComponentTransfer>
          {look === "color" ? (
            <>
              <feColorMatrix in="poster" type="saturate" values="1.35" result="vivid" />
              <feBlend in="vivid" in2="lines" mode="multiply" />
            </>
          ) : look === "ink" ? (
            <>
              {/* Lines only on warm paper, with one soft grey shade band */}
              <feComponentTransfer in="gray" result="shade">
                <feFuncR type="discrete" tableValues="0.78 0.93 0.96" />
                <feFuncG type="discrete" tableValues="0.74 0.9 0.92" />
                <feFuncB type="discrete" tableValues="0.66 0.82 0.85" />
              </feComponentTransfer>
              <feBlend in="shade" in2="lines" mode="multiply" />
            </>
          ) : (
            <>
              {/* Neon: glowing inverted lines on dark */}
              <feComponentTransfer in="lines" result="inv">
                <feFuncR type="table" tableValues="1 0.1" />
                <feFuncG type="table" tableValues="0.95 0.05" />
                <feFuncB type="table" tableValues="0.3 0.2" />
              </feComponentTransfer>
              <feGaussianBlur in="inv" stdDeviation={2} result="glow" />
              <feMerge>
                <feMergeNode in="glow" />
                <feMergeNode in="inv" />
              </feMerge>
            </>
          )}
        </filter>
      </svg>
      {src ? content : (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", color: theme.colors.muted, fontFamily: theme.fonts.body, fontSize: base * 0.035 }}>
          Put a video or photo in public/ and set "src"
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "linear-gradient(transparent 60%, rgba(0,0,0,0.55))" }} />
      {title ? (
        <div style={{ position: "absolute", left: base * 0.06, bottom: base * 0.07, opacity: textIn, transform: `translateY(${(1 - textIn) * base * 0.03}px)` }}>
          <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.08, color: "#fff", WebkitTextStroke: `${base * 0.003}px ${ink}` }}>{title}</div>
          <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.035, color: "rgba(255,255,255,0.85)" }}>{subtitle}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
