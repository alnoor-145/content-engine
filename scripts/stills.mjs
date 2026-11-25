// Render many test stills with one bundle (much faster than `npx remotion still` per frame).
// usage: node scripts/stills.mjs <outDir> <CompositionId>:<frame> [...] [--scale=0.4]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const scale = Number(args.find((a) => a.startsWith("--scale="))?.split("=")[1] ?? 0.4);
const [outDir, ...jobs] = args.filter((a) => !a.startsWith("--"));
mkdirSync(outDir, { recursive: true });

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const serveUrl = await bundle({
  entryPoint: path.join(root, "src/index.ts"),
  rootDir: root,
  // Same fallbacks as remotion.config.ts (harfbuzzjs mentions Node built-ins).
  webpackOverride: (c) => ({ ...c, resolve: { ...c.resolve, fallback: { ...(c.resolve?.fallback ?? {}), module: false, fs: false, path: false, crypto: false } } }),
});
for (const job of jobs) {
  const [id, frame] = job.split(":");
  const composition = await selectComposition({ serveUrl, id });
  const output = path.join(outDir, `${id}-${frame}.png`);
  await renderStill({ serveUrl, composition, frame: Number(frame), output, scale });
  console.log("ok", output);
}
