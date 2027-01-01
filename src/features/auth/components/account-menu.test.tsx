import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import { signOut } from "../actions";
import { AccountMenu } from "./account-menu";

const replace = vi.hoisted(() => vi.fn());

vi.mock("../actions", () => ({ signOut: vi.fn() }));
vi.mock("@/shared/i18n/navigation", () => ({
  useRouter: () => ({ replace }),
}));

it("signs out and goes back to the sign-in page", async () => {
  const user = userEvent.setup();
  renderWithProviders(<AccountMenu name="Alex Rivera" />);

  await user.click(
    screen.getByRole("button", { name: "Account of Alex Rivera" })
  );
  await user.click(screen.getByRole("menuitem", { name: "Sign out" }));

  expect(signOut).toHaveBeenCalledOnce();
  await waitFor(() => {
    expect(replace).toHaveBeenCalledWith("/sign-in");
  });
});

it("closes the menu and keeps the session", async () => {
  const user = userEvent.setup();
  renderWithProviders(<AccountMenu name="Alex Rivera" />);
  await user.click(
    screen.getByRole("button", { name: "Account of Alex Rivera" })
  );

  await user.keyboard("{Escape}");

  await waitFor(() => {
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
  expect(signOut).not.toHaveBeenCalled();
});
