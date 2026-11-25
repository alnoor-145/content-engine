import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Style #80 — Match cut. Every shot keeps one "match" shape (a circle) at the same
// place and size on screen, and the camera push-in carries on across each cut, so the
// eye reads one continuous motion: sun → orange → eye → planet → coin.
// Use drawn motifs, or your own photos: set `src` and the point in the photo
// (focusX / focusY, 0–1) that should line up with the match circle.
export const matchCutSchema = z.object({
  framesPerShot: z.number().int().min(12),
  flash: z.boolean(),
  shots: z.array(z.object({
    label: z.string(),
    motif: z.enum(["sun", "orange", "eye", "planet", "coin", "moon", "ball", "clock"]),
    src: z.string(),
    focusX: z.number().min(0).max(1),
    focusY: z.number().min(0).max(1),
  })).min(2),
});

type Motif = z.infer<typeof matchCutSchema>["shots"][number]["motif"];

const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));

// Each motif: background + a circle of radius 1 (scaled by the caller) drawn around (0,0).
const MOTIFS: Record<Motif, { bg: string; draw: (t: number) => React.ReactNode }> = {
  sun: { bg: "linear-gradient(#FF9A3C, #FF5E62 60%, #6A2C70)", draw: (t) => (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2 + t * 0.4;
        return <line key={i} x1={Math.cos(a) * 1.2} y1={Math.sin(a) * 1.2} x2={Math.cos(a) * 1.55} y2={Math.sin(a) * 1.55} stroke="#FFE08A" strokeWidth={0.08} strokeLinecap="round" />;
      })}
      <circle r={1} fill="#FFD84D" />
      <circle r={1} fill="none" stroke="#FFF3C4" strokeWidth={0.05} opacity={0.6} />
    </g>) },
  orange: { bg: "linear-gradient(#3B2A20, #1E1410)", draw: () => (
    <g>
      <ellipse cx={0.05} cy={1.05} rx={1.1} ry={0.18} fill="rgba(0,0,0,0.45)" />
      <circle r={1} fill="#FF8C1A" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 0.75 * ((i % 7) / 7)} cy={Math.sin(i * 2.4) * 0.75 * ((i % 5) / 5)} r={0.025} fill="#E07000" />)}
      <ellipse cx={-0.35} cy={-0.4} rx={0.28} ry={0.16} fill="#FFC27A" opacity={0.7} />
      <path d="M 0 -1 q 0.1 -0.25 0.35 -0.3" stroke="#3F6B2A" strokeWidth={0.07} fill="none" />
      <ellipse cx={0.42} cy={-1.28} rx={0.22} ry={0.09} fill="#4E8A34" transform="rotate(-25 0.42 -1.28)" />
    </g>) },
  eye: { bg: "radial-gradient(circle, #F4D6C6 30%, #C99A86)", draw: (t) => (
    <g>
      <path d="M -2.2 0 Q 0 -1.75 2.2 0 Q 0 1.75 -2.2 0 Z" fill="#fff" stroke="#5A3A2E" strokeWidth={0.06} />
      <circle r={1} fill="#3E7CB1" />
      {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 0.45} y1={Math.sin(a) * 0.45} x2={Math.cos(a) * 0.95} y2={Math.sin(a) * 0.95} stroke="#28597F" strokeWidth={0.04} />; })}
      <circle r={0.42 + 0.04 * Math.sin(t * 2)} fill="#0B0B12" />
      <circle cx={-0.3} cy={-0.32} r={0.14} fill="#fff" opacity={0.9} />
    </g>) },
  planet: { bg: "radial-gradient(circle, #1B1F4B, #05060F 70%)", draw: (t) => (
    <g>
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={((i * 37) % 60) / 10 - 3} cy={((i * 53) % 40) / 10 - 2} r={0.015 + (i % 3) * 0.01} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(t + i))} />)}
      <ellipse rx={1.75} ry={0.38} fill="none" stroke="#D9B98C" strokeWidth={0.12} transform="rotate(-18)" opacity={0.85} />
      <circle r={1} fill="#C98B4A" />
      <path d="M -0.98 -0.2 Q 0 -0.05 0.98 -0.2 L 0.95 0.1 Q 0 0.25 -0.95 0.1 Z" fill="#A86A33" />
      <path d="M -0.8 0.5 Q 0 0.6 0.8 0.5 L 0.7 0.68 Q 0 0.78 -0.7 0.68 Z" fill="#E3B27A" />
      <path d="M -1.75 0 A 1.75 0.38 0 0 0 1.75 0" fill="none" stroke="#D9B98C" strokeWidth={0.12} transform="rotate(-18)" />
    </g>) },
  coin: { bg: "linear-gradient(#123524, #0A1F15)", draw: () => (
    <g>
      <circle r={1} fill="#F2C14E" />
      <circle r={0.82} fill="none" stroke="#C9952B" strokeWidth={0.07} />
      <text y={0.32} textAnchor="middle" fontSize={0.95} fontWeight={900} fill="#B07F1E" fontFamily="sans-serif">৳</text>
      <ellipse cx={-0.4} cy={-0.45} rx={0.22} ry={0.1} fill="#FFF1C1" opacity={0.7} transform="rotate(-35 -0.4 -0.45)" />
    </g>) },
  moon: { bg: "linear-gradient(#0B1026, #1C2550)", draw: () => (
    <g>
      <circle r={1} fill="#E8E6DA" />
      {[[-0.35, -0.2, 0.2], [0.3, 0.35, 0.15], [0.25, -0.45, 0.1], [-0.2, 0.5, 0.12]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#C9C6B6" />)}
    </g>) },
  ball: { bg: "linear-gradient(#5DBB63, #2E7D32)", draw: (t) => (
    <g transform={`rotate(${t * 60})`}>
      <circle r={1} fill="#fff" />
      <polygon points="0,-0.35 0.33,-0.11 0.2,0.28 -0.2,0.28 -0.33,-0.11" fill="#111" />
      {[0, 72, 144, 216, 288].map((a) => <circle key={a} r={0.22} cx={Math.cos(((a - 90) * Math.PI) / 180) * 0.82} cy={Math.sin(((a - 90) * Math.PI) / 180) * 0.82} fill="#111" />)}
    </g>) },
  clock: { bg: "linear-gradient(#2B2D42, #14151F)", draw: (t) => (
    <g>
      <circle r={1} fill="#F5F7FF" stroke="#8A93B2" strokeWidth={0.08} />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 0.78} y1={Math.sin(a) * 0.78} x2={Math.cos(a) * 0.9} y2={Math.sin(a) * 0.9} stroke="#2B2D42" strokeWidth={0.05} />; })}
      <line x1={0} y1={0} x2={Math.cos(t * 2 - 1.57) * 0.7} y2={Math.sin(t * 2 - 1.57) * 0.7} stroke="#FF4D6D" strokeWidth={0.05} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.cos(t * 0.3 - 1.57) * 0.45} y2={Math.sin(t * 0.3 - 1.57) * 0.45} stroke="#2B2D42" strokeWidth={0.09} strokeLinecap="round" />
      <circle r={0.06} fill="#2B2D42" />
    </g>) },
};

