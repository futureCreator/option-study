import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    environmentMatchGlobs: [["lib/progress.test.ts", "jsdom"]],
    globals: true,
  },
});
