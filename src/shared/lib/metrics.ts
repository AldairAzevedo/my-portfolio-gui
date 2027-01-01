import "server-only";

import {
  Counter,
  Registry,
  collectDefaultMetrics,
} from "@prometheus-io/client";

interface Metrics {
  registry: Registry;
  signIns: Counter<"result">;
}

const createMetrics = (): Metrics => {
  const registry = new Registry();
  collectDefaultMetrics({ register: registry });

  return {
    registry,
    signIns: new Counter({
      name: "sign_in_attempts_total",
      help: "Sign-in attempts by result",
      labelNames: ["result"],
      registers: [registry],
    }),
  };
};

const store = globalThis as typeof globalThis & { appMetrics?: Metrics };

/** One registry per process, kept between reloads in development. */
export const getMetrics = () => (store.appMetrics ??= createMetrics());
