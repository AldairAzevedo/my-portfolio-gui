import { readdirSync } from "node:fs";

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

const features = readdirSync("src/features");

/**
 * The direction app -> features -> shared. The rule resolves each import to its
 * file, so a relative path does not get around it.
 */
const layers = [
  {
    target: "./src/shared",
    from: ["./src/app", "./src/features"],
    message: "Shared code does not know features or routes.",
  },
  {
    target: "./src/features",
    from: "./src/app",
    message: "A feature does not know the routes.",
  },
  ...features.map(feature => ({
    target: `./src/features/${feature}`,
    from: "./src/features",
    except: [`./${feature}`],
    message: "A feature is independent. Compose features in src/app.",
  })),
  {
    // The second pattern is for proxy.ts and instrumentation.ts.
    target: ["./src/!(features)/**", "./src/*.ts"],
    from: "./src/features/*/*/**",
    message: "Import a feature through the files at its root.",
  },
  {
    target: "./src/features/*/components/**",
    from: "./src/features/*/gateways/**",
    message: "A component gets data by props or calls a server action.",
  },
  {
    target: "./src/features/*/model/**",
    from: "./src/features/*/!(model)/**",
    message: "The model has only types and pure rules.",
  },
];

/** Libraries with their own vocabulary, and the only files that know them. */
const wrappedLibraries = {
  group: ["@mui/x-data-grid", "@mui/x-data-grid/*", "write-excel-file/*"],
  message: "Use data-table.tsx, table-export.tsx, or spreadsheet.ts.",
};

export default defineConfig(
  globalIgnores([
    ".next/",
    "coverage/",
    "playwright-report/",
    "test-results/",
    "next-env.d.ts",
  ]),
  // A comment cannot turn a rule off: the exceptions are in this file.
  { linterOptions: { noInlineConfig: true } },
  nextVitals,
  nextTypescript,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      complexity: ["error", 10],
      eqeqeq: "error",
      "import/no-restricted-paths": ["error", { zones: layers }],
      "max-lines": ["error", 300],
      "max-params": ["error", 3],
      "no-console": "error",
      "no-nested-ternary": "error",
      "no-restricted-imports": ["error", { patterns: [wrappedLibraries] }],
      "no-restricted-properties": [
        "error",
        {
          object: "process",
          property: "env",
          message: "Read the configuration with getEnv, from env.ts.",
        },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: "TSEnumDeclaration",
          message: "Use a union of texts, or an object with `as const`.",
        },
      ],
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true },
      ],
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-misused-promises": [
        "error",
        { checksVoidReturn: { attributes: false } },
      ],
      "@typescript-eslint/no-unsafe-type-assertion": "error",
      "@typescript-eslint/prefer-nullish-coalescing": "error",
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/restrict-template-expressions": [
        "error",
        { allowNumber: true },
      ],
    },
  },
  {
    // Configuration of the tools, and the two places that read the environment.
    files: ["*.ts", "src/instrumentation.ts", "src/shared/config/env.ts"],
    rules: { "no-restricted-properties": "off" },
  },
  {
    files: [
      "src/app/**/*.tsx",
      "src/features/*/components/**",
      "src/shared/ui/**",
    ],
    rules: {
      "no-restricted-globals": [
        "error",
        { name: "fetch", message: "Access other services through a gateway." },
      ],
    },
  },
  {
    files: ["src/features/*/model/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            wrappedLibraries,
            {
              group: ["react", "react-dom", "next", "next/*", "@mui/*"],
              message: "The model has only types and pure rules.",
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      "src/shared/theme/components.ts",
      "src/shared/ui/{data-table,table-export}.tsx",
      "src/shared/lib/spreadsheet.ts",
    ],
    rules: { "no-restricted-imports": "off" },
  },
  prettier
);
