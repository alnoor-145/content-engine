import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Documentary: newspaper headline reveal. Clippings spin in and land on a desk one after
// another (the classic "spinning newspaper" beat), the camera keeps pushing in, and the
// last clipping is the hero headline. Masthead and headlines come from props: use your
// own words, never a real publication's name or logo.
export const newspaperRevealSchema = z.object({
  masthead: z.string(),
  date: z.string(),
  framesPerClipping: z.number().int().min(15),
  clippings: z.array(z.object({
    headline: z.string(),
    subhead: z.string(),
    src: z.string(), // optional photo in public/
  })).min(1),
});

const PAPER = "#EFE6D2";
const INK = "#1E1B18";
const SERIF = `Georgia, 'Times New Roman', ${theme.fonts.bangla}`;
const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const hash = (n: number) => { const x = Math.sin(n * 91.7 + 13.3) * 43758.5453; return x - Math.floor(x); };

// Grey bars standing in for body text (no fake readable articles).
const BodyColumns: React.FC<{ w: number; h: number; seed: number; cols: number }> = ({ w, h, seed, cols }) => {
  const gap = w * 0.04;
  const colW = (w - gap * (cols - 1)) / cols;
  const lineH = h / 18;
  return (
    <svg width={w} height={h}>
      {Array.from({ length: cols }, (_, c) => Array.from({ length: 16 }, (_, l) => {
        const lw = l % 6 === 5 ? colW * (0.35 + hash(seed + c * 31 + l) * 0.4) : colW * (0.85 + hash(seed + c * 17 + l) * 0.15);
        return <rect key={`${c}-${l}`} x={c * (colW + gap)} y={l * lineH + lineH * 0.3} width={lw} height={lineH * 0.42} rx={lineH * 0.1} fill={INK} opacity={0.22} />;
      }))}
    </svg>
  );
};

export const NewspaperReveal: React.FC<z.infer<typeof newspaperRevealSchema>> = ({ masthead, date, framesPerClipping, clippings }) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const base = useBase();
  const landscape = width > height;
  const pageW = landscape ? base * 1.25 : base * 0.86;
  const pageH = landscape ? base * 0.78 : base * 1.18;
  const cam = interpolate(frame, [0, durationInFrames], [1, 1.12], clamp);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #4A3B2C, #1A140E 75%)", overflow: "hidden" }}>
      {/* desk wood grain */}
      <AbsoluteFill style={{ opacity: 0.18, backgroundImage: "repeating-linear-gradient(8deg, rgba(0,0,0,0.5) 0 2px, transparent 2px 22px)" }} />
      <AbsoluteFill style={{ transform: `scale(${cam})` }}>
        {clippings.map((c, i) => {
          const start = i * framesPerClipping;
          if (frame < start) return null;
          const p = spring({ frame: frame - start, fps, config: { damping: 14, stiffness: 90, mass: 0.9 } });
          const isLast = i === clippings.length - 1;
          const restRot = isLast ? -1.5 : (hash(i + 3) - 0.5) * 16;
          const restX = isLast ? 0 : (hash(i + 7) - 0.5) * base * 0.28;
          const restY = isLast ? 0 : (hash(i + 11) - 0.5) * base * 0.22;
          const rot = interpolate(p, [0, 1], [restRot - 540, restRot]);
          const scale = interpolate(p, [0, 1], [0.05, isLast ? 1 : 0.82]);
          // Older clippings dim when a new one lands.
          const covered = clippings.slice(i + 1).some((_, k) => frame >= (i + 1 + k) * framesPerClipping + 6);
          const shadow = interpolate(p, [0.6, 1], [base * 0.08, base * 0.02], clamp);
          return (
            <div key={i} style={{
              position: "absolute", left: "50%", top: "50%", width: pageW, height: pageH,
              transform: `translate(-50%, -50%) translate(${restX}px, ${restY}px) rotate(${rot}deg) scale(${scale})`,
              background: PAPER, boxShadow: `0 ${shadow}px ${shadow * 2}px rgba(0,0,0,0.55)`,
              filter: covered ? "brightness(0.6) blur(2px)" : undefined, padding: base * 0.035, boxSizing: "border-box",
              display: "flex", flexDirection: "column", gap: base * 0.015, color: INK,
            }}>
              {/* paper grain */}
              <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(60,40,20,0.08) 1px, transparent 1px)", backgroundSize: `${base * 0.008}px ${base * 0.008}px`, pointerEvents: "none" }} />
              <div style={{ textAlign: "center", fontFamily: SERIF, fontWeight: 900, fontSize: base * 0.062, letterSpacing: base * 0.002, borderBottom: `${base * 0.004}px double ${INK}`, paddingBottom: base * 0.01 }}>{masthead}</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: SERIF, fontSize: base * 0.02, borderBottom: `${base * 0.0015}px solid ${INK}`, paddingBottom: base * 0.006 }}>
                <span>{date}</span><span>{`No. ${String(1000 + i * 37)}`}</span>
              </div>
              <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: base * (c.headline.length > 28 ? 0.065 : 0.085), lineHeight: 1.05, textAlign: "center" }}>{c.headline}</div>
              {c.subhead ? <div style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: base * 0.03, textAlign: "center", opacity: 0.85 }}>{c.subhead}</div> : null}
              <div style={{ display: "flex", gap: base * 0.02, flex: 1, minHeight: 0 }}>
                {c.src ? (
                  <Img src={resolve(c.src)} style={{ width: "45%", height: "100%", objectFit: "cover", filter: "grayscale(1) contrast(1.15) sepia(0.25)" }} />
                ) : null}
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <BodyColumns w={c.src ? pageW * 0.45 : pageW - base * 0.07} h={pageH * 0.5} seed={i * 101} cols={c.src ? 1 : landscape ? 3 : 2} />
                </div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.55))", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
