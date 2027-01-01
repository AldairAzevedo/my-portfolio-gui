import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactNode } from "react";

import messages from "@messages/en-US.json";

import { Providers } from "@/shared/ui/providers";

/** Renders with the real theme, notifications, and English texts. */
export const renderWithProviders = (ui: ReactNode) =>
  render(
    <NextIntlClientProvider locale="en-US" messages={messages} timeZone="UTC">
      <Providers>{ui}</Providers>
    </NextIntlClientProvider>
  );
