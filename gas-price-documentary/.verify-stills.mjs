// Verification only (not part of the delivered zip): bundle once, render many stills.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const [outDir, mode, ...extra] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.join(root, "src/index.ts"), rootDir: root });
let jobs = extra;
if (mode === "beats") {
  const { scenes } = JSON.parse(readFileSync(path.join(root, "src/scenes.json"), "utf8"));
  jobs = scenes.map((s, i) => `Main:${Math.round((s.start + (s.end - s.start) * 0.75) * 30)}:${String(i + 1).padStart(2, "0")}`);
}
for (const j of jobs) {
  const [id, frame, tag] = j.split(":");
  const composition = await selectComposition({ serveUrl, id });
  const output = path.join(outDir, `${tag ?? id}-${frame}.png`);
  await renderStill({ serveUrl, composition, frame: Number(frame), output, scale: id === "Main" ? 0.3 : 0.5 });
  console.log("ok", path.basename(output));
}
