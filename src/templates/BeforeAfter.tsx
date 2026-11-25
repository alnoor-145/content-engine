import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Before / after split mask: a divider with a handle sweeps across, revealing the "after"
// picture under the "before" one, swings back and settles in the middle so both show.
// "circle" mode grows the after picture from a circle instead. Use two real photos of the
// same scene; for a quick demo the before can be the same photo with a filter.
export const beforeAfterSchema = z.object({
  beforeSrc: z.string(),
  afterSrc: z.string(),
  beforeFilter: z.string(), // CSS filter on the before picture, e.g. "grayscale(1)"
  beforeLabel: z.string(),
  afterLabel: z.string(),
  mode: z.enum(["split", "circle"]),
  accent: z.string(),
  title: z.string(),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const cover: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

export const BeforeAfter: React.FC<z.infer<typeof beforeAfterSchema>> = ({ beforeSrc, afterSrc, beforeFilter, beforeLabel, afterLabel, mode, accent, title }) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const base = useBase();
  // 0..1 = how much of the frame shows "after" (from the left).
  const pos = interpolate(frame, [15, 55, 80, 100], [0, 1, 0.38, 0.5], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
  const push = interpolate(frame, [0, durationInFrames], [1.04, 1.1], clamp);
  const labelIn = interpolate(frame, [4, 16], [0, 1], clamp);
  const circleR = interpolate(frame, [15, 60], [0, Math.hypot(width, height) * 0.36], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });

  const afterClip = mode === "split" ? `inset(0 ${(1 - pos) * 100}% 0 0)` : `circle(${circleR}px at 50% 50%)`;
  const x = pos * width;

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Img src={resolve(beforeSrc)} style={{ ...cover, filter: beforeFilter || undefined, transform: `scale(${push})` }} />
      <div style={{ position: "absolute", inset: 0, clipPath: afterClip }}>
        <Img src={resolve(afterSrc)} style={{ ...cover, transform: `scale(${push})` }} />
      </div>
      {mode === "split" && pos > 0.001 && pos < 0.999 ? (
        <>
          <div style={{ position: "absolute", top: 0, bottom: 0, left: x - base * 0.003, width: base * 0.006, background: "#fff", boxShadow: "0 0 12px rgba(0,0,0,0.5)" }} />
          <div style={{
            position: "absolute", left: x, top: height / 2, width: base * 0.075, height: base * 0.075, transform: "translate(-50%, -50%)",
            borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.03, color: "#111", boxShadow: "0 4px 14px rgba(0,0,0,0.4)",
          }}>◀ ▶</div>
        </>
      ) : null}
      {mode === "circle" ? (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <circle cx={width / 2} cy={height / 2} r={circleR} fill="none" stroke="#fff" strokeWidth={base * 0.005} />
        </svg>
      ) : null}
      {/* labels: before on the right side (still covered), after on the left */}
      {[{ text: afterLabel, left: true, bg: accent }, { text: beforeLabel, left: false, bg: "rgba(0,0,0,0.65)" }].map((l) => (
        <div key={l.text} style={{
          position: "absolute", top: base * 0.06, [l.left ? "left" : "right"]: base * 0.05, opacity: labelIn,
          background: l.bg, color: l.left ? "#111" : "#fff", borderRadius: base * 0.012, padding: `${base * 0.008}px ${base * 0.02}px`,
          fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.035,
        }}>{l.text}</div>
      ))}
      {title ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: base * 0.08, textAlign: "center", opacity: labelIn, fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.055, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,0.7)" }}>{title}</div>
      ) : null}
    </AbsoluteFill>
  );
};
