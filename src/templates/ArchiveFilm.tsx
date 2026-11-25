import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Documentary: old film archive look over your own photo or clip. Black-and-white or
// sepia, film grain that changes every frame, brightness flicker, gate weave (the frame
// wobbles slightly), dust and vertical scratches, optional sprocket holes and a date card.
export const archiveFilmSchema = z.object({
  src: z.string(),
  tone: z.enum(["bw", "sepia", "faded-color"]),
  grain: z.number().min(0).max(1),
  damage: z.number().min(0).max(1),
  sprockets: z.boolean(),
  dateText: z.string(),
  caption: z.string(),
});

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const isVideo = (src: string) => /\.(mp4|webm|mov|mkv|m4v)$/i.test(src);
const hash = (n: number) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };

export const ArchiveFilm: React.FC<z.infer<typeof archiveFilmSchema>> = ({ src, tone, grain, damage, sprockets, dateText, caption }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const base = useBase();
  const id = `archive-${tone}`;

  // Gate weave + flicker, deterministic per frame.
  const weaveX = (hash(frame) - 0.5) * base * 0.004;
  const weaveY = (hash(frame + 500) - 0.5) * base * 0.006;
  const flicker = 1 + (hash(frame * 3) - 0.5) * 0.12;
  const push = interpolate(frame, [0, durationInFrames], [1.06, 1.14], { easing: Easing.inOut(Easing.sin) });

  const toneFilter =
    tone === "bw" ? "grayscale(1) contrast(1.3) brightness(0.88)" :
    tone === "sepia" ? "grayscale(1) sepia(0.85) contrast(1.3) brightness(0.85)" :
    "saturate(0.45) sepia(0.3) contrast(1.1) brightness(0.9)";
  const media: React.CSSProperties = {
    position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover",
    filter: `${toneFilter} brightness(${flicker}) blur(${base * 0.0006}px)`,
    transform: `translate(${weaveX}px, ${weaveY}px) scale(${push})`,
  };

  // Scratches: a few vertical lines that jump around and live for a few frames.
  const scratches = Array.from({ length: Math.round(3 * damage) }, (_, k) => {
    const life = Math.floor(frame / 4);
    const show = hash(life * 7 + k) < 0.6;
    return show ? { x: hash(life * 13 + k * 3) * 100, o: 0.25 + hash(life + k) * 0.35 } : null;
  }).filter(Boolean) as { x: number; o: number }[];
  // Dust specks: new set every frame.
  const dust = Array.from({ length: Math.round(14 * damage) }, (_, k) => ({
    x: hash(frame * 31 + k) * 100, y: hash(frame * 17 + k * 5) * 100, r: base * (0.002 + hash(frame + k * 9) * 0.004), dark: hash(frame * 3 + k) > 0.5,
  }));

  const sprocketW = sprockets ? base * 0.06 : 0;
  const textIn = interpolate(frame, [10, 24], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#0A0907", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id={id} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={frame % 200} result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
        </filter>
      </svg>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: sprocketW, right: sprocketW, overflow: "hidden" }}>
        {src ? (isVideo(src) ? <OffthreadVideo src={resolve(src)} muted style={media} /> : <Img src={resolve(src)} style={media} />) : (
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", color: "#8A8070", fontFamily: theme.fonts.body, fontSize: base * 0.035 }}>Put a photo or clip in public/ and set "src"</AbsoluteFill>
        )}
        {/* grain */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.35 * grain, mixBlendMode: "overlay" }}>
          <rect width="100%" height="100%" filter={`url(#${id})`} />
        </svg>
        {scratches.map((s, k) => <div key={k} style={{ position: "absolute", top: 0, bottom: 0, left: `${s.x}%`, width: Math.max(1, base * 0.0012), background: `rgba(240,235,220,${s.o})` }} />)}
        {dust.map((d, k) => <div key={k} style={{ position: "absolute", left: `${d.x}%`, top: `${d.y}%`, width: d.r, height: d.r, borderRadius: "50%", background: d.dark ? "rgba(0,0,0,0.6)" : "rgba(255,250,235,0.6)" }} />)}
        {/* vignette + burnt edges */}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 50%, rgba(20,12,4,0.75))" }} />
      </div>
      {sprockets ? (["left", "right"] as const).map((side) => (
        <div key={side} style={{
          position: "absolute", top: 0, bottom: 0, [side]: 0, width: sprocketW, background: "#0A0907",
          backgroundImage: `linear-gradient(#E8E0CC, #E8E0CC)`, backgroundRepeat: "repeat-y",
          backgroundSize: `${sprocketW * 0.45}px ${sprocketW * 0.32}px`, backgroundPosition: `center ${(frame * base * 0.03) % (sprocketW * 0.7)}px`,
          WebkitMaskImage: `repeating-linear-gradient(transparent 0 ${sprocketW * 0.19}px, #000 ${sprocketW * 0.19}px ${sprocketW * 0.51}px, transparent ${sprocketW * 0.51}px ${sprocketW * 0.7}px)`,
          maskImage: `repeating-linear-gradient(transparent 0 ${sprocketW * 0.19}px, #000 ${sprocketW * 0.19}px ${sprocketW * 0.51}px, transparent ${sprocketW * 0.51}px ${sprocketW * 0.7}px)`,
          opacity: 0.85,
        }} />
      )) : null}
      {dateText ? (
        <div style={{
          position: "absolute", left: sprocketW + base * 0.04, top: base * 0.05, opacity: textIn, padding: `${base * 0.006}px ${base * 0.018}px`,
          background: "rgba(10,9,7,0.75)", border: `1px solid rgba(232,224,204,0.5)`, color: "#E8E0CC",
          fontFamily: "'Courier New', Consolas, monospace", fontSize: base * 0.03, letterSpacing: base * 0.002,
        }}>{dateText}</div>
      ) : null}
      {caption ? (
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: base * 0.08, textAlign: "center", opacity: textIn,
          fontFamily: `Georgia, ${theme.fonts.bangla}`, fontStyle: "italic", fontSize: base * 0.042, color: "#F2EADA", textShadow: "0 2px 10px rgba(0,0,0,0.9)",
        }}>{caption}</div>
      ) : null}
    </AbsoluteFill>
  );
};
