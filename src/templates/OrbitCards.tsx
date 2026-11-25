import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Orbit cards: feature cards travel around a centre title on a tilted ellipse. Depth is
// faked with scale, blur and stacking order; the card passing the front gets the accent.
// The orbit makes a whole number of turns, so the video loops cleanly.
export const orbitCardsSchema = z.object({
  center: z.string(),
  subtitle: z.string(),
  turns: z.number().int().min(1),
  tilt: z.number().min(0).max(0.9), // 0 = flat circle, 0.9 = very flat ellipse
  accent: z.string(),
  cards: z.array(z.object({ icon: z.string(), title: z.string() })).min(2),
});

export const OrbitCards: React.FC<z.infer<typeof orbitCardsSchema>> = ({ center, subtitle, turns, tilt, accent, cards }) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const base = useBase();
  const landscape = width > height;
  const rx = landscape ? width * 0.36 : width * 0.4;
  // Tall frames get a rounder orbit so the front cards pass below the title, not over it.
  const ry = landscape ? rx * (1 - tilt) : rx * (1 - tilt * 0.25);
  const intro = spring({ frame, fps, config: { damping: 18, stiffness: 80 } });
  const spin = (frame / durationInFrames) * turns * Math.PI * 2;
  const centerIn = interpolate(frame, [6, 22], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });
  const cardW = base * 0.26;

  const placed = cards.map((c, i) => {
    const a = spin + (i / cards.length) * Math.PI * 2 + Math.PI / 2;
    const depth = (Math.sin(a) + 1) / 2; // 1 = front, 0 = back
    return { c, i, x: Math.cos(a) * rx * intro, y: Math.sin(a) * ry * intro, depth };
  });
  // Only the single front-most card gets the accent.
  const frontIndex = placed.reduce((best, p) => (p.depth > best.depth ? p : best), placed[0]).i;

  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${theme.colors.surface}, ${theme.colors.background} 70%)`, overflow: "hidden" }}>
      {/* orbit path */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <ellipse cx={width / 2} cy={height / 2} rx={rx * intro} ry={ry * intro} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={2} strokeDasharray="6 10" />
      </svg>
      {/* back cards first, then the title, then front cards */}
      {[false, true].map((front) => (
        <AbsoluteFill key={String(front)}>
          {placed.filter((p) => (p.depth >= 0.5) === front).sort((a, b) => a.depth - b.depth).map(({ c, i, x, y, depth }) => {
            const isFront = i === frontIndex && depth > 0.85;
            return (
              <div key={i} style={{
                position: "absolute", left: width / 2 + x, top: height / 2 + y, width: cardW,
                transform: `translate(-50%, -50%) scale(${0.62 + depth * 0.45})`, filter: `blur(${(1 - depth) * 3}px)`, opacity: 0.45 + depth * 0.55,
                background: isFront ? accent : theme.colors.surface, color: isFront ? "#111" : theme.colors.text,
                border: `2px solid ${isFront ? accent : "rgba(255,255,255,0.12)"}`, borderRadius: base * 0.03, padding: base * 0.025,
                textAlign: "center", boxShadow: `0 ${base * 0.015}px ${base * 0.04}px rgba(0,0,0,${0.15 + depth * 0.3})`,
              }}>
                <div style={{ fontSize: base * 0.06 }}>{c.icon}</div>
                <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.03, marginTop: base * 0.008 }}>{c.title}</div>
              </div>
            );
          })}
          {!front ? (
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center", opacity: centerIn, transform: `scale(${0.9 + centerIn * 0.1})` }}>
              <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.08, color: theme.colors.text, maxWidth: rx * 1.3, lineHeight: 1.05 }}>{center}</div>
              {subtitle ? <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.03, color: theme.colors.muted, marginTop: base * 0.01 }}>{subtitle}</div> : null}
            </AbsoluteFill>
          ) : null}
        </AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};
