"use client";

import FilterIcon from "@mui/icons-material/FilterListOutlined";
import ColumnsIcon from "@mui/icons-material/ViewColumnOutlined";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import {
  ColumnsPanelTrigger,
  DataGrid,
  type DataGridProps,
  FilterPanelTrigger,
  type GridColDef,
  type GridValidRowModel,
  QuickFilter,
  QuickFilterControl,
  Toolbar,
  ToolbarButton,
  useGridApiContext,
} from "@mui/x-data-grid";
import { enUS, esES, ptBR } from "@mui/x-data-grid/locales";
import { useLocale } from "next-intl";
import type { ReactNode } from "react";

import type { Locale } from "@/shared/i18n/routing";

const localizations = { "pt-BR": ptBR, "en-US": enUS, "es-ES": esES };

const getLocaleText = (locale: Locale) =>
  localizations[locale].components.MuiDataGrid.defaultProps.localeText;

declare module "@mui/x-data-grid" {
  interface ToolbarPropsOverrides {
    actions?: ReactNode;
  }
}

interface TableToolbarProps {
  actions?: ReactNode;
}

const TableToolbar = ({ actions }: TableToolbarProps) => {
  const api = useGridApiContext();
  const columns = api.current.getLocaleText("toolbarColumns");
  const filters = api.current.getLocaleText("toolbarFilters");
  const search = api.current.getLocaleText("toolbarQuickFilterPlaceholder");

  return (
    <Toolbar>
      <Box sx={{ flexGrow: 1 }}>{actions}</Box>
      <Tooltip title={columns}>
        <ColumnsPanelTrigger render={<ToolbarButton aria-label={columns} />}>
          <ColumnsIcon fontSize="small" />
        </ColumnsPanelTrigger>
      </Tooltip>
      <Tooltip title={filters}>
        <FilterPanelTrigger render={<ToolbarButton aria-label={filters} />}>
          <FilterIcon fontSize="small" />
        </FilterPanelTrigger>
      </Tooltip>
      <QuickFilter expanded>
        <QuickFilterControl
          size="small"
          type="search"
          aria-label={search}
          placeholder={search}
          style={{ width: "min(220px, 40vw)" }}
        />
      </QuickFilter>
    </Toolbar>
  );
};

export type DataTableColumn<Row extends GridValidRowModel> = GridColDef<
  Row,
  string
>;

interface DataTableProps<Row extends GridValidRowModel> extends Pick<
  DataGridProps<Row>,
  "checkboxSelection" | "columns" | "loading" | "rows"
> {
  label: string;
  /** Buttons at the start of the toolbar. They can use the grid context. */
  actions?: ReactNode;
}

/** The only place that knows the table library. Screens use this component. */
export const DataTable = <Row extends GridValidRowModel>({
  label,
  actions,
  ...props
}: DataTableProps<Row>) => {
  const locale = useLocale();

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <DataGrid
        {...props}
        aria-label={label}
        showToolbar
        disableRowSelectionOnClick
        localeText={getLocaleText(locale)}
        pageSizeOptions={[10, 25, 50]}
        initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
        slots={{ toolbar: TableToolbar }}
        slotProps={{ toolbar: { actions } }}
        sx={{ bgcolor: "background.paper" }}
      />
    </Box>
  );
};
