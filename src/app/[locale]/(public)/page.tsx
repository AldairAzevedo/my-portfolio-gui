import type { Metadata } from "next";

import { Hero, Practices } from "@/features/landing";
import { ServiceCurrents, services } from "@/features/services";
import { routes } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/i18n/metadata";

export const generateMetadata = (): Promise<Metadata> =>
  createPageMetadata({
    page: "landing",
    href: routes.landing,
  });

export default function LandingPage() {
  return (
    <main>
      <Hero>
        <ServiceCurrents services={services} />
      </Hero>
      <Practices />
    </main>
  );
}
