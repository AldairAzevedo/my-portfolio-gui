import "server-only";

import { z } from "zod";

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess(value => (value === "" ? undefined : value), schema.optional());

const envSchema = z.object({
  API_URL: optional(z.url()),
  SAMPLE_ACCOUNT: optional(z.stringbool()),
  API_TIMEOUT_MS: optional(z.coerce.number().int().positive()),
  SITE_URL: optional(z.url()),
  METRICS_TOKEN: optional(z.string().min(16)),
});

export const parseEnv = (source: Record<string, string | undefined>) => {
  const values = envSchema.parse(source);

  return {
    apiUrl: values.API_URL,
    isProduction: source.NODE_ENV === "production",
    sampleAccount: values.SAMPLE_ACCOUNT ?? source.NODE_ENV === "development",
    apiTimeoutMs: values.API_TIMEOUT_MS ?? 10_000,
    siteUrl: values.SITE_URL ?? "http://localhost:3333",
    metricsToken: values.METRICS_TOKEN,
  };
};

export const getEnv = () => parseEnv(process.env);
