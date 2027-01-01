export const routes = {
  landing: "/",
  signIn: "/sign-in",
  home: "/home",
  services: "/services",
} as const;

const PRIVATE_ROUTES: readonly string[] = [routes.home, routes.services];

export const isPrivateRoute = (pathname: string) =>
  PRIVATE_ROUTES.some(
    route => pathname === route || pathname.startsWith(`${route}/`)
  );
