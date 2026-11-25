import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Stacked testimonial cards: each new card slides up onto the top of the deck while the
// older cards step back (smaller, higher, dimmer), like a pile of notes. Use real quotes
// from real people only, with their permission.
export const stackTestimonialSchema = z.object({
  heading: z.string(),
  framesPerCard: z.number().int().min(20),
  accent: z.string(),
  cards: z.array(z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
  })).min(1),
});

export const StackTestimonial: React.FC<z.infer<typeof stackTestimonialSchema>> = ({ heading, framesPerCard, accent, cards }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const base = useBase();
  const landscape = width > height;
  const cardW = landscape ? base * 1.05 : base * 0.86;
  const headIn = interpolate(frame, [0, 14], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 30%, ${theme.colors.surface}, ${theme.colors.background} 70%)`, alignItems: "center", justifyContent: "center" }}>
      {heading ? (
        <div style={{ position: "absolute", top: landscape ? base * 0.08 : base * 0.22, fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.055, color: theme.colors.text, opacity: headIn }}>{heading}</div>
      ) : null}
      <div style={{ position: "relative", width: cardW, height: base * 0.45, marginTop: base * 0.08 }}>
        {cards.map((c, i) => {
          const start = 10 + i * framesPerCard;
          if (frame < start) return null;
          const enter = spring({ frame: frame - start, fps, config: { damping: 16, stiffness: 120 } });
          // How many cards have landed on top of this one (smoothly).
          const depth = cards.slice(i + 1).reduce((acc, _, k) => {
            const s = 10 + (i + 1 + k) * framesPerCard;
            return acc + interpolate(frame, [s, s + 14], [0, 1], { easing: Easing.bezier(0.16, 1, 0.3, 1), ...clamp });
          }, 0);
          if (depth > 3.2) return null;
          const y = (1 - enter) * base * 0.9 - depth * base * 0.045;
          const scale = 1 - depth * 0.06;
          const dim = 1 - Math.min(depth, 3) * 0.22;
          return (
            <div key={i} style={{
              position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${y}px) scale(${scale}) rotate(${(1 - enter) * 6}deg)`,
              transformOrigin: "50% 0%", zIndex: i, filter: `brightness(${dim})`,
              background: "#FFFFFF", color: "#16161D", borderRadius: base * 0.035, padding: base * 0.045, boxSizing: "border-box",
              boxShadow: `0 ${base * 0.02}px ${base * 0.06}px rgba(0,0,0,0.35)`,
            }}>
              <div style={{ fontFamily: theme.fonts.heading, fontWeight: 900, fontSize: base * 0.09, lineHeight: 0.6, color: accent, height: base * 0.04 }}>“</div>
              <div style={{ fontFamily: theme.fonts.body, fontWeight: 600, fontSize: base * (c.quote.length > 90 ? 0.036 : 0.044), lineHeight: 1.35 }}>{c.quote}</div>
              <div style={{ display: "flex", alignItems: "center", gap: base * 0.02, marginTop: base * 0.03 }}>
                <div style={{ width: base * 0.07, height: base * 0.07, borderRadius: "50%", background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.032, color: "#fff" }}>
                  {[...c.name].slice(0, 1).join("")}
                </div>
                <div>
                  <div style={{ fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.032 }}>{c.name}</div>
                  <div style={{ fontFamily: theme.fonts.body, fontSize: base * 0.026, color: "#6B6B78" }}>{c.role}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
