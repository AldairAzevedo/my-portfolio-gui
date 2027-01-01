import createMiddleware from "next-intl/middleware";
import { type NextRequest, NextResponse } from "next/server";

import { SESSION_COOKIE, isSessionActive } from "@/features/auth/session";
import { isPrivateRoute, routes } from "@/shared/config/routes";
import { routing } from "@/shared/i18n/routing";

const handleLocale = createMiddleware(routing);

const splitLocale = (pathname: string) => {
  const locale = routing.locales.find(
    option => pathname === `/${option}` || pathname.startsWith(`/${option}/`)
  );
  return locale
    ? { locale, route: pathname.slice(locale.length + 1) || routes.landing }
    : undefined;
};

/** Session redirects. Without a locale, next-intl adds it first. */
const getRedirectRoute = (route: string, request: NextRequest) => {
  const isActive = isSessionActive(request.cookies.get(SESSION_COOKIE)?.value);
  if (!isActive && isPrivateRoute(route)) return routes.signIn;

  // With a reason, the API refused the session, and going back would loop.
  const hasReason = request.nextUrl.searchParams.has("reason");
  if (isActive && route === routes.signIn && !hasReason) return routes.home;

  return undefined;
};

export default function proxy(request: NextRequest) {
  const current = splitLocale(request.nextUrl.pathname);
  const target = current && getRedirectRoute(current.route, request);

  return target
    ? NextResponse.redirect(new URL(`/${current.locale}${target}`, request.url))
    : handleLocale(request);
}

export const config = {
  // Every page. Files have an extension, and the API has its own checks.
  matcher: "/((?!api|_next|.*\\..*).*)",
};
