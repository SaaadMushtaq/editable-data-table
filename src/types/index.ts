export interface Row {
  id: number;
  name: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  age: number;
  country: string;
  joinDate: string;
  status: RowStatus;
}

export type RowStatus = "Active" | "Inactive" | "On Leave" | "Probation";

export type ColumnType = "text" | "numeric";

export interface ColumnDef {
  id: keyof Row;
  label: string;
  type: ColumnType;
  width: number;
  editable: boolean;
  sortable: boolean;
  filterable: boolean;
}

export type SortDirection = "asc" | "desc";

export interface SortEntry {
  id: keyof Row;
  direction: SortDirection;
}

export type Filters = Partial<Record<keyof Row, string>>;

export type RowDraft = Partial<Record<keyof Row, string>>;
export type DraftMap = Record<number, RowDraft>;

export type SnapshotMap = Record<number, Row>;

export type DirtyRowIds = Record<number, true>;

export interface VirtualItemData {
  pageRows: Row[];
  drafts: Record<number, RowDraft>;
  dirtyRowIds: DirtyRowIds;
  editingRowId: number | null;
}