export const MatchCut: React.FC<z.infer<typeof matchCutSchema>> = ({ framesPerShot, flash, shots }) => {
  const frame = useCurrentFrame();
  const base = useBase();
  const index = Math.min(shots.length - 1, Math.floor(frame / framesPerShot));
  const local = frame - index * framesPerShot;
  const shot = shots[index];
  const t = frame / 30;

  // One continuous zoom across the whole video (never resets at a cut) = motion continuity.
  const zoom = interpolate(frame, [0, framesPerShot * shots.length], [1, 1.35], { easing: Easing.inOut(Easing.sin), ...clamp });
  const r = base * 0.17 * zoom;
  const flashOpacity = flash && index > 0 ? interpolate(local, [0, 3], [0.55, 0], clamp) : 0;
  const labelIn = interpolate(local, [4, 12], [0, 1], clamp);

  let scene: React.ReactNode;
  if (shot.src) {
    // Photo: scale so the focus point sits on the match circle, keep the push-in going.
    const s = 1.2 * zoom;
    scene = (
      <Img src={resolve(shot.src)} style={{
        position: "absolute", left: "50%", top: "50%", width: "100%", height: "100%", objectFit: "cover",
        transform: `translate(-50%, -50%) scale(${s}) translate(${(0.5 - shot.focusX) * 100}%, ${(0.5 - shot.focusY) * 100}%)`,
      }} />
    );
  } else {
    const m = MOTIFS[shot.motif];
    scene = (
      <AbsoluteFill style={{ background: m.bg }}>
        <svg viewBox="-1 -1 2 2" style={{ position: "absolute", left: "50%", top: "50%", width: r * 2, height: r * 2, transform: "translate(-50%, -50%)", overflow: "visible" }}>
          {m.draw(t)}
        </svg>
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {scene}
      {/* Thin guide ring that stays still across cuts, so the match is easy to see. */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <circle cx="50%" cy="50%" r={r * 1.08} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={base * 0.003} strokeDasharray={`${base * 0.012} ${base * 0.012}`} />
      </svg>
      <AbsoluteFill style={{ background: "#fff", opacity: flashOpacity }} />
      <div style={{
        position: "absolute", left: 0, right: 0, bottom: base * 0.1, textAlign: "center", opacity: labelIn,
        transform: `translateY(${(1 - labelIn) * base * 0.02}px)`, fontFamily: theme.fonts.heading, fontWeight: 800,
        fontSize: base * 0.065, color: "#fff", textShadow: "0 4px 18px rgba(0,0,0,0.6)",
      }}>{shot.label}</div>
    </AbsoluteFill>
  );
};
