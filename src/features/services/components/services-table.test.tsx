import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { downloadSpreadsheet } from "@/shared/lib/spreadsheet";
import { renderWithProviders } from "@/test/render";

import type { Service } from "../model/service";
import { ServicesTable } from "./services-table";

vi.mock("@/shared/lib/spreadsheet", () => ({ downloadSpreadsheet: vi.fn() }));

const services: Service[] = [
  {
    id: "gui",
    name: "my-portfolio-gui",
    technology: "Next.js",
    status: "inDevelopment",
  },
  { id: "ai", status: "planned" },
];

const downloadMock = vi.mocked(downloadSpreadsheet);

const exportRows = async (scope: string) => {
  const user = userEvent.setup();
  await user.click(
    await screen.findByRole("button", { name: "Export to Excel" })
  );
  await user.click(screen.getByRole("menuitem", { name: scope }));
};

describe("ServicesTable", () => {
  it("shows what is still undefined", async () => {
    renderWithProviders(<ServicesTable services={services} />);

    const row = within(
      await screen.findByRole("row", { name: /Artificial intelligence/ })
    );
    expect(row.getAllByText("To be defined")).toHaveLength(2);
    expect(row.getByText("Planned")).toBeVisible();
  });

  it.each(["All filtered rows", "This page"])("exports: %s", async scope => {
    renderWithProviders(<ServicesTable services={services} />);

    await exportRows(scope);

    expect(await screen.findByText("2 rows exported")).toBeVisible();
    expect(downloadMock.mock.lastCall?.[0]).toMatchObject({
      fileName: "Applications",
      rows: services,
    });
  });

  it("exports only the selected rows", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ServicesTable services={services} />);
    const row = await screen.findByRole("row", { name: /my-portfolio-gui/ });

    await user.click(within(row).getByRole("checkbox"));
    await exportRows("Selected rows");

    expect(await screen.findByText("1 row exported")).toBeVisible();
  });

  it("closes the export menu without creating a file", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ServicesTable services={services} />);
    await user.click(
      await screen.findByRole("button", { name: "Export to Excel" })
    );

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
    expect(downloadMock).not.toHaveBeenCalled();
  });

  it("reports when the file is not created", async () => {
    downloadMock.mockRejectedValueOnce(new Error("disk full"));
    renderWithProviders(<ServicesTable services={services} />);

    await exportRows("This page");

    const message = await screen.findByText(/The file was not created/);
    await userEvent.click(
      screen.getByRole("button", { name: "Close notification" })
    );
    await waitFor(() => {
      expect(message).not.toBeInTheDocument();
    });
  });
});
