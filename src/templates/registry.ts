import type { ComponentType } from "react";
import type { ZodObject } from "zod";

type AnyZodObject = ZodObject<any>;
import { theme, type Brand } from "../brand/theme";
import { BarChart, barChartSchema } from "./BarChart";
import { Comparison, comparisonSchema } from "./Comparison";
import { GlitchText, glitchTextSchema } from "./GlitchText";
import { Isometric, isometricSchema } from "./Isometric";
import { KineticText, kineticTextSchema } from "./KineticText";
import { LineDraw, lineDrawSchema } from "./LineDraw";
import { LiquidBlob, liquidBlobSchema } from "./LiquidBlob";
import { ListReveal, listRevealSchema } from "./ListReveal";
import { Particles, particlesSchema } from "./Particles";
import { QuoteCard, quoteCardSchema } from "./QuoteCard";
import { StatCounter, statCounterSchema } from "./StatCounter";
import { ThreeDHero, threeDHeroSchema } from "./ThreeDHero";
import { Timeline, timelineSchema } from "./Timeline";
import { TitleCard, titleCardSchema } from "./TitleCard";
import { TRANSITION_FRAMES, TransitionsReel, transitionsReelSchema } from "./TransitionsReel";
import { Typewriter, typewriterSchema } from "./Typewriter";
import { WordCaptions, wordCaptionsSchema } from "./WordCaptions";
import { AudioWave, audioWaveSchema } from "./AudioWave";
import { BarChartRace, barChartRaceSchema } from "./BarChartRace";
import { ChapterBar, chapterBarSchema } from "./ChapterBar";
import { ChatStory, chatStorySchema } from "./ChatStory";
import { CodeBlock, codeBlockSchema } from "./CodeBlock";
import { DonutChart, donutChartSchema } from "./DonutChart";
import { EndScreen, endScreenSchema } from "./EndScreen";
import { Flowchart, flowchartSchema } from "./Flowchart";
import { Globe, globeSchema } from "./Globe";
import { HighlightText, highlightTextSchema } from "./HighlightText";
import { LineChart, lineChartSchema } from "./LineChart";
import { MaskReveal, maskRevealSchema } from "./MaskReveal";
import { NewsTicker, newsTickerSchema } from "./NewsTicker";
import { NotificationPop, notificationPopSchema } from "./NotificationPop";
import { Pictogram, pictogramSchema } from "./Pictogram";
import { ScrambleText, scrambleTextSchema } from "./ScrambleText";
import { SplitFlap, splitFlapSchema } from "./SplitFlap";
import { SubscribeCTA, subscribeCtaSchema } from "./SubscribeCTA";
import { ClayScene, claySceneSchema } from "./ClayScene";
import { DeviceMockup, deviceMockupSchema } from "./DeviceMockup";
import { Equation, equationSchema } from "./Equation";
import { ExplodedView, explodedViewSchema } from "./ExplodedView";
import { ExtrudedText, extrudedTextSchema } from "./ExtrudedText";
import { LottieScene, lottieSceneSchema } from "./LottieScene";
import { MapHeatmap, mapHeatmapSchema } from "./MapHeatmap";
import { MapRoute, mapRouteSchema } from "./MapRoute";
import { MorphShapes, morphShapesSchema } from "./MorphShapes";
import { PaperCutout, paperCutoutSchema } from "./PaperCutout";
import { Patterns, patternsSchema } from "./Patterns";
import { PhotoFX, photoFXSchema } from "./PhotoFX";
import { PixelArt, pixelArtSchema } from "./PixelArt";
import { RoughSketch, roughSketchSchema } from "./RoughSketch";
import { SoftUI, softUISchema } from "./SoftUI";
import { TextOnPath, textOnPathSchema } from "./TextOnPath";
import { TRANSITION2_FRAMES, TransitionsReel2, transitionsReel2Schema } from "./TransitionsReel2";
import { VoxelWorld, voxelWorldSchema } from "./VoxelWorld";
import { Bars3D, bars3DSchema } from "./Bars3D";
import { CardCarousel, cardCarouselSchema } from "./CardCarousel";
import { Celebration, celebrationSchema } from "./Celebration";
import { CityNight, cityNightSchema } from "./CityNight";
import { Countdown, countdownSchema } from "./Countdown";
import { DNAHelix, dnaHelixSchema } from "./DNAHelix";
import { EidGreeting, eidGreetingSchema } from "./EidGreeting";
import { Mascot, mascotSchema } from "./Mascot";
import { SolarSystem, solarSystemSchema } from "./SolarSystem";
import { Text3D, text3DSchema } from "./Text3D";
import { Tunnel3D, tunnel3DSchema } from "./Tunnel3D";
import { CountryCompare, countryCompareSchema } from "./CountryCompare";
import { CountryProfile, countryProfileSchema } from "./CountryProfile";
import { EarthZoom, earthZoomSchema } from "./EarthZoom";
import { MapSearch, mapSearchSchema } from "./MapSearch";
import { ZoomChain, zoomChainSchema } from "./ZoomChain";
import { StoryScene, storySceneSchema } from "./StoryScene";
import { DEMO_STORY } from "../story/demo";
import { CharacterGallery, characterGallerySchema } from "./CharacterGallery";
import { CAST_LIBRARY } from "../story/cast";
import { CountryHighlight, countryHighlightSchema } from "./CountryHighlight";
import { MapArcs, mapArcsSchema } from "./MapArcs";
import { MapTour, mapTourSchema } from "./MapTour";
import { StormTrack, stormTrackSchema } from "./StormTrack";
import { MatchCut, matchCutSchema } from "./MatchCut";
import { Flipbook, flipbookSchema } from "./Flipbook";
import { Rotoscope, rotoscopeSchema } from "./Rotoscope";
import { RiveScene, riveSceneSchema } from "./RiveScene";
import { NewspaperReveal, newspaperRevealSchema } from "./NewspaperReveal";
import { EvidenceBoard, evidenceBoardSchema } from "./EvidenceBoard";
import { RedactedDoc, redactedDocSchema } from "./RedactedDoc";
import { ArchiveFilm, archiveFilmSchema } from "./ArchiveFilm";
import { Handwriting, handwritingSchema, lineSeconds } from "./Handwriting";
import { RollingNumber, rollingNumberSchema } from "./RollingNumber";
import { ShapeBurst, shapeBurstSchema } from "./ShapeBurst";
import { GRADIENT_PRESETS, GradientLoop, gradientLoopSchema } from "./GradientLoop";
import { LogoRipple, logoRippleSchema } from "./LogoRipple";
import { StackTestimonial, stackTestimonialSchema } from "./StackTestimonial";
import { OrbitCards, orbitCardsSchema } from "./OrbitCards";
import { ProductTrack, productTrackSchema } from "./ProductTrack";
import { Kaleidoscope, kaleidoscopeSchema } from "./Kaleidoscope";
import { BeforeAfter, beforeAfterSchema } from "./BeforeAfter";
import { FilmBurn, filmBurnSchema } from "./FilmBurn";

