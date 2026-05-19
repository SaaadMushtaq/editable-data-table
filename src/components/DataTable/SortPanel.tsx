import { memo, useCallback, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Select,
  MenuItem,
  Button,
  Collapse,
  Divider,
} from "@mui/material";
import {
  Close,
  ArrowUpward,
  ArrowDownward,
  Add,
  KeyboardArrowUp,
  KeyboardArrowDown,
  SortByAlpha,
  ExpandMore,
  ExpandLess,
  DeleteSweep,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import { setSortConfig } from "../../store/tableSlice";
import { COLUMNS } from "../../constants/columns";
import type { Row, SortDirection } from "../../types";

const sortableColumns = COLUMNS.filter((c) => c.sortable);

const SortPanel = memo(() => {
  const dispatch = useAppDispatch();
  const sortConfig = useAppSelector((s) => s.table.sortConfig);

  const [open, setOpen] = useState(false);
  const [newColumnId, setNewColumnId] = useState<keyof Row | "">("");
  const [newDirection, setNewDirection] = useState<SortDirection>("asc");

  const availableColumns = sortableColumns.filter(
    (c) => !sortConfig.find((s) => s.id === c.id),
  );

  const handleAddSort = useCallback(() => {
    if (!newColumnId) return;

    dispatch(
      setSortConfig([
        ...sortConfig,
        {
          id: newColumnId,
          direction: newDirection,
        },
      ]),
    );

    setNewColumnId("");
    setNewDirection("asc");
  }, [dispatch, sortConfig, newColumnId, newDirection]);

  const handleRemove = useCallback(
    (columnId: string) => {
      dispatch(setSortConfig(sortConfig.filter((s) => s.id !== columnId)));
    },
    [dispatch, sortConfig],
  );

  const handleToggleDirection = useCallback(
    (columnId: string) => {
      dispatch(
        setSortConfig(
          sortConfig.map((s) =>
            s.id === columnId
              ? {
                  ...s,
                  direction:
                    s.direction === "asc" ? "desc" : ("asc" as SortDirection),
                }
              : s,
          ),
        ),
      );
    },
    [dispatch, sortConfig],
  );

  const handleMoveUp = useCallback(
    (index: number) => {
      if (index === 0) return;

      const next = [...sortConfig];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];

      dispatch(setSortConfig(next));
    },
    [dispatch, sortConfig],
  );

  const handleMoveDown = useCallback(
    (index: number) => {
      if (index === sortConfig.length - 1) return;

      const next = [...sortConfig];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];

      dispatch(setSortConfig(next));
    },
    [dispatch, sortConfig],
  );

  const handleClearAll = useCallback(() => {
    dispatch(setSortConfig([]));
  }, [dispatch]);

  return (
    <Box
      sx={{
        borderBottom: open ? "1px solid #e2e8f0" : "none",
        backgroundColor: "#f8fafc",
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          px: 2,
          py: 0.75,
          display: "flex",
          alignItems: "center",
          gap: 1,
          borderBottom: open ? "1px solid #e2e8f0" : "none",
        }}
      >
        <SortByAlpha sx={{ fontSize: "1rem", color: "#64748b" }} />

        <Typography
          variant="caption"
          sx={{
            fontWeight: 600,
            color: "#64748b",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Multi-Sort
        </Typography>

        {sortConfig.length > 0 && (
          <Box
            sx={{
              bgcolor: "#4f46e5",
              color: "white",
              borderRadius: "10px",
              px: 0.75,
              fontSize: "0.65rem",
              fontWeight: 700,
              lineHeight: "18px",
              minWidth: 18,
              textAlign: "center",
            }}
          >
            {sortConfig.length}
          </Box>
        )}

        <Box sx={{ flex: 1 }} />

        {sortConfig.length > 0 && (
          <Tooltip title="Clear all sorts">
            <IconButton
              size="small"
              onClick={handleClearAll}
              sx={{ color: "#ef4444" }}
            >
              <DeleteSweep fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        <Tooltip title={open ? "Collapse" : "Expand multi-sort panel"}>
          <IconButton
            size="small"
            onClick={() => setOpen((prev) => !prev)}
            sx={{ color: "#64748b" }}
          >
            {open ? (
              <ExpandLess fontSize="small" />
            ) : (
              <ExpandMore fontSize="small" />
            )}
          </IconButton>
        </Tooltip>
      </Box>

      <Collapse in={open}>
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          {sortConfig.length === 0 ? (
            <Typography
              variant="caption"
              sx={{ color: "#94a3b8", fontStyle: "italic" }}
            >
              No multi-sort configured. Use the header to sort by a single
              column, or add columns below.
            </Typography>
          ) : (
            sortConfig.map((sort, index) => {
              const column = sortableColumns.find((c) => c.id === sort.id);

              return (
                <Box
                  key={sort.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 1.5,
                    py: 0.75,
                    borderRadius: "8px",
                    bgcolor: "white",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <Box
                    sx={{
                      bgcolor: "#4f46e5",
                      color: "white",
                      borderRadius: "50%",
                      width: 22,
                      height: 22,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {index + 1}
                  </Box>

                  <Typography variant="body2" sx={{ fontWeight: 600, flex: 1 }}>
                    {column?.label}
                  </Typography>

                  <Tooltip
                    title={`Currently ${
                      sort.direction === "asc" ? "Ascending" : "Descending"
                    } — click to toggle`}
                  >
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleToggleDirection(sort.id)}
                      startIcon={
                        sort.direction === "asc" ? (
                          <ArrowUpward
                            sx={{ fontSize: "0.85rem !important" }}
                          />
                        ) : (
                          <ArrowDownward
                            sx={{ fontSize: "0.85rem !important" }}
                          />
                        )
                      }
                      sx={{
                        textTransform: "none",
                        fontSize: "0.75rem",
                        py: 0.25,
                        px: 1,
                        minWidth: 80,
                        borderColor: "#c7d2fe",
                        color: "#4f46e5",
                        "&:hover": {
                          borderColor: "#4f46e5",
                          bgcolor: "#eef2ff",
                        },
                      }}
                    >
                      {sort.direction === "asc" ? "Asc" : "Desc"}
                    </Button>
                  </Tooltip>

                  <Tooltip title="Move up (higher priority)">
                    <span>
                      <IconButton
                        size="small"
                        onClick={() => handleMoveUp(index)}
                        disabled={index === 0}
                        sx={{ color: "#64748b" }}
                      >
                        <KeyboardArrowUp fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>

                  <Tooltip title="Move down (lower priority)">
                    <span>
                      <IconButton
                        size="small"
                        onClick={() => handleMoveDown(index)}
                        disabled={index === sortConfig.length - 1}
                        sx={{ color: "#64748b" }}
                      >
                        <KeyboardArrowDown fontSize="small" />
                      </IconButton>
                    </span>
                  </Tooltip>

                  <Tooltip title="Remove from sort">
                    <IconButton
                      size="small"
                      onClick={() => handleRemove(sort.id)}
                      sx={{ color: "#ef4444" }}
                    >
                      <Close fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              );
            })
          )}

          {availableColumns.length > 0 && (
            <>
              {sortConfig.length > 0 && <Divider sx={{ my: 0.5 }} />}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <Select
                  size="small"
                  displayEmpty
                  value={newColumnId}
                  onChange={(e) => setNewColumnId(e.target.value as keyof Row)}
                  sx={{
                    flex: 1,
                    fontSize: "0.8125rem",
                    minWidth: 140,
                  }}
                >
                  <MenuItem value="" disabled>
                    <em>Select column…</em>
                  </MenuItem>

                  {availableColumns.map((col) => (
                    <MenuItem key={col.id} value={col.id}>
                      {col.label}
                    </MenuItem>
                  ))}
                </Select>

                <Select
                  size="small"
                  value={newDirection}
                  onChange={(e) =>
                    setNewDirection(e.target.value as SortDirection)
                  }
                  sx={{
                    fontSize: "0.8125rem",
                    minWidth: 90,
                  }}
                >
                  <MenuItem value="asc">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <ArrowUpward sx={{ fontSize: "0.9rem" }} />
                      Asc
                    </Box>
                  </MenuItem>

                  <MenuItem value="desc">
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <ArrowDownward sx={{ fontSize: "0.9rem" }} />
                      Desc
                    </Box>
                  </MenuItem>
                </Select>

                <Button
                  size="small"
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleAddSort}
                  disabled={!newColumnId}
                  sx={{
                    textTransform: "none",
                    bgcolor: "#4f46e5",
                    "&:hover": {
                      bgcolor: "#3730a3",
                    },
                    flexShrink: 0,
                  }}
                >
                  Add Sort
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Collapse>
    </Box>
  );
});

export default SortPanel;
