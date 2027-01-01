import { expect, it, vi } from "vitest";

import { downloadSpreadsheet } from "./spreadsheet";

const { toFile, writeExcelFile } = vi.hoisted(() => {
  const toFile = vi.fn();
  return { toFile, writeExcelFile: vi.fn(() => ({ toFile })) };
});

vi.mock("write-excel-file/browser", () => ({ default: writeExcelFile }));

it("writes the header and every value as text", async () => {
  await downloadSpreadsheet({
    fileName: "Applications",
    columns: [{ header: "Name", value: (row: { name: string }) => row.name }],
    rows: [{ name: "=SUM(A1)" }],
  });

  expect(writeExcelFile).toHaveBeenCalledWith(
    [
      [{ value: "Name", type: String, fontWeight: "bold" }],
      [{ value: "=SUM(A1)", type: String }],
    ],
    { columns: [{ width: 16 }], stickyRowsCount: 1 }
  );
  expect(toFile).toHaveBeenCalledWith("Applications.xlsx");
});