export type TemplateDef = {
  id: string;
  /** Style numbers from research/STYLE_CATALOG.md this template covers. */
  styles: number[];
  component: ComponentType<any>;
  schema: AnyZodObject;
  /** Default props, or a function of the platform brand (YouTube vs Facebook channel name, button text…). */
  defaultProps: Record<string, unknown> | ((brand: Brand) => Record<string, unknown>);
  /** Duration in frames at 30fps, computed from props so data-driven videos size themselves. */
  duration: (props: any) => number;
};

const def = <S extends AnyZodObject>(t: Omit<TemplateDef, "schema" | "defaultProps" | "duration"> & {
  schema: S;
  defaultProps: import("zod").infer<S> | ((brand: Brand) => import("zod").infer<S>);
  duration: (p: import("zod").infer<S>) => number;
}): TemplateDef => t as TemplateDef;

export const resolveDefaults = (t: TemplateDef, brand: Brand) => (typeof t.defaultProps === "function" ? t.defaultProps(brand) : t.defaultProps);

const demoWords = "Stop scrolling this tip will change how you make videos forever".split(" ").map((text, i) => ({ text, startMs: i * 380, endMs: (i + 1) * 380 }));

export const TEMPLATES: TemplateDef[] = [
  def({ id: "TitleCard", styles: [5, 81], component: TitleCard, schema: titleCardSchema, duration: () => 120,
    defaultProps: (b) => ({ title: "My Content Journey", subtitle: "Episode 1 — Getting started", handle: b.handle }) }),
  def({ id: "KineticText", styles: [1], component: KineticText, schema: kineticTextSchema, duration: (p) => p.lines.length * p.framesPerLine,
    defaultProps: { lines: ["Every big channel", "started with one video", "This is mine"], framesPerLine: 45 } }),
  def({ id: "Typewriter", styles: [2, 24], component: Typewriter, schema: typewriterSchema, duration: (p) => Math.ceil(p.text.length / p.charsPerFrame) + 45,
    defaultProps: { prompt: ">", text: "Did you know? The first YouTube video was 18 seconds long.", charsPerFrame: 0.8 } }),
  def({ id: "GlitchText", styles: [3, 54, 77], component: GlitchText, schema: glitchTextSchema, duration: () => 90,
    defaultProps: { text: "System Update", intensity: 0.7 } }),
  def({ id: "WordCaptions", styles: [4, 91], component: WordCaptions, schema: wordCaptionsSchema, duration: (p) => Math.ceil(((p.words.at(-1)?.endMs ?? 1000) / 1000) * 30) + 15,
    defaultProps: { words: demoWords, wordsPerPage: 3 } }),
  def({ id: "QuoteCard", styles: [6, 55, 84], component: QuoteCard, schema: quoteCardSchema, duration: (p) => 60 + p.quote.split(" ").length * 3 + 30,
    defaultProps: { quote: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" } }),
  def({ id: "StatCounter", styles: [15, 33, 40, 89], component: StatCounter, schema: statCounterSchema, duration: () => 100,
    defaultProps: { from: 0, to: 1000000, prefix: "", suffix: "+", label: "views is the goal", decimals: 0 } }),
  def({ id: "BarChart", styles: [31, 36], component: BarChart, schema: barChartSchema, duration: (p) => 40 + p.bars.length * 6 + 50,
    defaultProps: { title: "Watch time by platform", unit: "h", bars: [{ label: "YouTube", value: 1240 }, { label: "Facebook", value: 860 }, { label: "Shorts", value: 640 }, { label: "Reels", value: 410 }] } }),
  def({ id: "ListReveal", styles: [17, 21, 22, 26, 39], component: ListReveal, schema: listRevealSchema, duration: (p) => 15 + p.items.length * p.framesPerItem + 40,
    defaultProps: { title: "Top 5 tools for creators", countdown: true, framesPerItem: 20, items: [
      { icon: "🎬", text: "Remotion" }, { icon: "🎨", text: "Figma" }, { icon: "🧊", text: "Blender" }, { icon: "🎙️", text: "Audacity" }, { icon: "✂️", text: "DaVinci Resolve" }] } }),
  def({ id: "Comparison", styles: [20, 90], component: Comparison, schema: comparisonSchema, duration: () => 120,
    defaultProps: { left: { title: "Shorts", points: ["Fast reach", "Under 60s", "Vertical"] }, right: { title: "Long-form", points: ["Deep watch time", "Higher RPM", "Horizontal"] } } }),
  def({ id: "Timeline", styles: [19], component: Timeline, schema: timelineSchema, duration: (p) => 10 + p.events.length * p.framesPerEvent + 40,
    defaultProps: { title: "My journey", framesPerEvent: 25, events: [
      { date: "Nov 2026", text: "Built my content engine" }, { date: "Dec 2026", text: "First 10 videos" }, { date: "2027", text: "1,000 subscribers" }] } }),
  def({ id: "LineDraw", styles: [11, 16, 29, 30, 49], component: LineDraw, schema: lineDrawSchema, duration: () => 150,
    defaultProps: { caption: "Idea → Script → Animate → Publish", paper: "whiteboard", paths: [
      "M 200 500 m -90 0 a 90 90 0 1 0 180 0 a 90 90 0 1 0 -180 0",
      "M 300 500 L 420 500 M 400 480 L 420 500 L 400 520",
      "M 460 410 L 640 410 L 640 590 L 460 590 Z",
      "M 680 500 L 780 500 M 760 480 L 780 500 L 760 520",
      "M 820 420 L 900 500 L 820 580 Z"] } }),
  def({ id: "Particles", styles: [45], component: Particles, schema: particlesSchema, duration: () => 150,
    defaultProps: { title: "Into the future", count: 250, mode: "starfield" } }),
  def({ id: "LiquidBlob", styles: [44], component: LiquidBlob, schema: liquidBlobSchema, duration: () => 150,
    defaultProps: { title: "Flow state", subtitle: "Create every day" } }),
  def({ id: "Isometric", styles: [43, 46], component: Isometric, schema: isometricSchema, duration: () => 150,
    defaultProps: { title: "Build it block by block", heights: [1, 2, 3, 2, 2, 3, 4, 3, 1, 4, 5, 2, 0, 2, 3, 1] } }),
  def({ id: "ThreeDHero", styles: [59, 60, 67], component: ThreeDHero, schema: threeDHeroSchema, duration: () => 150,
    defaultProps: { title: "Next level", shape: "torusKnot", flatShading: false } }),
  def({ id: "TransitionsReel", styles: [69, 70, 71, 72, 73], component: TransitionsReel, schema: transitionsReelSchema,
    duration: (p) => p.scenes.length * p.framesPerScene - (p.scenes.length - 1) * TRANSITION_FRAMES,
    defaultProps: { scenes: ["Fade", "Slide", "Wipe", "Flip", "Clock wipe", "Done"], framesPerScene: 45 } }),

  // ── Social, branding & UI ─────────────────────────────────────────────
  def({ id: "SubscribeCTA", styles: [82], component: SubscribeCTA, schema: subscribeCtaSchema, duration: () => 130,
    defaultProps: (b) => ({ channelName: b.name, tagline: b.platform === "youtube" ? b.handle : "New motion graphics every week", subscribeText: b.follow, subscribedText: b.following, likeText: "Like", buttonColor: b.color }) }),
  def({ id: "EndScreen", styles: [83], component: EndScreen, schema: endScreenSchema, duration: () => 600,
    defaultProps: (b) => ({ heading: "Watch next", channelName: b.name, videoLabels: ["Latest video", "Best for you"], ctaText: b.cta, accentColor: b.color }) }),
  def({ id: "ChatStory", styles: [85, 86], component: ChatStory, schema: chatStorySchema, duration: (p) => 10 + p.messages.length * p.framesPerMessage + 45,
    defaultProps: { contactName: "Rafi", status: "online", framesPerMessage: 28, messages: [
      { from: "them", text: "Bro, how do you make those animations? 😮" },
      { from: "me", text: "I built my own engine. It's all code!" },
      { from: "them", text: "No way. Is it hard?" },
      { from: "me", text: "One JSON file → video for YouTube AND Facebook" },
      { from: "them", text: "Teach me 🙏" },
      { from: "me", text: "Follow the channel 😎" }] } }),
  def({ id: "NotificationPop", styles: [87], component: NotificationPop, schema: notificationPopSchema, duration: (p) => 8 + p.notifications.length * p.framesPerNotification + 50,
    defaultProps: { framesPerNotification: 22, notifications: [
      { app: "YouTube", icon: "▶️", title: "Your video hit 10K views", body: "Keep the momentum going!" },
      { app: "Facebook", icon: "👍", title: "1,240 people reacted", body: "Your reel is trending" },
      { app: "Studio", icon: "💰", title: "Monetization approved", body: "Congratulations 🎉" }] } }),
  def({ id: "NewsTicker", styles: [41], component: NewsTicker, schema: newsTickerSchema, duration: () => 240,
    defaultProps: { label: "BREAKING", headline: "Local creator builds own animation engine", subheadline: "35 motion graphics styles, fully open source", tickerSpeed: 6, tickerItems: ["New video every Friday", "Shorts daily", "Subscribe for more", "Open source on GitHub"] } }),
  def({ id: "ChapterBar", styles: [88], component: ChapterBar, schema: chapterBarSchema, duration: (p) => Math.round(p.chapters.reduce((a, c) => a + c.seconds, 0) * 30),
    defaultProps: { chapters: [{ title: "Intro", seconds: 2 }, { title: "The idea", seconds: 3 }, { title: "How it works", seconds: 3 }, { title: "Results", seconds: 2 }] } }),

  // ── More typography ───────────────────────────────────────────────────
  def({ id: "ScrambleText", styles: [9], component: ScrambleText, schema: scrambleTextSchema, duration: (p) => p.lines.length * p.framesPerLine,
    defaultProps: { lines: ["ACCESS GRANTED", "THE SECRET IS OUT", "আসল রহস্য"], framesPerLine: 60 } }),
  def({ id: "MaskReveal", styles: [10], component: MaskReveal, schema: maskRevealSchema, duration: (p) => 10 + p.lines.length * 10 + 80,
    defaultProps: { kicker: "EPISODE 01", lines: ["The story", "nobody tells you"] } }),
  def({ id: "HighlightText", styles: [13], component: HighlightText, schema: highlightTextSchema, duration: (p) => 10 + p.text.split(" ").length * 3 + 5 + p.highlights.length * 12 + 45,
    defaultProps: { text: "Consistency beats talent when talent does not show up every day.", highlights: ["Consistency", "every", "day."] } }),
  def({ id: "SplitFlap", styles: [8], component: SplitFlap, schema: splitFlapSchema, duration: (p) => 8 + p.lines.length * 6 + Math.max(...p.lines.map((l) => l.length)) * 2.2 + 14 + 50,
    defaultProps: { label: "NOW BOARDING", lines: ["NEXT STOP", "1M VIEWS"] } }),
  def({ id: "CodeBlock", styles: [24], component: CodeBlock, schema: codeBlockSchema, duration: (p) => 10 + Math.ceil(p.code.length / p.charsPerFrame) + 45,
    defaultProps: { filename: "engine.ts", charsPerFrame: 2.5, code: "// render one video for every platform\nconst formats = [\"youtube\", \"short\", \"fbFeed\"];\n\nfor (const f of formats) {\n  await render(\"KineticText\", f);\n}\nconsole.log(\"Done in\", 42, \"seconds\");" } }),

  // ── More data & infographics ──────────────────────────────────────────
  def({ id: "LineChart", styles: [34], component: LineChart, schema: lineChartSchema, duration: () => 130,
    defaultProps: { title: "Subscribers per month", unit: "", points: [{ label: "Jan", value: 120 }, { label: "Feb", value: 340 }, { label: "Mar", value: 310 }, { label: "Apr", value: 780 }, { label: "May", value: 1250 }, { label: "Jun", value: 2400 }] } }),
  def({ id: "DonutChart", styles: [35], component: DonutChart, schema: donutChartSchema, duration: () => 120,
    defaultProps: { title: "Where my views come from", centerLabel: "of views", segments: [{ label: "YouTube Shorts", value: 45 }, { label: "Facebook Reels", value: 30 }, { label: "Long videos", value: 25 }] } }),
  def({ id: "BarChartRace", styles: [32], component: BarChartRace, schema: barChartRaceSchema, duration: (p) => 15 + (p.steps.length - 1) * p.framesPerStep + 60,
    defaultProps: { title: "Most used social apps (millions)", unit: "M", framesPerStep: 45, topN: 5, steps: [
      { label: "2018", values: { Facebook: 2200, YouTube: 1900, WhatsApp: 1500, Instagram: 1000, TikTok: 270 } },
      { label: "2020", values: { Facebook: 2600, YouTube: 2000, WhatsApp: 2000, Instagram: 1200, TikTok: 690 } },
      { label: "2022", values: { Facebook: 2900, YouTube: 2500, WhatsApp: 2000, Instagram: 2000, TikTok: 1000 } },
      { label: "2024", values: { Facebook: 3000, YouTube: 2500, WhatsApp: 2000, Instagram: 2000, TikTok: 1580 } }] } }),
  def({ id: "Pictogram", styles: [37], component: Pictogram, schema: pictogramSchema, duration: () => 120,
    defaultProps: { title: "viewers never subscribe", total: 100, highlighted: 90, caption: "Be the reason the other 10 do." } }),

  // ── Explainers, 3D & audio ────────────────────────────────────────────
  def({ id: "Flowchart", styles: [18], component: Flowchart, schema: flowchartSchema, duration: (p) => 10 + p.steps.length * p.framesPerStep + 40,
    defaultProps: { title: "My content workflow", framesPerStep: 20, steps: [{ icon: "💡", label: "Idea" }, { icon: "📝", label: "Script" }, { icon: "🎬", label: "Animate" }, { icon: "🚀", label: "Publish" }] } }),
  def({ id: "Globe", styles: [65], component: Globe, schema: globeSchema, duration: () => 180,
    defaultProps: { title: "Worldwide audience", subtitle: "Dhaka → London → New York → Dubai", connect: true, markers: [{ lat: 23.8, lon: 90.4 }, { lat: 51.5, lon: -0.1 }, { lat: 40.7, lon: -74 }, { lat: 25.2, lon: 55.3 }] } }),
  def({ id: "AudioWave", styles: [53, 92], component: AudioWave, schema: audioWaveSchema, duration: (p) => Math.round(p.durationSeconds * 30),
    defaultProps: { title: "The Creator Podcast", subtitle: "Episode 1 · Starting from zero", audioSrc: "", durationSeconds: 6 } }),

  // ── Batch 3: text, maps, math, illustration looks ─────────────────────
  def({ id: "ExtrudedText", styles: [12], component: ExtrudedText, schema: extrudedTextSchema, duration: () => 150,
    defaultProps: { lines: ["Level", "Up"], depth: 22, faceColor: "#FFD84D", sideColor: "#C2410C" } }),
  def({ id: "TextOnPath", styles: [14], component: TextOnPath, schema: textOnPathSchema, duration: () => 180,
    defaultProps: { text: "SUBSCRIBE FOR MORE MOTION GRAPHICS", centerText: "NEW EVERY WEEK", shape: "circle", speed: 1.2 } }),
  def({ id: "MapRoute", styles: [25], component: MapRoute, schema: mapRouteSchema, duration: (p) => 20 + (p.stops.length - 1) * p.framesPerLeg + 50,
    defaultProps: { title: "From Dhaka to the world", view: "route", framesPerLeg: 40, stops: [
      { name: "Dhaka", lat: 23.81, lon: 90.41 }, { name: "Dubai", lat: 25.2, lon: 55.27 }, { name: "Istanbul", lat: 41.01, lon: 28.98 }, { name: "London", lat: 51.51, lon: -0.13 }] } }),
  def({ id: "MapHeatmap", styles: [38], component: MapHeatmap, schema: mapHeatmapSchema, duration: (p) => 15 + Object.keys(p.values).length * 4 + 15 + 75,
    defaultProps: { title: "Viewers by country (demo data)", unit: "K", zoomToData: false, values: {
      Bangladesh: 120, India: 64, "United States of America": 38, "United Kingdom": 22, "Saudi Arabia": 30, "United Arab Emirates": 18, Malaysia: 14, Canada: 9, Australia: 7, Italy: 6, Qatar: 8, Pakistan: 11 } } }),
  def({ id: "Equation", styles: [23], component: Equation, schema: equationSchema, duration: (p) => 10 + p.steps.length * p.framesPerStep + 60,
    defaultProps: { title: "Pythagoras in 4 steps", framesPerStep: 40, caption: "The longest side is 5", steps: ["a^2 + b^2 = c^2", "3^2 + 4^2 = c^2", "9 + 16 = c^2", "c = \\sqrt{25} = 5"] } }),
  def({ id: "RoughSketch", styles: [100], component: RoughSketch, schema: roughSketchSchema, duration: (p) => 15 + (p.boxes.length * 2 - 1) * p.framesPerShape + 45,
    defaultProps: { title: "How a video goes viral", framesPerShape: 18, boxes: ["Hook", "Watch time", "Shares", "Algorithm"] } }),
  def({ id: "PaperCutout", styles: [28], component: PaperCutout, schema: paperCutoutSchema, duration: () => 150,
    defaultProps: { title: "Once upon a time…", subtitle: "A story in paper", palette: "sunset" } }),
  def({ id: "PixelArt", styles: [98], component: PixelArt, schema: pixelArtSchema, duration: () => 150,
    defaultProps: { title: "LEVEL 1", subtitle: "PRESS START", coins: 6 } }),

  // ── Batch 3: shapes, patterns, UI, photo ──────────────────────────────
  def({ id: "MorphShapes", styles: [48], component: MorphShapes, schema: morphShapesSchema, duration: (p) => p.labels.length * p.framesPerShape,
    defaultProps: { labels: ["Idea", "Spark", "Love it", "Grow", "Build", "Launch"], framesPerShape: 36 } }),
  def({ id: "Patterns", styles: [50, 51, 52], component: Patterns, schema: patternsSchema, duration: () => 180,
    defaultProps: { mode: "bauhaus", title: "Design matters", subtitle: "Form follows function" } }),
  def({ id: "SoftUI", styles: [56], component: SoftUI, schema: softUISchema, duration: () => 130,
    defaultProps: { title: "Focus mode", value: 78, label: "goal reached", toggleLabel: "Notifications off" } }),
  def({ id: "PhotoFX", styles: [57, 58, 61, 74], component: PhotoFX, schema: photoFXSchema, duration: () => 150,
    defaultProps: { src: "demo-photo.jpg", mode: "parallax", title: "Chapter 1", subtitle: "Where it all began" } }),

  // ── Batch 3: 3D ───────────────────────────────────────────────────────
  def({ id: "VoxelWorld", styles: [62, 66], component: VoxelWorld, schema: voxelWorldSchema, duration: () => 240,
    defaultProps: { title: "Build your world", subtitle: "Block by block", seed: "creator" } }),
  def({ id: "DeviceMockup", styles: [63, 86], component: DeviceMockup, schema: deviceMockupSchema, duration: (p) => 40 + p.feed.length * 25 + 50,
    defaultProps: (b) => ({ appTitle: b.name, caption: "Watch on any screen", feed: ["Episode 1: Start", "Top 5 tools", "Behind the scenes", "Q&A live", "What's next"] }) }),
  def({ id: "ExplodedView", styles: [68], component: ExplodedView, schema: explodedViewSchema, duration: () => 150,
    defaultProps: { title: "Inside a smartphone", layers: ["Glass", "Display", "Battery", "Logic board", "Back cover"] } }),
  def({ id: "ClayScene", styles: [64, 99], component: ClayScene, schema: claySceneSchema, duration: () => 180,
    defaultProps: { title: "Made by hand", subtitle: "Stop-motion vibes", stepFrames: 2 } }),

  // ── Batch 3: transitions & Lottie ─────────────────────────────────────
  def({ id: "TransitionsReel2", styles: [75, 76, 78, 79], component: TransitionsReel2, schema: transitionsReel2Schema,
    duration: (p) => p.scenes.length * p.framesPerScene - (p.scenes.length - 1) * TRANSITION2_FRAMES,
    defaultProps: { scenes: ["Circle iris", "Star mask", "Whip pan", "Ink splash", "Light leak", "Diamond", "Done"], framesPerScene: 50 } }),
  def({ id: "LottieScene", styles: [27, 93, 97], component: LottieScene, schema: lottieSceneSchema, duration: () => 150,
    defaultProps: { src: "", title: "Lottie animations", subtitle: "Drop any LottieFiles .json into public/", playbackRate: 1 } }),

  // ── Batch 4: more 3D ──────────────────────────────────────────────────
  def({ id: "Text3D", styles: [12, 81], component: Text3D, schema: text3DSchema, duration: () => 150,
    defaultProps: (b) => ({ text: b.name.toUpperCase(), subtitle: b.platform === "youtube" ? b.handle : "FACEBOOK", faceColor: "#FFD84D", sideColor: "#FF4D6D" }) }),
  def({ id: "SolarSystem", styles: [59, 65], component: SolarSystem, schema: solarSystemSchema, duration: () => 240,
    defaultProps: { title: "Our Solar System", subtitle: "8 planets, 1 star", speed: 1 } }),
  def({ id: "DNAHelix", styles: [59, 67], component: DNAHelix, schema: dnaHelixSchema, duration: () => 180,
    defaultProps: { title: "The code of life", subtitle: "DNA double helix", pairs: 34 } }),
  def({ id: "Tunnel3D", styles: [62, 67], component: Tunnel3D, schema: tunnel3DSchema, duration: () => 180,
    defaultProps: { title: "NEXT LEVEL", subtitle: "ENTER THE WORMHOLE", speed: 1 } }),
  def({ id: "Bars3D", styles: [31, 59], component: Bars3D, schema: bars3DSchema, duration: (p) => 10 + p.bars.length * 5 + 140,
    defaultProps: { title: "Views by month", unit: "K", bars: [{ label: "Jan", value: 12 }, { label: "Feb", value: 19 }, { label: "Mar", value: 15 }, { label: "Apr", value: 28 }, { label: "May", value: 36 }, { label: "Jun", value: 52 }] } }),
  def({ id: "CardCarousel", styles: [21, 63], component: CardCarousel, schema: cardCarouselSchema, duration: (p) => 15 + p.cards.length * p.framesPerCard + 20,
    defaultProps: { title: "5 habits of top creators", framesPerCard: 40, cards: [
      { icon: "⏰", title: "Post on time", text: "Same day, same hour, every week" },
      { icon: "🎣", title: "Hook in 3s", text: "Say the payoff first" },
      { icon: "✂️", title: "Cut the fluff", text: "Every second must earn its place" },
      { icon: "💬", title: "Reply to fans", text: "Comments grow communities" },
      { icon: "📊", title: "Read analytics", text: "Double down on what works" }] } }),

  // ── Batch 4: more 2D ──────────────────────────────────────────────────
  def({ id: "Mascot", styles: [17, 27], component: Mascot, schema: mascotSchema, duration: (p) => 20 + p.lines.length * p.framesPerLine + 20,
    defaultProps: { framesPerLine: 75, bodyColor: "#FF7A59", lines: ["Hi! I'm Sprout 👋", "Today we learn something cool", "Let's go!"] } }),
  def({ id: "Celebration", styles: [45, 89], component: Celebration, schema: celebrationSchema, duration: () => 180,
    defaultProps: { mode: "confetti", title: "1,000 Subscribers!", subtitle: "Thank you for the love ❤️" } }),
  def({ id: "EidGreeting", styles: [28, 81], component: EidGreeting, schema: eidGreetingSchema, duration: () => 210,
    defaultProps: (b) => ({ greeting: "ঈদ মোবারক", subtitle: "সবাইকে ঈদের শুভেচ্ছা ও অভিনন্দন", from: b.name }) }),
  def({ id: "CityNight", styles: [17, 47], component: CityNight, schema: cityNightSchema, duration: () => 300,
    defaultProps: { title: "A day in the city", subtitle: "From sunrise to city lights" } }),
  def({ id: "Countdown", styles: [89], component: Countdown, schema: countdownSchema, duration: (p) => p.seconds * 30 + 50,
    defaultProps: { label: "Premiere starts in", seconds: 10, endText: "LIVE!" } }),

  // ── Batch 5: maps, places and zoom ────────────────────────────────────
  def({ id: "MapSearch", styles: [25, 86], component: MapSearch, schema: mapSearchSchema, duration: () => 330,
    defaultProps: { from: { name: "Dhaka" }, to: { name: "Cox's Bazar" }, mode: "car", searchPlaceholder: "Search a place" } }),
  def({ id: "CountryProfile", styles: [25, 38, 40], component: CountryProfile, schema: countryProfileSchema, duration: (p) => 165 + p.stats.length * 12 + 90,
    defaultProps: { country: "Bangladesh", title: "Bangladesh at a glance", capital: { name: "Dhaka" }, source: "Sources: BBS Population & Housing Census 2022; Government of Bangladesh", stats: [
      { icon: "👥", label: "Population (2022 census)", value: 169.8, unit: "million", decimals: 1 },
      { icon: "🗺️", label: "Area", value: 147570, unit: "km²", decimals: 0 },
      { icon: "🏛️", label: "Divisions", value: 8, unit: "", decimals: 0 },
      { icon: "📍", label: "Districts", value: 64, unit: "", decimals: 0 }] } }),
  def({ id: "CountryCompare", styles: [20, 38], component: CountryCompare, schema: countryCompareSchema, duration: () => 300,
    defaultProps: { title: "Bangladesh vs UK — true size", source: "Population: national censuses 2021–22 · Area: official figures",
      a: { name: "Bangladesh", label: "Bangladesh", population: 169.8, area: 147570 },
      b: { name: "United Kingdom", label: "UK", population: 67.0, area: 242495 } } }),
  def({ id: "EarthZoom", styles: [62, 65], component: EarthZoom, schema: earthZoomSchema, duration: () => 360,
    defaultProps: { target: { name: "Dhaka" }, labels: ["পৃথিবী", "বাংলাদেশ", "ঢাকা বিভাগ", "আমার গ্রাম", "আমার বাড়ি"], seed: "home" } }),
  def({ id: "ZoomChain", styles: [61, 74], component: ZoomChain, schema: zoomChainSchema, duration: (p) => p.images.length * p.framesPerImage,
    defaultProps: { framesPerImage: 90, zoom: 6, images: [
      { src: "zoom-demo-1.jpg", x: 0.31, y: 0.54, label: "Bangladesh" },
      { src: "zoom-demo-2.jpg", x: 0.5, y: 0.72, label: "City" },
      { src: "demo-photo.jpg", x: 0.5, y: 0.5, label: "Place" }] } }),

  // ── Batch 6: cartoon story engine ─────────────────────────────────────
  def({ id: "StoryScene", styles: [17, 27, 4], component: StoryScene, schema: storySceneSchema,
    duration: (p) => Math.ceil(Math.max(...p.scenes.map((s) => s.end)) * 30),
    defaultProps: DEMO_STORY }),
  def({ id: "CharacterGallery", styles: [27, 17], component: CharacterGallery, schema: characterGallerySchema,
    duration: (p) => Math.ceil(p.characters.length * p.spotlightSeconds * 30),
    defaultProps: { title: "আমাদের চরিত্রেরা", characters: CAST_LIBRARY, spotlightSeconds: 1.6 } }),

  // ── Batch 7: more maps ────────────────────────────────────────────────
  def({ id: "MapTour", styles: [25], component: MapTour, schema: mapTourSchema, duration: (p) => 30 + p.stops.length * (p.flyFrames + p.holdFrames),
    defaultProps: { title: "বাংলাদেশ ভ্রমণ", viewKm: 520, vehicle: "🚌", flyFrames: 50, holdFrames: 70, stops: [
      { place: { name: "Dhaka" }, icon: "🏙️", heading: "ঢাকা", text: "যাত্রা শুরু রাজধানী থেকে" },
      { place: { name: "Sylhet" }, icon: "🍃", heading: "সিলেট", text: "চা বাগান আর সবুজ পাহাড়" },
      { place: { name: "Chattogram" }, icon: "⚓", heading: "চট্টগ্রাম", text: "বন্দর নগরী আর পাহাড়" },
      { place: { name: "Cox's Bazar" }, icon: "🏖️", heading: "কক্সবাজার", text: "পৃথিবীর দীর্ঘতম সমুদ্র সৈকত" }] } }),
  def({ id: "MapArcs", styles: [25, 38], component: MapArcs, schema: mapArcsSchema, duration: (p) => 20 + p.destinations.length * 10 + 120,
    defaultProps: { title: "Viewers around the world", subtitle: "Demo data — replace with your analytics", unit: "", outward: true, hub: { name: "Dhaka" }, destinations: [
      { place: { name: "Riyadh" }, value: 4200 }, { place: { name: "Dubai" }, value: 3100 }, { place: { name: "London" }, value: 2400 },
      { place: { name: "New York" }, value: 1900 }, { place: { name: "Kuala Lumpur" }, value: 1600 }, { place: { name: "Doha" }, value: 1200 },
      { place: { name: "Rome" }, value: 900 }, { place: { name: "Toronto" }, value: 800 }, { place: { name: "Sydney" }, value: 600 }, { place: { name: "Tokyo" }, value: 500 }] } }),
  def({ id: "StormTrack", styles: [25, 38], component: StormTrack, schema: stormTrackSchema, duration: () => 330,
    defaultProps: { name: "Cyclone Demo", landfallIndex: 5, bounds: [80, 7, 98, 27], note: "Illustrative track — not a real forecast. Use official BMD/IMD advisories for real news.", track: [
      { lat: 10.5, lon: 87.5, wind: 45, label: "Day 1" }, { lat: 12.5, lon: 88.0, wind: 70, label: "Day 2" }, { lat: 14.8, lon: 88.6, wind: 110, label: "Day 3" },
      { lat: 17.2, lon: 89.0, wind: 160, label: "Day 4" }, { lat: 19.6, lon: 89.4, wind: 200, label: "Day 5" }, { lat: 21.9, lon: 89.8, wind: 175, label: "Landfall" },
      { lat: 23.6, lon: 90.4, wind: 95, label: "" }, { lat: 25.2, lon: 91.2, wind: 55, label: "" }] } }),
  def({ id: "CountryHighlight", styles: [38, 21], component: CountryHighlight, schema: countryHighlightSchema, duration: (p) => 25 + p.items.length * p.framesPerItem + 60,
    defaultProps: { title: "সার্কের ৮টি দেশ", framesPerItem: 18, zoomToData: true, items: [
      { country: "Afghanistan", label: "আফগানিস্তান", note: "" }, { country: "Bangladesh", label: "বাংলাদেশ", note: "" },
      { country: "Bhutan", label: "ভুটান", note: "" }, { country: "India", label: "ভারত", note: "" },
      { country: "Maldives", label: "মালদ্বীপ", note: "" }, { country: "Nepal", label: "নেপাল", note: "" },
      { country: "Pakistan", label: "পাকিস্তান", note: "" }, { country: "Sri Lanka", label: "শ্রীলঙ্কা", note: "" }] } }),

  // ── Batch 8: the last 4 styles (100/100) ──────────────────────────────
  def({ id: "MatchCut", styles: [80], component: MatchCut, schema: matchCutSchema, duration: (p) => p.shots.length * p.framesPerShot,
    defaultProps: { framesPerShot: 24, flash: true, shots: [
      { label: "সূর্য", motif: "sun", src: "", focusX: 0.5, focusY: 0.5 },
      { label: "কমলা", motif: "orange", src: "", focusX: 0.5, focusY: 0.5 },
      { label: "চোখ", motif: "eye", src: "", focusX: 0.5, focusY: 0.5 },
      { label: "গ্রহ", motif: "planet", src: "", focusX: 0.5, focusY: 0.5 },
      { label: "পয়সা", motif: "coin", src: "", focusX: 0.5, focusY: 0.5 },
      { label: "ঘড়ি", motif: "clock", src: "", focusX: 0.5, focusY: 0.5 }] } }),
  def({ id: "Flipbook", styles: [95, 99], component: Flipbook, schema: flipbookSchema, duration: (p) => (p.srcPattern ? p.frameCount * p.hold * (p.loop ? 3 : 1) : 120),
    defaultProps: { title: "Frame by frame", srcPattern: "", frameCount: 12, startNumber: 1, hold: 2, loop: true, onionSkin: false, paper: "cream", inkColor: "#2B2118", fillColor: "#FF6B4A" } }),
  def({ id: "Rotoscope", styles: [96, 57], component: Rotoscope, schema: rotoscopeSchema, duration: () => 150,
    defaultProps: { src: "demo-photo.jpg", look: "color", hold: 2, levels: 5, lineStrength: 1.2, boil: 3, title: "Rotoscope", subtitle: "Your footage, hand-traced" } }),
  def({ id: "RiveScene", styles: [94], component: RiveScene, schema: riveSceneSchema, duration: () => 150,
    defaultProps: { src: "", artboard: "", animation: "", fit: "contain", background: "#0B0F1A", title: "", subtitle: "" } }),

  // ── Batch 9: documentary toolkit (demo text is made up; replace with your script) ──
  def({ id: "NewspaperReveal", styles: [101], component: NewspaperReveal, schema: newspaperRevealSchema, duration: (p) => p.clippings.length * p.framesPerClipping + 60,
    defaultProps: { masthead: "দৈনিক সময়রেখা", date: "১২ মার্চ ১৯৭২", framesPerClipping: 30, clippings: [
      { headline: "শহরে চাঞ্চল্য", subhead: "ডেমো শিরোনাম — নিজের স্ক্রিপ্ট দিয়ে বদলান", src: "" },
      { headline: "তদন্ত শুরু", subhead: "", src: "demo-photo.jpg" },
      { headline: "রহস্য আজও অমীমাংসিত", subhead: "৫০ বছর পর নতুন প্রশ্ন", src: "" }] } }),
  def({ id: "EvidenceBoard", styles: [102], component: EvidenceBoard, schema: evidenceBoardSchema, duration: (p) => 20 + p.items.length * p.framesPerItem + 70,
    defaultProps: { title: "", framesPerItem: 40, items: [
      { kind: "photo", label: "অজানা ব্যক্তি", src: "", x: 0.3, y: 0.3 },
      { kind: "note", label: "শেষ দেখা: রাত ১০টা", src: "", x: 0.68, y: 0.25 },
      { kind: "doc", label: "চিঠি #৩", src: "", x: 0.5, y: 0.62 },
      { kind: "photo", label: "ঘটনাস্থল", src: "demo-photo.jpg", x: 0.22, y: 0.7 },
      { kind: "note", label: "গাড়ির নম্বর?", src: "", x: 0.8, y: 0.66 }],
      links: [[0, 1], [0, 2], [2, 3], [1, 4], [2, 4]] } }),
  def({ id: "RedactedDoc", styles: [103], component: RedactedDoc, schema: redactedDocSchema, duration: (p) => {
      const secrets = p.paragraphs.join(" ").match(/\[\[[^\]]+\]\]/g)?.length ?? 0;
      return p.revealStart + secrets * p.framesPerReveal + 60;
    },
    defaultProps: { heading: "গোপন প্রতিবেদন", reference: "REF 1972/04-B", stamp: "গোপন", revealStart: 45, framesPerReveal: 18, paragraphs: [
      "প্রতিবেদন অনুযায়ী ঘটনাটি ঘটে [[রাত ১০টা ৪০ মিনিটে]], শহরের [[পুরনো রেলস্টেশনের]] কাছে।",
      "প্রত্যক্ষদর্শী ছিলেন [[তিনজন]], কিন্তু তাঁদের বক্তব্য কখনো প্রকাশ করা হয়নি।",
      "(ডেমো লেখা — নিজের স্ক্রিপ্ট দিয়ে বদলান)"] } }),
  def({ id: "ArchiveFilm", styles: [104], component: ArchiveFilm, schema: archiveFilmSchema, duration: () => 150,
    defaultProps: { src: "demo-photo.jpg", tone: "sepia", grain: 0.8, damage: 0.7, sprockets: true, dateText: "১৯৭১", caption: "যেখান থেকে সব শুরু" } }),

  // ── Batch 10: techniques learned from top GitHub motion libraries ─────
  def({ id: "Handwriting", styles: [105, 11], component: Handwriting, schema: handwritingSchema, duration: (p) => Math.ceil((p.startDelay + p.lines.reduce((a, l) => a + lineSeconds(l), 0) / p.speed) * 30) + 45,
    defaultProps: { lines: ["আমার সোনার বাংলা", "Made by hand"], font: "atma", speed: 2.5, inkColor: "#2B2118", paper: "cream", sizeScale: 1, glow: false, startDelay: 0.3 } }),
  def({ id: "RollingNumber", styles: [106, 15], component: RollingNumber, schema: rollingNumberSchema, duration: (p) => p.values.length * p.framesPerStep + 30,
    defaultProps: { values: [1200, 54000, 1000000], framesPerStep: 50, prefix: "", suffix: "+", label: "subscribers", digits: "latin", grouping: true, accent: "#FFD84D" } }),
  def({ id: "ShapeBurst", styles: [107, 45], component: ShapeBurst, schema: shapeBurstSchema, duration: (p) => Math.max(...p.bursts.map((b) => b.at)) + 60,
    defaultProps: { shape: "mix", count: 16, swirl: 0.6, colors: ["#FFD84D", "#FF4D6D", "#4DD4FF", "#7CFFB2"], background: "#0B0F1A", bursts: [
      { text: "WOW", at: 5, x: 0.5, y: 0.4 }, { text: "❤️", at: 45, x: 0.3, y: 0.62 }, { text: "১০০%", at: 75, x: 0.68, y: 0.6 }] } }),
  def({ id: "GradientLoop", styles: [108, 44], component: GradientLoop, schema: gradientLoopSchema, duration: (p) => Math.round(p.loopSeconds * 30) * p.loops,
    defaultProps: { palette: [...GRADIENT_PRESETS.sunset], background: "#1A0B2E", blobs: 5, loopSeconds: 4, loops: 2, softness: 0.7, motion: "drift", grain: 0.6, seed: 3, title: "নতুন পর্ব", subtitle: "Gradient loop background" } }),

  // ── Batch 11: motion kinds from the user's reference links (our own builds) ──
  def({ id: "BlurSwirl", styles: [109, 108], component: GradientLoop, schema: gradientLoopSchema, duration: (p) => Math.round(p.loopSeconds * 30) * p.loops,
    defaultProps: { palette: [...GRADIENT_PRESETS.aurora], background: "#05060F", blobs: 6, loopSeconds: 6, loops: 1, softness: 1, motion: "swirl", grain: 0.5, seed: 11, title: "", subtitle: "" } }),
  def({ id: "LogoRipple", styles: [110, 81], component: LogoRipple, schema: logoRippleSchema, duration: () => 120,
    defaultProps: (b) => ({ logoSrc: "", initials: [...b.name].slice(0, 1).join(""), name: b.name, tagline: b.platform === "youtube" ? b.handle : "Motion graphics every week", color: b.color, background: "#0B0F1A", ringEvery: 15, ringCount: 6 }) }),
  def({ id: "StackTestimonial", styles: [111, 6], component: StackTestimonial, schema: stackTestimonialSchema, duration: (p) => 10 + p.cards.length * p.framesPerCard + 40,
    defaultProps: { heading: "দর্শকরা যা বলছেন", framesPerCard: 45, accent: "#FF4D6D", cards: [
      { quote: "ডেমো মন্তব্য: এখানে আপনার দর্শকের আসল কমেন্ট বসান।", name: "দর্শক ১", role: "YouTube কমেন্ট" },
      { quote: "Demo quote: replace with a real comment you have permission to show.", name: "Viewer 2", role: "Facebook comment" },
      { quote: "ডেমো: ছোট আর নির্দিষ্ট কমেন্ট সবচেয়ে ভালো কাজ করে।", name: "দর্শক ৩", role: "YouTube কমেন্ট" }] } }),
  def({ id: "OrbitCards", styles: [112, 21], component: OrbitCards, schema: orbitCardsSchema, duration: () => 240,
    defaultProps: { center: "Content Engine", subtitle: "One script, every platform", turns: 1, tilt: 0.55, accent: "#FFD84D", cards: [
      { icon: "🎬", title: "YouTube" }, { icon: "📱", title: "Shorts" }, { icon: "👍", title: "Facebook" }, { icon: "🎞️", title: "Reels" }, { icon: "🗺️", title: "Maps" }, { icon: "📊", title: "Charts" }] } }),
  def({ id: "ProductTrack", styles: [113, 63], component: ProductTrack, schema: productTrackSchema, duration: (p) => 24 + p.features.length * p.framesPerStop + 70,
    defaultProps: { productSrc: "", productIcon: "🎧", productName: "Product name", tagline: "Replace with your product PNG", accent: "#4DD4FF", framesPerStop: 36, features: ["৪০ ঘণ্টা ব্যাটারি", "Noise cancelling", "মাত্র ২৫০ গ্রাম"] } }),
  def({ id: "Kaleidoscope", styles: [114, 51], component: Kaleidoscope, schema: kaleidoscopeSchema, duration: () => 150,
    defaultProps: { src: "", segments: 10, spin: 0.6, palette: ["#FF4D6D", "#FFD84D", "#4DD4FF", "#9B5CFF", "#7CFFB2"], background: "#0B0F1A", title: "EPISODE 01", subtitle: "শুরু হলো নতুন যাত্রা", titleAt: 60 } }),
  def({ id: "BeforeAfter", styles: [115, 20], component: BeforeAfter, schema: beforeAfterSchema, duration: () => 140,
    defaultProps: { beforeSrc: "demo-photo.jpg", afterSrc: "demo-photo.jpg", beforeFilter: "grayscale(1) contrast(0.85) brightness(0.8) blur(1px)", beforeLabel: "আগে", afterLabel: "পরে", mode: "split", accent: "#FFD84D", title: "ডেমো: একই ছবি ফিল্টার দিয়ে" } }),
  def({ id: "FilmBurn", styles: [116, 76], component: FilmBurn, schema: filmBurnSchema, duration: () => 120,
    defaultProps: { fromSrc: "zoom-demo-1.jpg", toSrc: "demo-photo.jpg", burnAt: 60, burnFrames: 36, tint: "warm", seed: 4 } }),
];
