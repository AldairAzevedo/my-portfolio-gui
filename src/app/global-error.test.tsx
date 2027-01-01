import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import GlobalError from "./global-error";

it("offers to try again", async () => {
  const reset = vi.fn();
  // The component has its own <html>, so it takes the place of the document.
  render(<GlobalError reset={reset} />, { container: document });

  await userEvent.click(screen.getByRole("button", { name: "Try again" }));

  expect(reset).toHaveBeenCalledOnce();
});
