import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Documentary: redaction reveal. A document drops onto the desk with black bars over the
// hidden words, a stamp hits, then the bars wipe away one by one and the hidden words
// light up. Mark hidden words in the text with [[double brackets]].
export const redactedDocSchema = z.object({
  heading: z.string(),
  reference: z.string(),
  stamp: z.string(),
  paragraphs: z.array(z.string()).min(1),
  revealStart: z.number().int().min(0), // frame when the first bar wipes off
  framesPerReveal: z.number().int().min(6),
});

const PAPER = "#F2EEE3";
const INK = "#1E1B18";
const RED = "#C8372D";
const TYPE = `'Courier New', Consolas, ${theme.fonts.bangla}`;

type Part = { text: string; secret: boolean; idx: number };
const parse = (paragraphs: string[]) => {
  let n = 0;
  return paragraphs.map((p) => p.split(/(\[\[[^\]]+\]\])/).filter(Boolean).map<Part>((s) => {
    const m = /^\[\[(.+)\]\]$/.exec(s);
    return m ? { text: m[1], secret: true, idx: n++ } : { text: s, secret: false, idx: -1 };
  }));
};

export const RedactedDoc: React.FC<z.infer<typeof redactedDocSchema>> = ({ heading, reference, stamp, paragraphs, revealStart, framesPerReveal }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const base = useBase();
  const parts = parse(paragraphs);
  const landscape = width > height;
  const docW = landscape ? base * 1.15 : base * 0.88;

  const drop = spring({ frame, fps, config: { damping: 15, stiffness: 110 } });
  const stampIn = spring({ frame: frame - 18, fps, config: { damping: 9, stiffness: 220, mass: 0.6 } });
  const push = interpolate(frame, [revealStart - 10, revealStart + 30], [1, 1.08], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3B3F46, #121418 75%)", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{
        width: docW, background: PAPER, color: INK, padding: base * 0.055, boxSizing: "border-box", position: "relative",
        transform: `translateY(${(1 - drop) * base * 0.6}px) rotate(${interpolate(drop, [0, 1], [6, -1.2])}deg) scale(${push})`,
        boxShadow: `0 ${base * 0.03}px ${base * 0.08}px rgba(0,0,0,0.6)`,
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(60,40,20,0.07) 1px, transparent 1px)", backgroundSize: `${base * 0.007}px ${base * 0.007}px`, pointerEvents: "none" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TYPE, fontSize: base * 0.022, opacity: 0.75 }}>
          <span>{reference}</span><span>PAGE 1 / 1</span>
        </div>
        <div style={{ fontFamily: TYPE, fontWeight: 700, fontSize: base * 0.045, margin: `${base * 0.025}px 0`, borderBottom: `${base * 0.003}px solid ${INK}`, paddingBottom: base * 0.015 }}>{heading}</div>
        {parts.map((para, pi) => (
          <p key={pi} style={{ fontFamily: TYPE, fontSize: base * 0.034, lineHeight: 1.65, margin: `0 0 ${base * 0.022}px` }}>
            {para.map((part, k) => {
              if (!part.secret) return <span key={k}>{part.text}</span>;
              const at = revealStart + part.idx * framesPerReveal;
              const wipe = interpolate(frame, [at, at + 10], [0, 1], { easing: Easing.bezier(0.65, 0, 0.35, 1), ...clamp });
              const glow = interpolate(frame, [at + 8, at + 20], [0, 1], clamp);
              return (
                <span key={k} style={{ position: "relative", whiteSpace: "nowrap", color: wipe > 0.5 ? RED : "transparent", fontWeight: 700 }}>
                  <span style={{ background: `rgba(200,55,45,${0.14 * glow})`, borderRadius: 3, padding: "0 2px" }}>{part.text}</span>
                  {/* the black bar: shrinks to the right as it wipes */}
                  <span style={{ position: "absolute", left: -2, right: -2, top: "12%", bottom: "8%", background: "#0C0C0C", transformOrigin: "100% 50%", transform: `scaleX(${1 - wipe})` }} />
                </span>
              );
            })}
          </p>
        ))}
        {/* Rubber stamp */}
        <div style={{
          position: "absolute", right: base * 0.05, top: base * 0.11, padding: `${base * 0.008}px ${base * 0.025}px`,
          border: `${base * 0.006}px solid ${RED}`, color: RED, fontFamily: theme.fonts.heading, fontWeight: 900,
          fontSize: base * 0.05, letterSpacing: base * 0.004, borderRadius: base * 0.008, opacity: 0.85 * Math.min(1, stampIn),
          transform: `rotate(-12deg) scale(${interpolate(stampIn, [0, 1], [2.2, 1])})`, mixBlendMode: "multiply",
        }}>{stamp}</div>
      </div>
    </AbsoluteFill>
  );
};
