import { readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

function gzipAsset(bytes) {
  const compressed = gzipSync(bytes, { level: 9 });
  // Normalize the gzip OS byte so desktop and CI builds produce the same bundle.
  compressed[9] = 255;
  return compressed;
}

export const offlineAssets = {
  name: "bundle-offline-assets",
  setup(build) {
    // The PHP browser bundle declares Node imports for optional Composer
    // discovery. Fenced blocks use an explicit PHP version and no config files.
    build.onResolve({ filter: /^(?:fs|path)$/ }, ({ path, importer }) => {
      if (/[/\\]@prettier[/\\]plugin-php[/\\]standalone\.js$/.test(importer)) {
        return { path, namespace: "php-browser-only" };
      }
    });
    build.onLoad({ filter: /.*/, namespace: "php-browser-only" }, () => ({
      contents: "module.exports = {};",
      loader: "js",
    }));
    build.onLoad({ filter: /(?:ruff_fmt_bg|gofmt|clang-format|shfmt|[/\\]@dprint[/\\]rustfmt[/\\]plugin)\.wasm$/ }, async ({ path }) => ({
      contents: gzipAsset(await readFile(path)),
      loader: "binary",
    }));
  },
};
