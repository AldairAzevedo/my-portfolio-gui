import type messages from "@messages/en-US.json";

import type { Locale as SupportedLocale } from "./routing";

declare module "next-intl" {
  interface AppConfig {
    Locale: SupportedLocale;
    Messages: typeof messages;
  }
}
