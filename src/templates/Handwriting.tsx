import { useCallback, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TegakiEngine } from "tegaki/core";
import { TegakiRenderer } from "tegaki/react";
import harfbuzzShaper from "tegaki/shaper-harfbuzz";
import atma from "tegaki/fonts/atma";
import caveat from "tegaki/fonts/caveat";
import hersheyScript from "tegaki/fonts/hershey-script";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Handwriting: text writes itself stroke by stroke, like a pen, using the open-source
// Tegaki engine (MIT, github.com/gkurt/tegaki). Works for Bangla (font "atma", shaped
// with harfbuzz so conjuncts are right) and English. Time is driven by the video frame,
// so every render is identical.
TegakiEngine.registerShaper(harfbuzzShaper);

const FONTS = { atma, caveat, "hershey-script": hersheyScript } as const;

/** Rough seconds a line takes to write at speed 1 (≈0.7 s per character + a small gap). */
export const lineSeconds = (line: string) => line.length * 0.7 + 0.4;

export const handwritingSchema = z.object({
  lines: z.array(z.string()).min(1),
  font: z.enum(["atma", "caveat", "hershey-script"]),
  speed: z.number().min(0.25).max(4), // 1 = natural pen speed
  inkColor: z.string(),
  paper: z.enum(["cream", "white", "chalkboard", "dark"]),
  sizeScale: z.number().min(0.3).max(2),
  glow: z.boolean(),
  startDelay: z.number().min(0), // seconds before writing starts
});

const PAPER: Record<z.infer<typeof handwritingSchema>["paper"], string> = {
  cream: "#F4EBD9",
  white: "#FAFAF7",
  chalkboard: "radial-gradient(circle at 50% 40%, #2F4A3A, #1B2B22 80%)",
  dark: theme.colors.background,
};

export const Handwriting: React.FC<z.infer<typeof handwritingSchema>> = ({ lines, font, speed, inkColor, paper, sizeScale, glow, startDelay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const base = useBase();
  // Hold the render until Tegaki has loaded the font and finished shaping.
  const [handle] = useState(() => delayRender("tegaki: font + shaping"));
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const onTimeline = useCallback(() => {
    // The timeline is reported again after async shaping; wait until it settles.
    setTimer((old) => {
      if (old) clearTimeout(old);
      return setTimeout(() => continueRender(handle), 400);
    });
  }, [handle]);
  void timer;

  const t = Math.max(0, frame / fps - startDelay) * speed;
  const fontSize = base * 0.11 * sizeScale;
  const fadeIn = interpolate(frame, [0, 8], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: PAPER[paper], alignItems: "center", justifyContent: "center", opacity: fadeIn }}>
      {paper === "cream" || paper === "white" ? (
        <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)", backgroundSize: `${base * 0.012}px ${base * 0.012}px` }} />
      ) : null}
      {/* One renderer per line so each line centres; each line starts when the previous one ends. */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: fontSize * 0.25, width: "88%" }}>
        {lines.map((line, i) => {
          const before = lines.slice(0, i).reduce((a, l) => a + lineSeconds(l), 0);
          return (
            <TegakiRenderer
              key={i}
              font={FONTS[font]}
              time={Math.max(0, t - before)}
              seed={7 + i}
              onChangeTimeline={onTimeline}
              plugins={glow ? [["glow", { radius: 0.12, color: inkColor }], "taper"] : ["taper"]}
              style={{ fontSize, color: inkColor, lineHeight: 1.3, display: "inline-block", maxWidth: "100%" }}
            >
              {line}
            </TegakiRenderer>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
