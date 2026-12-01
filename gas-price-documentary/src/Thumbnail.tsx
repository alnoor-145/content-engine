import React from "react";
import { AbsoluteFill } from "remotion";
import { Cylinder } from "./components/Art";
import { UpArrow } from "./components/Icons";
import { BN, C } from "./theme";

// Thumbnails: wide = YouTube 1280×720, tall = Reels/Shorts cover 1080×1920. Text only from the voice.
const Pill: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <div style={{ display: "inline-block", padding: `${size * 0.18}px ${size * 0.5}px`, borderRadius: size * 0.4, background: C.bad, color: "#fff", fontFamily: BN, fontWeight: 700, fontSize: size, boxShadow: `0 0 ${size}px ${C.bad}88` }}>{children}</div>
);
const Tag: React.FC<{ size: number }> = ({ size }) => (
  <div style={{ display: "inline-block", padding: `${size * 0.12}px ${size * 0.35}px`, borderRadius: size * 0.2, background: C.paper, color: C.ink, fontFamily: BN, fontWeight: 700, fontSize: size, transform: "rotate(-6deg)", boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>৳২,০৬০</div>
);

export const Thumb: React.FC<{ layout: "wide" | "tall" }> = ({ layout }) => {
  const wide = layout === "wide";
  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1.5px, transparent 1.5px)", backgroundSize: "40px 40px" }} />
      <AbsoluteFill style={{ background: `radial-gradient(circle ${wide ? 480 : 700}px at ${wide ? "26% 62%" : "50% 74%"}, rgba(229,56,59,0.25), transparent 70%)` }} />
      <svg width={wide ? 1280 : 1080} height={wide ? 720 : 1920} style={{ position: "absolute", inset: 0 }}>
        {wide ? (
          <g><g transform="translate(300 690) scale(1.75)"><Cylinder /></g><g transform="translate(520 330) scale(1.1)"><UpArrow /></g></g>
        ) : (
          <g><g transform="translate(470 1720) scale(2.3)"><Cylinder /></g><g transform="translate(800 1180) scale(1.5)"><UpArrow /></g></g>
        )}
      </svg>
      {wide ? (
        <>
          <div style={{ position: "absolute", left: 360, top: 130 }}><Tag size={54} /></div>
          <div style={{ position: "absolute", right: 50, top: 60, width: 700, display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", gap: 6 }}>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 96, color: C.text, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>গ্যাসের দাম</div>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 132, color: C.accent, lineHeight: 1.05, textShadow: `0 0 40px ${C.accent}55` }}>+৪৭৫ টাকা</div>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 84, color: C.text, lineHeight: 1.1 }}>কেন বাড়ছেই?</div>
            <div style={{ marginTop: 16 }}><Pill size={44}>মাত্র ২ মাসে</Pill></div>
          </div>
        </>
      ) : (
        <>
          {/* text starts below y 285 so Facebook's 4:5 feed crop keeps it */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 10 }}>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 124, color: C.text, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.7)" }}>গ্যাসের দাম</div>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 176, color: C.accent, lineHeight: 1.05, textShadow: `0 0 50px ${C.accent}55` }}>+৪৭৫ টাকা</div>
            <div style={{ fontFamily: BN, fontWeight: 700, fontSize: 112, color: C.text, lineHeight: 1.1 }}>কেন বাড়ছেই?</div>
            <div style={{ marginTop: 26 }}><Pill size={58}>মাত্র ২ মাসে</Pill></div>
          </div>
          <div style={{ position: "absolute", left: 560, top: 1130 }}><Tag size={70} /></div>
        </>
      )}
    </AbsoluteFill>
  );
};
