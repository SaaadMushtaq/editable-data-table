import type { ColumnDef } from "../types";

export const COLUMNS: ColumnDef[] = [
  {
    id: "id",
    label: "ID",
    type: "numeric",
    width: 80,
    editable: false,
    sortable: true,
    filterable: true,
  },
  {
    id: "name",
    label: "Full Name",
    type: "text",
    width: 180,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "email",
    label: "Email",
    type: "text",
    width: 220,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "department",
    label: "Department",
    type: "text",
    width: 150,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "role",
    label: "Role",
    type: "text",
    width: 150,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "salary",
    label: "Salary ($)",
    type: "numeric",
    width: 130,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "age",
    label: "Age",
    type: "numeric",
    width: 80,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "country",
    label: "Country",
    type: "text",
    width: 130,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "joinDate",
    label: "Join Date",
    type: "text",
    width: 130,
    editable: true,
    sortable: true,
    filterable: true,
  },
  {
    id: "status",
    label: "Status",
    type: "text",
    width: 110,
    editable: true,
    sortable: true,
    filterable: true,
  },
];

export const COLUMN_MAP = Object.fromEntries(
  COLUMNS.map((c) => [c.id, c]),
) as Record<string, ColumnDef>;

export const ROW_HEIGHT = 52;
export const VIRTUAL_THRESHOLD = 100;
export const PAGE_SIZE_OPTIONS = [25, 50, 100, 200, 300, 400, 500] as const;
export const DEFAULT_PAGE_SIZE = 50;
