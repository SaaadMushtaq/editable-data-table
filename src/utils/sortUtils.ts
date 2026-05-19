import { COLUMN_MAP } from "../constants/columns";
import type { Row, SortDirection, SortEntry } from "../types";

export function multiSort(data: Row[], sortConfig: SortEntry[]): Row[] {
  if (!sortConfig.length) return data;

  return [...data].sort((a, b) => {
    for (const { id, direction } of sortConfig) {
      const col = COLUMN_MAP[id];
      const aVal = a[id];
      const bVal = b[id];
      let cmp;

      if (col?.type === "numeric") {
        cmp = (Number(aVal) || 0) - (Number(bVal) || 0);
      } else {
        cmp = String(aVal ?? "").localeCompare(String(bVal ?? ""), undefined, {
          sensitivity: "base",
        });
      }

      if (cmp !== 0) return direction === "asc" ? cmp : -cmp;
    }
    return 0;
  });
}

export function toggleSort(
  sortConfig: SortEntry[],
  columnId: keyof Row,
  isMulti: boolean,
): SortEntry[] {
  const existing = sortConfig.find((s) => s.id === columnId);

  if (isMulti) {
    if (!existing)
      return [
        ...sortConfig,
        { id: columnId, direction: "asc" as SortDirection },
      ];
    if (existing.direction === "asc")
      return sortConfig.map((s) =>
        s.id === columnId ? { ...s, direction: "desc" as SortDirection } : s,
      );
    return sortConfig.filter((s) => s.id !== columnId);
  }

  if (!existing) return [{ id: columnId, direction: "asc" }];
  if (existing.direction === "asc")
    return [{ id: columnId, direction: "desc" }];
  return [];
}
