import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Rolling number (technique learned from number-flow, MIT, github.com/barvian/number-flow):
// every digit is its own vertical reel that rolls to the new value, reels stagger from
// right to left, commas/units slide in, and the number can step through several values
// (e.g. 1,200 → 54,000 → 1,000,000). Bangla digits supported.
export const rollingNumberSchema = z.object({
  values: z.array(z.number()).min(1),
  framesPerStep: z.number().int().min(15),
  prefix: z.string(),
  suffix: z.string(),
  label: z.string(),
  digits: z.enum(["latin", "bangla"]),
  grouping: z.boolean(), // thousands separators
  accent: z.string(),
});

const BN = "০১২৩৪৫৬৭৮৯";
const glyph = (d: number, digits: "latin" | "bangla") => (digits === "bangla" ? BN[d] : String(d));

// Format with Indian/Western grouping → array of chars, right-aligned.
const formatChars = (n: number, grouping: boolean) => {
  const s = Math.round(Math.abs(n)).toString();
  if (!grouping) return s.split("");
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ",").split("");
};

export const RollingNumber: React.FC<z.infer<typeof rollingNumberSchema>> = ({ values, framesPerStep, prefix, suffix, label, digits, grouping, accent }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const base = useBase();
  const step =Math.min(values.length - 1, Math.floor(frame / framesPerStep));
  const local = frame - step * framesPerStep;
  const prevVal = step === 0 ? 0 : values[step - 1];
  const curVal = values[step];

  const cur = formatChars(curVal, grouping);
  const prev = formatChars(prevVal, grouping);
  const len = Math.max(cur.length, prev.length);
  // Right-align both so reels line up by place value.
  const pad = (a: string[]) => Array(len - a.length).fill("").concat(a);
  const curP = pad(cur);
  const prevP = pad(prev);

  // Shrink to fit the widest value (digits ≈0.66em, commas ≈0.26em, plus prefix/suffix).
  const widest = Math.max(...values.map((v) => formatChars(v, grouping).reduce((a, c) => a + (c === "," ? 0.26 : 0.66), 0)));
  const extra = prefix.length * 0.6 + suffix.length * 0.4;
  const fontSize = Math.min(base * 0.2, (width * 0.86) / (widest + extra));
  const cellH = fontSize * 1.15;
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 180 } });
  const labelIn = interpolate(frame, [6, 20], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, ${theme.colors.surface}, ${theme.colors.background} 75%)`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", alignItems: "center", fontFamily: theme.fonts.heading, fontWeight: 900, fontSize, color: theme.colors.text, lineHeight: 1, transform: `scale(${1 + 0.04 * Math.sin(Math.min(1, pop) * Math.PI)})` }}>
        {prefix ? <span style={{ color: accent, marginRight: fontSize * 0.08 }}>{prefix}</span> : null}
        {curP.map((ch, i) => {
          const fromRight = len - 1 - i;
          const delay = fromRight * 2; // reels start from the right
          const t = interpolate(local - delay, [0, 22], [0, 1], { easing: Easing.bezier(0.2, 0, 0, 1), ...clamp });
          const before = prevP[i];
          const visible = ch !== "" || (before !== "" && t < 1);
          const widthT = ch === "" ? 1 - t : before === "" ? t : 1;
          if (ch === "," || before === ",") {
            const show = ch === "," ? t : 1 - t;
            return <span key={i} style={{ display: "inline-block", width: fontSize * 0.26 * show, opacity: show, overflow: "hidden", color: theme.colors.muted }}>,</span>;
          }
          if (!visible) return null;
          const a = before === "" ? 0 : Number(before);
          const b = ch === "" ? 0 : Number(ch);
          // Roll upward through the reel; add a full turn on the ones place for energy.
          const turns = fromRight === 0 && step > 0 ? 10 : 0;
          const pos = a + ((b - a + 10) % 10 + turns) * t;
          return (
            <span key={i} style={{ display: "inline-block", height: cellH, width: fontSize * 0.66 * widthT, overflow: "hidden", position: "relative", opacity: Math.min(1, widthT * 1.5) }}>
              <span style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateY(${-(pos % 10) * cellH}px)` }}>
                {Array.from({ length: 11 }, (_, d) => (
                  <span key={d} style={{ display: "block", height: cellH, lineHeight: `${cellH}px`, textAlign: "center" }}>{glyph(d % 10, digits)}</span>
                ))}
              </span>
            </span>
          );
        })}
        {suffix ? <span style={{ color: accent, marginLeft: fontSize * 0.06, fontSize: fontSize * 0.6 }}>{suffix}</span> : null}
      </div>
      {label ? (
        <div style={{ marginTop: base * 0.03, opacity: labelIn, transform: `translateY(${(1 - labelIn) * base * 0.02}px)`, fontFamily: theme.fonts.body, fontWeight: 600, fontSize: base * 0.045, color: theme.colors.muted }}>{label}</div>
      ) : null}
      {/* progress dots for multi-step */}
      {values.length > 1 ? (
        <div style={{ position: "absolute", bottom: base * 0.12, display: "flex", gap: base * 0.015 }}>
          {values.map((_, i) => <div key={i} style={{ width: base * 0.014, height: base * 0.014, borderRadius: "50%", background: i === step ? accent : theme.colors.muted, opacity: i === step ? 1 : 0.4 }} />)}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
