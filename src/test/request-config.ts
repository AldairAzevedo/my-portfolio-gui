import type { GetRequestConfigParams } from "next-intl/server";

/**
 * Configuration of next-intl, loaded at the first use: it imports next-intl,
 * which imports this file.
 */
const getConfig = async (params: GetRequestConfigParams) => {
  const { default: config } = await import("@/shared/i18n/request");
  return config(params);
};

export default getConfig;
