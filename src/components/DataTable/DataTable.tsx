import { type FC, useMemo, useRef, useState } from "react";
import { Paper, Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { FixedSizeList } from "react-window";
import { useResizeObserver } from "@react-hookz/web";
import Pagination from "./Pagination";
import TableToolbar from "./TableToolbar";
import SortPanel from "./SortPanel";
import type { VirtualItemData } from "../../types";
import { COLUMNS, ROW_HEIGHT } from "../../constants/columns";
import { useTableData } from "../../hooks/useTableData";
import { useAppSelector } from "../../hooks/useAppDispatch";
import VirtualTableHeader from "./VirtualTableHeader";
import VirtualRow from "./VirtualRow";

const MotionPaper = motion.create(Paper);

const TOTAL_WIDTH = COLUMNS.reduce((sum, col) => sum + col.width, 0) + 140;

const DataTable: FC = () => {
  const { pageRows, totalPages, allFilteredRows } = useTableData();
  const { drafts, dirtyRowIds, editingRowId } = useAppSelector((s) => s.table);

  const outerRef = useRef<HTMLDivElement>(null);
  const [listHeight, setListHeight] = useState(0);

  useResizeObserver(outerRef, (entry) => {
    setListHeight(Math.max(0, entry.contentRect.height - ROW_HEIGHT));
  });

  const itemData: VirtualItemData = useMemo(
    () => ({
      pageRows,
      drafts,
      dirtyRowIds,
      editingRowId,
    }),
    [pageRows, drafts, dirtyRowIds, editingRowId],
  );

  return (
    <MotionPaper
      elevation={2}
      sx={{
        borderRadius: "12px",
        overflow: "hidden",
        height: "calc(100vh - 160px)",
        minHeight: 400,
        display: "flex",
        flexDirection: "column",
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.8) 100%)",
        backdropFilter: "blur(8px)",
        border: "1px solid",
        borderColor: "rgba(71, 85, 105, 0.08)",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <TableToolbar
        totalCount={10_100}
        filteredCount={allFilteredRows.length}
        allFilteredRows={allFilteredRows}
      />

      <SortPanel />

      <Box ref={outerRef} sx={{ flex: 1, minHeight: 0, overflow: "auto" }}>
        <Box sx={{ minWidth: TOTAL_WIDTH }}>
          <VirtualTableHeader />

          {pageRows.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 8, width: TOTAL_WIDTH }}>
              <Typography color="text.secondary">
                No results match your filters.
              </Typography>
            </Box>
          ) : listHeight > 0 ? (
            <FixedSizeList<VirtualItemData>
              height={listHeight}
              width={TOTAL_WIDTH}
              itemCount={pageRows.length}
              itemSize={ROW_HEIGHT}
              itemData={itemData}
              overscanCount={2}
            >
              {VirtualRow}
            </FixedSizeList>
          ) : null}
        </Box>
      </Box>

      <Pagination totalCount={allFilteredRows.length} totalPages={totalPages} />
    </MotionPaper>
  );
};

export default DataTable;
