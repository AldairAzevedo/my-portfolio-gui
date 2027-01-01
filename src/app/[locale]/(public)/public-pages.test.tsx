import { screen } from "@testing-library/react";
import type * as Navigation from "next/navigation";
import { beforeEach, expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import PublicLayout from "./layout";
import LandingPage, { generateMetadata as getLandingMetadata } from "./page";
import SignInPage, {
  generateMetadata as getSignInMetadata,
} from "./sign-in/page";

vi.mock("next/navigation", async importOriginal => ({
  ...(await importOriginal<typeof Navigation>()),
  usePathname: () => "/en-US",
  useRouter: () => ({ replace: vi.fn() }),
}));

const renderSignIn = async (query: Record<string, string>) => {
  renderWithProviders(
    await SignInPage({
      params: Promise.resolve({ locale: "en-US" }),
      searchParams: Promise.resolve(query),
    })
  );
};

beforeEach(() => {
  vi.stubEnv("API_URL", "");
  vi.stubEnv("SAMPLE_ACCOUNT", "true");
});

it("the layout has the way to sign in and the author", () => {
  renderWithProviders(
    <PublicLayout params={Promise.resolve({ locale: "en-US" })}>
      content
    </PublicLayout>
  );

  expect(screen.getByText("content")).toBeVisible();
  expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute(
    "href",
    "/en-US/sign-in"
  );
  expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "rel",
    "noopener noreferrer"
  );
  expect(screen.getByRole("contentinfo")).toHaveTextContent("Aldair Azevedo");
});

it("the landing page presents the applications and the practices", () => {
  renderWithProviders(<LandingPage />);

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  expect(screen.getAllByRole("listitem")).toHaveLength(7);
  expect(screen.getAllByRole("term")).toHaveLength(4);
});

it("the sign-in page offers the sample account", async () => {
  await renderSignIn({});

  expect(
    screen.getByRole("button", { name: "Use sample account" })
  ).toBeVisible();
  expect(screen.queryByText(/Your session ended/)).not.toBeInTheDocument();
});

it("the sign-in page explains that the session ended", async () => {
  await renderSignIn({ reason: "session-expired" });

  expect(screen.getByText(/Your session ended/)).toBeVisible();
});

it.each([
  [getLandingMetadata, "/en-US"],
  [getSignInMetadata, "/en-US/sign-in"],
])("each page has its own address for search engines", async (get, url) => {
  const metadata = await get();

  expect(metadata.title).toBeTypeOf("string");
  expect(metadata.alternates?.canonical).toBe(url);
  expect(metadata.openGraph).toMatchObject({ locale: "en_US", url });
});
