"use client";

import Chip from "@mui/material/Chip";
import { useTranslations } from "next-intl";
import { useMemo } from "react";

import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { TableExport } from "@/shared/ui/table-export";

import type { Service } from "../model/service";

interface ServicesTableProps {
  services: readonly Service[];
}

const STATUS_COLORS = {
  inDevelopment: "secondary",
  planned: "default",
} as const;

export const ServicesTable = ({ services }: ServicesTableProps) => {
  const t = useTranslations("services");

  const fields = useMemo(
    () => [
      {
        field: "role",
        header: t("columns.role"),
        value: ({ id }: Service) => t(`roles.${id}`),
      },
      {
        field: "name",
        header: t("columns.name"),
        value: ({ name }: Service) => name ?? t("undefined"),
      },
      {
        field: "technology",
        header: t("columns.technology"),
        value: ({ technology }: Service) => technology ?? t("undefined"),
      },
      {
        field: "status",
        header: t("columns.status"),
        value: ({ status }: Service) => t(`status.${status}`),
      },
    ],
    [t]
  );

  const columns = useMemo<DataTableColumn<Service>[]>(
    () =>
      fields.map(({ field, header, value }) => ({
        field,
        headerName: header,
        flex: 1,
        minWidth: 200,
        valueGetter: (_value, row) => value(row),
        ...(field === "status" && {
          renderCell: ({ row, value: label }) => (
            <Chip
              size="small"
              label={label}
              color={STATUS_COLORS[row.status]}
              variant={row.status === "planned" ? "outlined" : "filled"}
            />
          ),
        }),
      })),
    [fields]
  );

  return (
    <DataTable
      label={t("title")}
      rows={services}
      columns={columns}
      checkboxSelection
      actions={<TableExport fileName={t("title")} columns={fields} />}
    />
  );
};
