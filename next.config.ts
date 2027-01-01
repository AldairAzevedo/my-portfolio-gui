import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const pollInterval = Number(process.env.WATCH_POLL_INTERVAL_MS);

const isDevelopment = process.env.NODE_ENV === "development";

// Emotion and the theme script are inline, so a strict policy would need a
// nonce per request and would make the public pages dynamic.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=()",
  },
];

const nextConfig: NextConfig = {
  // The Docker image needs only the files traced by the build.
  ...(process.env.STANDALONE === "true" && { output: "standalone" }),
  poweredByHeader: false,
  reactStrictMode: true,
  // Set by the dev container, where file events from Windows do not arrive.
  ...(pollInterval && { watchOptions: { pollIntervalMs: pollInterval } }),
  headers: () =>
    Promise.resolve([{ source: "/:path*", headers: securityHeaders }]),
};

const withNextIntl = createNextIntlPlugin("./src/shared/i18n/request.ts");

export default withNextIntl(nextConfig);
