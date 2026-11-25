import { RemotionRiveCanvas } from "@remotion/rive";
import { AbsoluteFill, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Style #94 — Rive animations. Make (or download a free community file) in the Rive
// editor (rive.app), export the .riv file into public/, then set src "my-character.riv".
// Pick an artboard and an animation by name (or leave them empty for the defaults).
// Remotion plays the Rive timeline frame-accurately, so it renders the same every time.
export const riveSceneSchema = z.object({
  src: z.string(),
  artboard: z.string(),
  animation: z.string(),
  fit: z.enum(["contain", "cover", "fill", "fit-width", "fit-height", "none", "scale-down"]),
  background: z.string(),
  title: z.string(),
  subtitle: z.string(),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));

export const RiveScene: React.FC<z.infer<typeof riveSceneSchema>> = ({ src, artboard, animation, fit, background, title, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = useBase();
  const pop = spring({ frame: frame - 4, fps, config: { damping: 12, stiffness: 160 } });
  const textIn = interpolate(frame, [10, 24], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {src ? (
        <RemotionRiveCanvas
          src={resolve(src)}
          fit={fit}
          artboard={artboard || undefined}
          animation={animation || undefined}
        />
      ) : (
        // No .riv yet: an instruction card so the template still previews.
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div style={{
            transform: `scale(${0.85 + pop * 0.15})`, opacity: pop, width: base * 0.78, padding: base * 0.05, borderRadius: base * 0.04,
            background: theme.colors.surface, border: `${base * 0.003}px solid rgba(255,255,255,0.1)`, textAlign: "center",
          }}>
            <div style={{ fontSize: base * 0.11, lineHeight: 1 }}>🎛️</div>
            <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.05, color: theme.colors.text, marginTop: base * 0.02 }}>Rive scene</div>
            <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.03, color: theme.colors.muted, marginTop: base * 0.015, lineHeight: 1.4 }}>
              Export a .riv file from rive.app into public/<br />and set <span style={{ color: theme.colors.accent }}>src</span> to its name
            </div>
          </div>
        </AbsoluteFill>
      )}
      {title ? (
        <div style={{ position: "absolute", top: base * 0.07, left: 0, right: 0, textAlign: "center", opacity: textIn, transform: `translateY(${(1 - textIn) * -base * 0.02}px)` }}>
          <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.07, color: theme.colors.text }}>{title}</div>
          {subtitle ? <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.032, color: theme.colors.muted }}>{subtitle}</div> : null}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
