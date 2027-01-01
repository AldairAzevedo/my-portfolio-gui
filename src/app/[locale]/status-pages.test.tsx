import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import UnknownPage from "./[...rest]/page";
import ErrorPage from "./error";
import NotFoundPage from "./not-found";

it("an unknown address opens the 404 page", () => {
  expect(() => {
    UnknownPage();
  }).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
});

it("the 404 page offers the way to the landing page", () => {
  renderWithProviders(<NotFoundPage />);

  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  expect(
    screen.getByRole("link", { name: "Go to the home page" })
  ).toHaveAttribute("href", "/en-US");
});

it("the error page tries again and offers the way out", async () => {
  const reset = vi.fn();
  renderWithProviders(<ErrorPage reset={reset} />);

  await userEvent.click(screen.getByRole("button"));

  expect(reset).toHaveBeenCalledOnce();
  expect(screen.getByRole("link")).toHaveAttribute("href", "/en-US");
});
