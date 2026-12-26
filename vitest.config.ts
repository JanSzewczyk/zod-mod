import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

const reporters = process.env.CI ? ["dot", "github-actions"] : ["dot"];

export default defineConfig({
  resolve: {
    alias: { "~": fileURLToPath(new URL("./src", import.meta.url)) }
  },
  test: {
    globals: true,
    reporters,
    coverage: {
      provider: "v8"
    }
  }
});
