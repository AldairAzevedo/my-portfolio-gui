import { createHash, timingSafeEqual } from "node:crypto";

import { getEnv } from "@/shared/config/env";
import { getMetrics } from "@/shared/lib/metrics";

const digest = (value: string) => createHash("sha256").update(value).digest();

const isAuthorized = (header: string | null, token: string) =>
  header !== null && timingSafeEqual(digest(header), digest(`Bearer ${token}`));

export async function GET(request: Request) {
  const { metricsToken } = getEnv();
  if (!metricsToken) return new Response(null, { status: 404 });

  if (!isAuthorized(request.headers.get("authorization"), metricsToken)) {
    return new Response(null, { status: 401 });
  }

  const { registry } = getMetrics();
  return new Response(await registry.metrics(), {
    headers: { "Content-Type": registry.contentType },
  });
}
