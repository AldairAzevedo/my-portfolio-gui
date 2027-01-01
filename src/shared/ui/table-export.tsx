"use client";

import DownloadIcon from "@mui/icons-material/FileDownloadOutlined";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import {
  type GridRowId,
  type GridValidRowModel,
  gridFilteredSortedRowIdsSelector,
  gridPaginatedVisibleSortedGridRowIdsSelector,
  gridRowSelectionIdsSelector,
  useGridApiContext,
} from "@mui/x-data-grid";
import { useTranslations } from "next-intl";
import { useState } from "react";

import {
  type SpreadsheetColumn,
  downloadSpreadsheet,
} from "@/shared/lib/spreadsheet";

import { useNotify } from "./notifications";

interface TableExportProps<Row extends GridValidRowModel> {
  fileName: string;
  columns: SpreadsheetColumn<Row>[];
}

/** Excel export for the toolbar of `DataTable`. */
export const TableExport = <Row extends GridValidRowModel>({
  fileName,
  columns,
}: TableExportProps<Row>) => {
  const t = useTranslations("table");
  const api = useGridApiContext();
  const notify = useNotify();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const getIds = {
    all: () => gridFilteredSortedRowIdsSelector(api),
    page: () => gridPaginatedVisibleSortedGridRowIdsSelector(api),
    selected: () => [...gridRowSelectionIdsSelector(api).keys()],
  };

  const download = async (ids: readonly GridRowId[]) => {
    setAnchor(null);
    setIsExporting(true);
    try {
      const rows = ids.map(id => api.current.getRow<Row>(id));
      await downloadSpreadsheet({
        fileName,
        columns,
        rows: rows.filter(row => row !== null),
      });
      notify({
        severity: "success",
        message: t("exported", { count: ids.length }),
      });
    } catch {
      notify({ severity: "error", message: t("exportFailed") });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <>
      <Button
        size="small"
        variant="text"
        startIcon={<DownloadIcon />}
        loading={isExporting}
        aria-haspopup="menu"
        onClick={event => {
          setAnchor(event.currentTarget);
        }}
      >
        {t("export")}
      </Button>
      <Menu
        open={anchor !== null}
        anchorEl={anchor}
        onClose={() => {
          setAnchor(null);
        }}
      >
        {(["all", "page", "selected"] as const).map(scope => (
          <MenuItem
            key={scope}
            disabled={anchor !== null && getIds[scope]().length === 0}
            onClick={() => void download(getIds[scope]())}
          >
            {t(`scopes.${scope}`)}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
