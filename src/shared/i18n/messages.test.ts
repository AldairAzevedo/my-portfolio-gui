import { readFileSync } from "node:fs";

import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { z } from "zod";

import { routing } from "./routing";

interface Catalog {
  [key: string]: string | Catalog;
}

const catalogSchema: z.ZodType<Catalog> = z.lazy(() =>
  z.record(z.string(), z.union([z.string(), catalogSchema]))
);

const readCatalog = (locale: string) =>
  catalogSchema.parse(
    JSON.parse(readFileSync(`messages/${locale}.json`, "utf8"))
  );

const listTexts = (node: Catalog, prefix = ""): [key: string, text: string][] =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === "string"
      ? [[`${prefix}${key}`, value]]
      : listTexts(value, `${prefix}${key}.`)
  );

const listKeys = (locale: string) =>
  listTexts(readCatalog(locale)).map(([key]) => key);

const SAMPLE_VALUES = {
  count: 2,
  inDevelopment: 1,
  planned: 6,
  name: "Alex",
  owner: "Alex",
  version: "1.0.0",
};

describe.each(routing.locales)("catalog %s", locale => {
  it("has the same keys as the default locale", () => {
    expect(listKeys(locale)).toEqual(listKeys(routing.defaultLocale));
  });

  it("formats every message", () => {
    const errors: unknown[] = [];

    listTexts(readCatalog(locale)).forEach(([key, text]) => {
      const t = createTranslator({
        locale,
        messages: { text },
        onError: error => errors.push(key, error),
      });
      t("text", SAMPLE_VALUES);
    });

    expect(errors).toEqual([]);
  });
});
