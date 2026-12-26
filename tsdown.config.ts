import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  // `tsconfig.json` enables `declarationMap`, and no source maps are published.
  dts: { sourcemap: false },
  entry: ["src/index.ts"],
  // Keep `.js`/`.cjs` and `.d.ts`/`.d.cts`, which package.json points at.
  fixedExtension: false,
  format: ["esm", "cjs"],
  outDir: "dist",
  // CJS header as before: "use strict" and no `Symbol.toStringTag` on the exports object.
  outputOptions: { generatedCode: { symbols: false }, strict: true },
  platform: "node",
  // Without it the target comes from `engines.node`, if one is ever added.
  target: "es2021"
});
