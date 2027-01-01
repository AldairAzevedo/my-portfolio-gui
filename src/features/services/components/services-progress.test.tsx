import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { renderWithProviders } from "@/test/render";

import type { Service } from "../model/service";
import { ServicesProgress } from "./services-progress";

vi.mock("@/shared/i18n/navigation", () => ({ Link: "a" }));

const services: Service[] = [
  {
    id: "gui",
    name: "my-portfolio-gui",
    technology: "Next.js",
    status: "inDevelopment",
  },
  { id: "ai", status: "planned" },
];

it("summarizes the progress", () => {
  renderWithProviders(<ServicesProgress services={services} />);

  expect(
    screen.getByText("1 application in development and 1 planned.")
  ).toBeVisible();
  expect(screen.getByRole("link")).toHaveAttribute("href", "/services");
});
