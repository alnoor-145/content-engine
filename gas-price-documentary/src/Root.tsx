import React from "react";
import { Composition } from "remotion";
import { Main, TOTAL_FRAMES } from "./Main";
import { Thumb } from "./Thumbnail";

export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={TOTAL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ThumbYouTube" component={Thumb} defaultProps={{ layout: "wide" as const }} durationInFrames={1} fps={30} width={1280} height={720} />
    <Composition id="ThumbReel" component={Thumb} defaultProps={{ layout: "tall" as const }} durationInFrames={1} fps={30} width={1080} height={1920} />
  </>
);
