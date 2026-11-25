import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { AUDIO_SECONDS, Background, Caption, FPS } from "./core";
import { S1, S10a, S10b, S10c, S11, S12, S2, S4, S5, S6, S7a, S7b, S8, S9a, S9b } from "./scenes";

// "ভূমিকম্পে কী করবেন" — 9:16 illustrated explainer on the user's ElevenLabs voiceover.
// Scene board: SCENES.md. Timing: timing.json (SRT-only).
export const EARTHQUAKE_FRAMES = Math.ceil((AUDIO_SECONDS + 1.0) * FPS);

export const Earthquake: React.FC = () => (
  <AbsoluteFill style={{ background: "#0A090C", overflow: "hidden" }}>
    <Background />
    <S1 />
    <S2 />
    <S4 />
    <S5 />
    <S6 />
    <S7a />
    <S7b />
    <S8 />
    <S9a />
    <S9b />
    <S10a />
    <S10b />
    <S10c />
    <S11 />
    <S12 />
    <Caption />
    <Audio src={staticFile("videos/earthquake/voice.mp3")} />
  </AbsoluteFill>
);
