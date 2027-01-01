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
      // The server version of next-intl, with the configuration of the project.
      "next-intl/server": fileURLToPath(
        new URL(
          "./node_modules/next-intl/dist/esm/production/server.react-server.js",
          import.meta.url
        )
      ),
      "next-intl/config": fileURLToPath(
        new URL("./src/test/request-config.ts", import.meta.url)
      ),
      "next/root-params": fileURLToPath(
        new URL("./src/test/root-params.ts", import.meta.url)
      ),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.mjs"],
    setupFiles: ["./src/test/setup.ts"],
    clearMocks: true,
    unstubEnvs: true,
    server: { deps: { inline: ["next-intl"] } },
    coverage: {
      include: ["src/**/*.{ts,tsx}", "scripts/**/*.mjs"],
      // Nothing of the application is excluded (Rule 05).
      exclude: ["src/test/**", "**/*.d.ts"],
      reporter: ["text", "lcov"],
      thresholds: { 100: true },
    },
  },
});
