import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");

// harfbuzzjs (Bangla shaping for the Handwriting template) ships an Emscripten build
// that mentions Node built-ins; in the browser bundle they are never used.
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    fallback: { ...(config.resolve?.fallback ?? {}), module: false, fs: false, path: false, crypto: false },
  },
}));
