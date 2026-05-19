import { COLUMN_MAP } from "../constants/columns";
import type { Filters, Row } from "../types";

const RANGE_RE = /^(\d+\.?\d*)\s*-\s*(\d+\.?\d*)$/;

export function applyFilters(data: Row[], filters: Filters): Row[] {
  const active = Object.entries(filters).filter(
    (entry): entry is [keyof Row, string] => entry[1] !== "",
  );
  if (!active.length) return data;

  return data.filter((row) =>
    active.every(([colId, filterVal]) => {
      const col = COLUMN_MAP[colId];
      const cellVal = row[colId];

      if (col?.type === "numeric") {
        const trimmed = filterVal.trim();
        const rangeMatch = trimmed.match(RANGE_RE);
        if (rangeMatch) {
          const lo = Number(rangeMatch[1]);
          const hi = Number(rangeMatch[2]);
          const num = Number(cellVal);
          return num >= lo && num <= hi;
        }
        return String(cellVal).startsWith(trimmed);
      }

      return String(cellVal ?? "")
        .toLowerCase()
        .includes(filterVal.toLowerCase());
    }),
  );
}
