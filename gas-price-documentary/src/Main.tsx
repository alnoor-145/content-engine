import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Backdrop, Camera, Caption } from "./components/Common";
import { FlashOverlay, FxCamera, Mascot, StickerLane } from "./components/WordFX";
import { clamp } from "./lib/helpers";
import { SHOW_CAPTIONS } from "./theme";
import { BarCompare, FlowDiagram, LineTrend, ListReveal, SplitVS } from "./scenes/ChartScenes";
import { ChapterCard, HookCard, KineticText, Outro, QuoteCard, SP, StatCounter } from "./scenes/TextScenes";
import { IconScene, MapZoom } from "./scenes/VisualScenes";
import scenesFile from "./scenes.json";

// "গ্যাসের দাম কেন বাড়ছেই?" — every beat comes from src/scenes.json (edit text/timing there).
const TYPES: Record<string, React.FC<SP>> = { HookCard, StatCounter, KineticText, ChapterCard, QuoteCard, Outro, LineTrend, BarCompare, SplitVS, FlowDiagram, ListReveal, MapZoom, IconScene };
const XF = 8; // crossfade frames between beats

const Fade: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const o = Math.min(interpolate(f, [0, XF], [0, 1], clamp), interpolate(f, [durationInFrames - XF, durationInFrames], [1, 0], clamp));
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

export const SCENES = scenesFile.scenes as { id: string; type: string; start: number; end: number; data: unknown }[];
export const TOTAL_FRAMES = Math.ceil(scenesFile.durationSeconds * 30);

export const Main: React.FC = () => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Backdrop />
    {/* scenes, with word-synced camera punch + shake (src/wordfx.json) */}
    <FxCamera>
      {SCENES.map((s, i) => {
        const Comp = TYPES[s.type];
        if (!Comp) return null;
        const from = Math.round(s.start * 30);
        const last = i === SCENES.length - 1;
        const dur = Math.round((s.end - s.start) * 30) + (last ? 0 : XF);
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={`${s.id} ${s.type}`}>
            {last ? <Camera><Comp data={s.data} start={s.start} end={s.end} /></Camera> : <Fade><Camera><Comp data={s.data} start={s.start} end={s.end} /></Camera></Fade>}
          </Sequence>
        );
      })}
    </FxCamera>
    <FlashOverlay />
    {/* word stickers (top lane) + the reacting cartoon viewer */}
    <StickerLane />
    <Mascot />
    {SHOW_CAPTIONS ? <Caption /> : null}
    <Audio src={staticFile("voice.mp3")} />
  </AbsoluteFill>
);
