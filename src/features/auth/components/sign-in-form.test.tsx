import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { failure, success } from "@/shared/lib/result";
import { renderWithProviders } from "@/test/render";

import { signIn } from "../actions";
import { SAMPLE_CREDENTIALS } from "../model/sample-account";
import { SignInForm } from "./sign-in-form";

const replace = vi.hoisted(() => vi.fn());

vi.mock("../actions", () => ({ signIn: vi.fn() }));
vi.mock("@/shared/i18n/navigation", () => ({
  useRouter: () => ({ replace }),
}));

const signInMock = vi.mocked(signIn);

const renderForm = (props?: Partial<Parameters<typeof SignInForm>[0]>) => {
  renderWithProviders(
    <SignInForm sampleMode={false} sessionExpired={false} {...props} />
  );
  return userEvent.setup();
};

const fillIn = async (user: ReturnType<typeof userEvent.setup>) => {
  await user.type(screen.getByLabelText(/^Email/), "alex@example.com");
  await user.type(screen.getByLabelText(/^Password/), "secret");
  await user.click(screen.getByRole("button", { name: "Sign in" }));
};

it("explains what is missing and does not call the service", async () => {
  const user = renderForm();

  await user.type(screen.getByLabelText(/^Email/), "alex");
  await user.click(screen.getByRole("button", { name: "Sign in" }));

  expect(await screen.findByText(/Enter a complete email/)).toBeVisible();
  expect(screen.getByText("Enter your password")).toBeVisible();
  expect(signInMock).not.toHaveBeenCalled();
});

it("opens the internal area after signing in", async () => {
  signInMock.mockResolvedValue(success(null));
  const user = renderForm();

  await fillIn(user);

  await waitFor(() => {
    expect(replace).toHaveBeenCalledWith("/home");
  });
});

it("shows the reason when signing in fails", async () => {
  signInMock.mockResolvedValue(failure("invalidCredentials"));
  const user = renderForm({ sessionExpired: true });
  expect(screen.getByRole("alert")).toHaveTextContent("Your session ended");

  await fillIn(user);

  expect(
    await screen.findByText(/Email or password is incorrect/)
  ).toBeVisible();
  expect(replace).not.toHaveBeenCalled();
});

it("reports when the server cannot be reached", async () => {
  signInMock.mockRejectedValue(new Error("offline"));
  const user = renderForm();

  await fillIn(user);

  expect(await screen.findByText(/service did not respond/)).toBeVisible();
});

it("signs in with the sample account in one step", async () => {
  signInMock.mockResolvedValue(success(null));
  const user = renderForm({ sampleMode: true });

  await user.click(screen.getByRole("button", { name: "Use sample account" }));

  await waitFor(() => {
    expect(signInMock).toHaveBeenCalledWith(SAMPLE_CREDENTIALS);
  });
});

it("shows and hides the password", async () => {
  const user = renderForm();
  const password = screen.getByLabelText(/^Password/);

  await user.click(screen.getByRole("button", { name: "Show password" }));
  expect(password).toHaveAttribute("type", "text");

  await user.click(screen.getByRole("button", { name: "Hide password" }));
  expect(password).toHaveAttribute("type", "password");
});
