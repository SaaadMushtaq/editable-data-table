import { memo, useCallback, type MouseEvent } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import type { Row } from "../../types";
import { toggleSort } from "../../utils/sortUtils";
import { setSortConfig } from "../../store/tableSlice";
import { COLUMNS, ROW_HEIGHT } from "../../constants/columns";
import { Box, TableSortLabel, Tooltip, Typography } from "@mui/material";

const TOTAL_WIDTH = COLUMNS.reduce((sum, col) => sum + col.width, 0) + 140;

const VirtualTableHeader = memo(() => {
  const dispatch = useAppDispatch();
  const sortConfig = useAppSelector((s) => s.table.sortConfig);

  const handleSort = useCallback(
    (colId: keyof Row, e: MouseEvent) => {
      e.preventDefault();
      dispatch(setSortConfig(toggleSort(sortConfig, colId, false)));
    },
    [dispatch, sortConfig],
  );

  return (
    <Box
      sx={{
        display: "flex",
        width: TOTAL_WIDTH,
        height: ROW_HEIGHT,
        background: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)",
        borderBottom: "2px solid #3730a3",
        flexShrink: 0,
      }}
    >
      {COLUMNS.map((col) => {
        const sortEntry = sortConfig.find((s) => s.id === col.id);
        const sortIndex = sortConfig.findIndex((s) => s.id === col.id);

        return (
          <Box
            key={col.id}
            sx={{
              width: col.width,
              minWidth: col.width,
              maxWidth: col.width,
              px: 1,
              color: "white",
              fontWeight: 600,
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              display: "flex",
              alignItems: "center",
              borderRight: "1px solid rgba(255,255,255,0.1)",
              userSelect: "none",
              cursor: col.sortable ? "pointer" : "default",
              overflow: "hidden",
            }}
          >
            {col.sortable ? (
              <Tooltip title="Click to sort" placement="top" enterDelay={400}>
                <TableSortLabel
                  active={!!sortEntry}
                  direction={sortEntry?.direction ?? "asc"}
                  onClick={(e) => handleSort(col.id as keyof Row, e)}
                  sx={{
                    color: "white !important",
                    "& .MuiTableSortLabel-icon": {
                      color: "white !important",
                      opacity: sortEntry ? 1 : 0.4,
                    },
                  }}
                >
                  {col.label}
                  {sortIndex >= 0 && sortConfig.length > 1 && (
                    <Typography
                      component="sup"
                      variant="caption"
                      sx={{ ml: 0.25, fontSize: 9, lineHeight: 1 }}
                    >
                      {sortIndex + 1}
                    </Typography>
                  )}
                </TableSortLabel>
              </Tooltip>
            ) : (
              <Typography
                variant="body2"
                sx={{ fontWeight: 700, color: "white" }}
              >
                {col.label}
              </Typography>
            )}
          </Box>
        );
      })}

      <Box
        sx={{
          width: 140,
          minWidth: 140,
          maxWidth: 140,
          px: 1,
          color: "white",
          fontWeight: 700,
          fontSize: "0.75rem",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
        }}
      >
        Actions
      </Box>
    </Box>
  );
});

export default VirtualTableHeader;
