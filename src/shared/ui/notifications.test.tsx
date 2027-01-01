import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";

import { useNotify } from "./notifications";

const Example = () => {
  const notify = useNotify();
  return (
    <button
      type="button"
      onClick={() => {
        notify({ severity: "error", message: "Not saved" });
      }}
    >
      Save
    </button>
  );
};

it("shows the same message again after it is closed", async () => {
  const user = userEvent.setup();
  renderWithProviders(<Example />);
  const close = { name: "Close notification" };

  await user.click(screen.getByRole("button", { name: "Save" }));
  await user.click(await screen.findByRole("button", close));
  await user.click(screen.getByRole("button", { name: "Save" }));

  expect(await screen.findByRole("button", close)).toBeVisible();
});

it("closes with the keyboard", async () => {
  const user = userEvent.setup();
  renderWithProviders(<Example />);
  await user.click(screen.getByRole("button", { name: "Save" }));
  const message = await screen.findByText("Not saved");

  await user.keyboard("{Escape}");

  await waitFor(() => {
    expect(message).not.toBeInTheDocument();
  });
});

it("stays open when the person clicks elsewhere", async () => {
  const user = userEvent.setup();
  renderWithProviders(<Example />);
  await user.click(screen.getByRole("button", { name: "Save" }));
  const message = await screen.findByText("Not saved");
  // Snackbar starts to listen to clicks outside of it in the next task.
  await new Promise(resolve => setTimeout(resolve, 0));

  await user.click(document.body);
  // Longer than the exit transition.
  await new Promise(resolve => setTimeout(resolve, 400));

  expect(message).toBeVisible();
});
