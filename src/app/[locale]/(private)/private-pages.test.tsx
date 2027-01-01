import { screen } from "@testing-library/react";
import type * as Navigation from "next/navigation";
import { beforeEach, expect, it, vi } from "vitest";

import { getCurrentProfile } from "@/features/auth/server";
import { failure, success } from "@/shared/lib/result";
import { renderWithProviders } from "@/test/render";

import HomePage, { generateMetadata as getHomeMetadata } from "./home/page";
import PrivateLayout from "./layout";
import ServicesPage, {
  generateMetadata as getServicesMetadata,
} from "./services/page";

vi.mock("next/navigation", async importOriginal => ({
  ...(await importOriginal<typeof Navigation>()),
  usePathname: () => "/en-US/home",
  useRouter: () => ({ replace: vi.fn() }),
}));
vi.mock("@/features/auth/server", () => ({
  getCurrentProfile: vi.fn(),
  isSampleMode: () => true,
}));

const profileMock = vi.mocked(getCurrentProfile);

const layout = () =>
  PrivateLayout({
    children: "content",
    params: Promise.resolve({ locale: "en-US" }),
  });

beforeEach(() => {
  profileMock.mockResolvedValue(success({ name: "Alex Rivera" }));
});

it("the layout shows the content and the account", async () => {
  renderWithProviders(await layout());

  expect(screen.getByText("content")).toBeVisible();
  expect(screen.getByText("Sample account")).toBeVisible();
  expect(
    screen.getByRole("button", { name: "Account of Alex Rivera" })
  ).toBeVisible();
});

it("without a valid session, the layout goes to the sign-in page", async () => {
  profileMock.mockResolvedValue(failure("unauthorized"));

  await expect(layout()).rejects.toHaveProperty(
    "digest",
    expect.stringContaining("/en-US/sign-in?reason=session-expired")
  );
});

it("when the API fails, the layout opens the error page", async () => {
  profileMock.mockResolvedValue(failure("serviceUnavailable"));

  await expect(layout()).rejects.toThrow("serviceUnavailable");
});

it("the home page greets the person", async () => {
  renderWithProviders(await HomePage());

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Alex Rivera"
  );
});

it("the home page opens without the name", async () => {
  profileMock.mockResolvedValue(failure("serviceUnavailable"));

  renderWithProviders(await HomePage());

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
});

it("the applications page has the table", async () => {
  renderWithProviders(await ServicesPage());

  expect(
    await screen.findByRole("grid", { name: "Applications" })
  ).toBeVisible();
});

it("each page has a title", async () => {
  await expect(getHomeMetadata()).resolves.toEqual({ title: "Home" });
  await expect(getServicesMetadata()).resolves.toEqual({
    title: "Applications",
  });
});
