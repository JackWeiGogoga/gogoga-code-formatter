import esbuild from "esbuild";
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { offlineAssets } from "./scripts/offline-assets.mjs";

const production = process.argv.includes("production");
const licenses = await Promise.all(
  ["LICENSE", "docs/third-party-gzip-notice.txt", "docs/third-party-notices.txt"]
    .map((file) => readFile(new URL(file, import.meta.url), "utf8")),
);

const options = {
  entryPoints: ["src/formatter-main.ts"],
  outfile: "dist/main.js",
  bundle: true,
  external: ["obsidian"],
  format: "cjs",
  target: "es2020",
  platform: "browser",
  sourcemap: production ? false : "inline",
  treeShaking: true,
  plugins: [offlineAssets],
  minify: production,
  banner: { js: licenses.map((text) => text.trimEnd()).join("\n\n").split("\n").map((line) => "// " + line).join("\n") },
};

if (production) {
  const { metafile } = await esbuild.build({ ...options, metafile: true });
  await Promise.all([
    copyFile("manifest.json", "dist/manifest.json"),
    writeFile("dist/formatter-meta.json", JSON.stringify(metafile, null, 2)),
  ]);
} else {
  const context = await esbuild.context(options);
  await context.watch();
}
