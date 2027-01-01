import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
    alias: {
      "server-only": fileURLToPath(
        new URL("./src/test/server-only.ts", import.meta.url)
      ),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["./src/test/setup.ts"],
    clearMocks: true,
    unstubEnvs: true,
    server: { deps: { inline: ["next-intl"] } },
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      // Routes, the startup check, and the theme are covered by the end-to-end tests.
      exclude: [
        "src/app/**",
        "src/instrumentation.ts",
        "src/shared/theme/**",
        "src/test/**",
        "**/*.d.ts",
      ],
      reporter: ["text", "lcov"],
      thresholds: { lines: 80, functions: 80, statements: 80, branches: 80 },
    },
  },
});
