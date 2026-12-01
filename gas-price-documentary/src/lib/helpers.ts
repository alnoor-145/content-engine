import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const SMOOTH = Easing.bezier(0.22, 1, 0.36, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

export const toBn = (n: number | string) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);
/** 1585 → "১,৫৮৫" */
export const fmtBn = (n: number, decimals = 0) => toBn(n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));

export const countAt = (t: number, start: number, dur: number, from: number, to: number) => {
  const p = Math.min(1, Math.max(0, (t - start) / dur));
  return from + (to - from) * (1 - Math.pow(1 - p, 3));
};

/** Absolute video time in seconds inside a scene's <Sequence> (scene start + local time). */
export const useNow = (start: number) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return start + f / fps;
};

/** 0→1 progress of an entrance at absolute second `at` (spring, damping 200, ~15 frames). */
export const useEnter = (now: number) => {
  const { fps } = useVideoConfig();
  return (at: number) => (now < at ? 0 : spring({ frame: (now - at) * fps, fps, config: { damping: 200 }, durationInFrames: 15 }));
};

export const ramp = (now: number, at: number, dur: number, ease = SMOOTH) => interpolate(now, [at, at + dur], [0, 1], { easing: ease, ...clamp });
