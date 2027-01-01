import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import { useNotify } from "./notifications";
import { Preferences } from "./preferences";

const replace = vi.hoisted(() => vi.fn());

vi.mock("@/shared/i18n/navigation", () => ({
  usePathname: () => "/home",
  useRouter: () => ({ replace }),
}));

const choose = async (menu: string, option: string) => {
  await userEvent.click(screen.getByRole("button", { name: menu }));
  await userEvent.click(screen.getByRole("menuitemradio", { name: option }));
};

it("changes the language and keeps the page", async () => {
  renderWithProviders(<Preferences />);

  await choose("Change language", "Português (Brasil)");

  expect(replace).toHaveBeenCalledWith("/home", { locale: "pt-BR" });
});

it("changes the theme", async () => {
  renderWithProviders(<Preferences />);

  await choose("Change theme", "Dark");

  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
});

it("requires the provider to notify", () => {
  const Orphan = () => {
    useNotify();
    return null;
  };
  vi.spyOn(console, "error").mockImplementation(() => undefined);

  expect(() => render(<Orphan />)).toThrow("NotificationsProvider");
});
