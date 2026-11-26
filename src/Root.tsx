import { Composition, Folder } from "remotion";
import { BRANDS } from "./brand/theme";
import { ALL_FORMATS } from "./formats";
import { TEMPLATES, resolveDefaults } from "./templates/registry";
import { EARTHQUAKE_FRAMES, Earthquake } from "./videos/earthquake/Earthquake";
import { EarthquakeThumb } from "./videos/earthquake/Thumbnail";

// Every template is registered once per platform format, so you get
// e.g. "YouTube-TitleCard", "Short-TitleCard", "FB-Reel-TitleCard", "FB-Square-TitleCard", "FB-Feed-TitleCard".
// Composition IDs: <Format>-<Template>. Add a template in templates/registry.ts.
// YouTube formats show the YouTube channel; Facebook formats show the Facebook page (src/brand/theme.ts).
export const RemotionRoot: React.FC = () => (
  <>
    {ALL_FORMATS.map((f) => (
      <Folder key={f.id} name={f.id}>
        {TEMPLATES.map((t) => {
          const defaults = resolveDefaults(t, BRANDS[f.platform]);
          return (
            <Composition
              key={t.id}
              id={`${f.id}-${t.id}`}
              component={t.component}
              schema={t.schema}
              defaultProps={defaults}
              durationInFrames={Math.round((t.duration(defaults) * f.fps) / 30)}
              fps={f.fps}
              width={f.width}
              height={f.height}
              calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, Math.round((t.duration(props) * f.fps) / 30)) })}
            />
          );
        })}
      </Folder>
    ))}
    <Folder name="Videos">
      <Composition id="Earthquake-Short" component={Earthquake} durationInFrames={EARTHQUAKE_FRAMES} fps={30} width={1080} height={1920} />
      <Composition id="Earthquake-Thumb-YouTube" component={EarthquakeThumb} defaultProps={{ layout: "wide" as const }} durationInFrames={1} fps={30} width={1280} height={720} />
      <Composition id="Earthquake-Thumb-Reel" component={EarthquakeThumb} defaultProps={{ layout: "tall" as const }} durationInFrames={1} fps={30} width={1080} height={1920} />
    </Folder>
  </>
);
