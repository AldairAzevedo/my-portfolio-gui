export interface SpreadsheetColumn<Row> {
  header: string;
  value: (row: Row) => string;
}

interface SpreadsheetOptions<Row> {
  fileName: string;
  columns: SpreadsheetColumn<Row>[];
  rows: Row[];
}

const MIN_WIDTH = 16;
const MAX_WIDTH = 60;

/**
 * Downloads the rows as an .xlsx file. The library is loaded on demand, and
 * every cell is written as text, so content is never read as a formula.
 */
export const downloadSpreadsheet = async <Row>({
  fileName,
  columns,
  rows,
}: SpreadsheetOptions<Row>) => {
  const { default: writeExcelFile } = await import("write-excel-file/browser");

  const header = columns.map(column => ({
    value: column.header,
    type: String,
    fontWeight: "bold" as const,
  }));
  const body = rows.map(row =>
    columns.map(column => ({ value: column.value(row), type: String }))
  );
  const widths = columns.map(column => {
    const longest = Math.max(
      column.header.length,
      ...rows.map(row => column.value(row).length)
    );
    return { width: Math.min(Math.max(longest + 2, MIN_WIDTH), MAX_WIDTH) };
  });

  await writeExcelFile([header, ...body], {
    columns: widths,
    stickyRowsCount: 1,
  }).toFile(`${fileName}.xlsx`);
};
