import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import { PrivateShell } from "./private-shell";

vi.mock("@/shared/i18n/navigation", () => ({
  Link: "a",
  usePathname: () => "/services",
  useRouter: () => ({ replace: vi.fn() }),
}));

const renderShell = (sampleMode: boolean) => {
  renderWithProviders(
    <PrivateShell account="account" sampleMode={sampleMode}>
      content
    </PrivateShell>
  );
};

it("marks the current page in the menu", () => {
  renderShell(false);

  expect(screen.getByRole("link", { name: "Applications" })).toHaveAttribute(
    "aria-current",
    "page"
  );
  expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
    "aria-current"
  );
  expect(screen.queryByText("Sample account")).not.toBeInTheDocument();
});

it("identifies the sample account and opens the menu on small screens", async () => {
  renderShell(true);
  expect(screen.getByText("Sample account")).toBeVisible();

  await userEvent.click(screen.getByLabelText("Open menu"));

  const menus = screen.getAllByRole("navigation", { hidden: true });
  expect(menus).toHaveLength(2);
});
