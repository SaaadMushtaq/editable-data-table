import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  DirtyRowIds,
  DraftMap,
  Filters,
  Row,
  SnapshotMap,
  SortEntry,
} from "../types";
import { generateRows } from "../utils/generateData";
import { DEFAULT_PAGE_SIZE } from "../constants/columns";

interface TableState {
  rows: Row[];
  drafts: DraftMap;
  undoSnapshots: SnapshotMap;
  sortConfig: SortEntry[];
  filters: Filters;
  page: number;
  pageSize: number;
  editingRowId: number | null;
  dirtyRowIds: DirtyRowIds;
}

const initialState: TableState = {
  rows: generateRows(10_100),
  drafts: {},
  undoSnapshots: {},
  sortConfig: [],
  filters: {},
  page: 0,
  pageSize: DEFAULT_PAGE_SIZE,
  editingRowId: null,
  dirtyRowIds: {},
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    startEdit(state, { payload: rowId }: PayloadAction<number>) {
      state.editingRowId = rowId;
      const row = state.rows.find((r) => r.id === rowId);
      if (row && !state.undoSnapshots[rowId]) {
        state.undoSnapshots[rowId] = { ...row };
      }
      if (!state.drafts[rowId]) {
        state.drafts[rowId] = {};
      }
    },

    updateDraft(
      state,
      {
        payload,
      }: PayloadAction<{ rowId: number; colId: keyof Row; value: string }>,
    ) {
      const { rowId, colId, value } = payload;
      if (!state.drafts[rowId]) state.drafts[rowId] = {};
      state.drafts[rowId][colId] = value;
      state.dirtyRowIds[rowId] = true;
    },

    saveRow(state, { payload: rowId }: PayloadAction<number>) {
      const draft = state.drafts[rowId];
      if (!draft) return;

      const idx = state.rows.findIndex((r) => r.id === rowId);
      if (idx !== -1) {
        const original = state.rows[idx];
        let changed = false;
        const updated = { ...original } as Row;
        (Object.keys(draft) as (keyof Row)[]).forEach((key) => {
          const rawVal = draft[key] as string;
          let newValue: unknown = rawVal;
          if (key === "salary" || key === "age") {
            newValue = Number(rawVal) || 0;
          }
          if (original[key] !== newValue) {
            changed = true;
          }
          (updated as Record<keyof Row, unknown>)[key] = newValue;
        });
        if (changed) {
          state.rows[idx] = updated;
        }
      }

      delete state.drafts[rowId];
      state.editingRowId = null;
    },

    cancelEdit(state, { payload: rowId }: PayloadAction<number>) {
      delete state.drafts[rowId];
      state.editingRowId = null;
    },

    undoRow(state, { payload: rowId }: PayloadAction<number>) {
      const snapshot = state.undoSnapshots[rowId];
      if (!snapshot) return;

      const idx = state.rows.findIndex((r) => r.id === rowId);
      if (idx !== -1) state.rows[idx] = { ...snapshot };

      delete state.drafts[rowId];
      delete state.undoSnapshots[rowId];
      delete state.dirtyRowIds[rowId];
      state.editingRowId = null;
    },

    setSortConfig(state, { payload }: PayloadAction<SortEntry[]>) {
      state.sortConfig = payload;
      state.page = 0;
    },

    setFilter(
      state,
      { payload }: PayloadAction<{ colId: keyof Row; value: string }>,
    ) {
      const { colId, value } = payload;
      if (value === "") {
        delete state.filters[colId];
      } else {
        state.filters[colId] = value;
      }
      state.page = 0;
    },

    clearFilters(state) {
      state.filters = {};
      state.page = 0;
    },

    setPage(state, { payload }: PayloadAction<number>) {
      state.page = payload;
    },

    setPageSize(state, { payload }: PayloadAction<number>) {
      state.pageSize = payload;
      state.page = 0;
    },
  },
});

export const {
  startEdit,
  updateDraft,
  saveRow,
  cancelEdit,
  undoRow,
  setSortConfig,
  setFilter,
  clearFilters,
  setPage,
  setPageSize,
} = tableSlice.actions;

export type { TableState };
export default tableSlice.reducer;
