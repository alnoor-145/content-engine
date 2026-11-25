import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { theme } from "../brand/theme";
import { clamp, useBase } from "../lib/useBase";

// Style #95 — Frame-by-frame (cel) animation.
// 1) Your own drawings: export a PNG sequence from Krita / OpenToonz / Procreate into
//    public/, e.g. public/cel/walk_0001.png … walk_0024.png, then set
//    srcPattern "cel/walk_####.png", frameCount 24. Each drawing is held for `hold`
//    video frames (2 = "on twos", the classic 12 drawings per second).
// 2) No drawings yet: a built-in hand-drawn bouncing ball shows the look — squash and
//    stretch, line boil (the outline wobbles a little on every new drawing), paper
//    texture and optional onion skin.
export const flipbookSchema = z.object({
  title: z.string(),
  srcPattern: z.string(),
  frameCount: z.number().int().min(1),
  startNumber: z.number().int().min(0),
  hold: z.number().int().min(1).max(4),
  loop: z.boolean(),
  onionSkin: z.boolean(),
  paper: z.enum(["cream", "white", "blue"]),
  inkColor: z.string(),
  fillColor: z.string(),
});

const PAPER = { cream: "#F4EBD9", white: "#FAFAF7", blue: "#E6EEF7" } as const;
const resolve = (src: string) => (/^https?:\/\//.test(src) ? src : staticFile(src));
const frameSrc = (pattern: string, n: number) => pattern.replace(/#+/, (m) => String(n).padStart(m.length, "0"));

// Small deterministic hash → [-1, 1]
const jitter = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

// A wobbly closed outline around an ellipse — re-seeded per drawing = line boil.
const boilEllipse = (cx: number, cy: number, rx: number, ry: number, seed: number, amount: number) => {
  const n = 28;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const w = 1 + jitter(seed * 31 + i) * amount;
    return [cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w];
  });
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z";
};

// One cycle of the demo: 12 drawings of a ball bouncing (squash at the floor, stretch in the air).
const DEMO_DRAWINGS = 12;
const ballPose = (d: number) => {
  const p = (d % DEMO_DRAWINGS) / DEMO_DRAWINGS; // 0..1
  const h = 1 - Math.pow(2 * p - 1, 2); // parabola: 0 at floor, 1 at top
  const nearFloor = h < 0.12;
  const speed = Math.abs(2 * p - 1); // fastest near the floor
  const sx = nearFloor ? 1.35 : 1 - speed * 0.18;
  const sy = nearFloor ? 0.68 : 1 + speed * 0.25;
  return { h, sx, sy, x: interpolate(p, [0, 1], [-0.06, 0.06]) };
};

export const Flipbook: React.FC<z.infer<typeof flipbookSchema>> = ({ title, srcPattern, frameCount, startNumber, hold, loop, onionSkin, paper, inkColor, fillColor }) => {
  const frame = useCurrentFrame();
  const base = useBase();
  const drawing = Math.floor(frame / hold);
  const titleIn = interpolate(frame, [6, 20], [0, 1], clamp);

  // Paper grain: fixed dots + a soft vignette (drawn once, it does not boil).
  const paperLayer = (
    <AbsoluteFill style={{ background: PAPER[paper] }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)", backgroundSize: `${base * 0.012}px ${base * 0.012}px` }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(80,60,30,0.18))" }} />
    </AbsoluteFill>
  );

  let art: React.ReactNode;
  if (srcPattern) {
    const idx = loop ? drawing % frameCount : Math.min(drawing, frameCount - 1);
    const prev = loop ? (idx - 1 + frameCount) % frameCount : Math.max(0, idx - 1);
    const style: React.CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" };
    art = (
      <>
        {onionSkin && idx !== prev ? <Img src={resolve(frameSrc(srcPattern, startNumber + prev))} style={{ ...style, opacity: 0.18, filter: "sepia(1) hue-rotate(160deg)" }} /> : null}
        <Img src={resolve(frameSrc(srcPattern, startNumber + idx))} style={style} />
      </>
    );
  } else {
    const W = 1000;
    const H = 1000;
    const floorY = 780;
    const r = 95;
    const pose = (d: number) => {
      const b = ballPose(d);
      const cy = floorY - r * b.sy - b.h * 470;
      return { cx: W / 2 + b.x * W, cy, rx: r * b.sx, ry: r * b.sy, h: b.h };
    };
    const cur = pose(drawing);
    const ghost = pose(drawing - 1);
    const shadowW = interpolate(cur.h, [0, 1], [1.2, 0.55]);
    art = (
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: "50%", top: "50%", width: base * 0.95, height: base * 0.95, transform: "translate(-50%, -50%)" }}>
        {/* Floor line, also hand-drawn and boiling */}
        <path d={`M 120 ${floorY + 4 + jitter(drawing) * 3} Q 500 ${floorY - 4 + jitter(drawing + 9) * 4} 880 ${floorY + 3 + jitter(drawing + 3) * 3}`} stroke={inkColor} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        <ellipse cx={cur.cx} cy={floorY + 10} rx={r * shadowW} ry={14 * shadowW} fill={inkColor} opacity={0.15} />
        {onionSkin ? <path d={boilEllipse(ghost.cx, ghost.cy, ghost.rx, ghost.ry, drawing - 1, 0.03)} fill="none" stroke="#4A90D9" strokeWidth={5} opacity={0.35} /> : null}
        <path d={boilEllipse(cur.cx, cur.cy, cur.rx, cur.ry, drawing, 0.03)} fill={fillColor} stroke={inkColor} strokeWidth={8} strokeLinejoin="round" />
        {/* Hand-shaded highlight + a stripe so the spin reads */}
        <path d={boilEllipse(cur.cx - cur.rx * 0.35, cur.cy - cur.ry * 0.4, cur.rx * 0.22, cur.ry * 0.14, drawing + 50, 0.08)} fill="#fff" opacity={0.65} />
        <path d={`M ${cur.cx - cur.rx * 0.95} ${cur.cy + jitter(drawing + 7) * 4} Q ${cur.cx} ${cur.cy + cur.ry * 0.45} ${cur.cx + cur.rx * 0.95} ${cur.cy + jitter(drawing + 8) * 4}`} stroke={inkColor} strokeWidth={6} fill="none" strokeLinecap="round" />
        {/* Speed lines on fast drawings */}
        {cur.h > 0.15 && cur.h < 0.7 ? [0, 1, 2].map((i) => (
          <line key={i} x1={cur.cx - cur.rx - 30 - i * 10} y1={cur.cy - 40 + i * 40} x2={cur.cx - cur.rx - 90 - i * 10} y2={cur.cy - 40 + i * 40 + jitter(drawing * 3 + i) * 6} stroke={inkColor} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
        )) : null}
      </svg>
    );
  }

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {paperLayer}
      {art}
      {title ? (
        <div style={{
          position: "absolute", top: base * 0.07, left: 0, right: 0, textAlign: "center", opacity: titleIn,
          fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: base * 0.06, color: inkColor,
          transform: `rotate(${jitter(drawing) * 0.6}deg)`,
        }}>{title}</div>
      ) : null}
      <div style={{ position: "absolute", right: base * 0.04, bottom: base * 0.04, fontFamily: theme.fonts.mono, fontSize: base * 0.022, color: inkColor, opacity: 0.5 }}>
        {`drawing ${String((srcPattern ? drawing % frameCount : drawing % DEMO_DRAWINGS) + 1).padStart(2, "0")} · on ${hold === 1 ? "ones" : hold === 2 ? "twos" : hold === 3 ? "threes" : "fours"}`}
      </div>
    </AbsoluteFill>
  );
};
