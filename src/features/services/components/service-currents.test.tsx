import { screen } from "@testing-library/react";
import { expect, it } from "vitest";

import { renderWithProviders } from "@/test/render";

import type { Service } from "../model/service";
import { ServiceCurrents } from "./service-currents";

const services: Service[] = [
  {
    id: "gui",
    name: "my-portfolio-gui",
    technology: "Next.js",
    status: "inDevelopment",
  },
  { id: "ai", status: "planned" },
];

it("lists each application of the drawing with its status", () => {
  renderWithProviders(<ServiceCurrents services={services} />);

  const [gui, ai] = screen.getAllByRole("listitem");
  expect(gui).toHaveTextContent("my-portfolio-gui, in development");
  expect(ai).toHaveTextContent("Artificial intelligenceplanned");
});
