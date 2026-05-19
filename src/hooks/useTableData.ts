import { useMemo } from "react";
import { useAppSelector } from "./useAppDispatch";
import type { Row } from "../types";
import { applyFilters } from "../utils/filterUtils";
import { multiSort } from "../utils/sortUtils";

export interface TableDataResult {
  pageRows: Row[];
  totalCount: number;
  totalPages: number;
  allFilteredRows: Row[];
}

export function useTableData(): TableDataResult {
  const { rows, sortConfig, filters, page, pageSize } = useAppSelector(
    (s) => s.table,
  );

  const filtered = useMemo(() => applyFilters(rows, filters), [rows, filters]);

  const sorted = useMemo(
    () => multiSort(filtered, sortConfig),
    [filtered, sortConfig],
  );

  const totalCount = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  const pageRows = useMemo(
    () => sorted.slice(page * pageSize, (page + 1) * pageSize),
    [sorted, page, pageSize],
  );

  return { pageRows, totalCount, totalPages, allFilteredRows: sorted };
}
