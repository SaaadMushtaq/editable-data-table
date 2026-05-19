import type { ListChildComponentProps } from "react-window";
import type { RowDraft, RowStatus, VirtualItemData } from "../../types";
import { memo, useCallback, useMemo } from "react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import {
  cancelEdit,
  saveRow,
  startEdit,
  undoRow,
} from "../../store/tableSlice";
import { COLUMNS } from "../../constants/columns";
import { alpha, Box, Chip, IconButton, Tooltip } from "@mui/material";
import EditableCell from "./EditableCell";
import { Cancel, Edit, Save, Undo } from "@mui/icons-material";
import { validateDraft } from "../../utils/validation";

const TOTAL_WIDTH = COLUMNS.reduce((sum, col) => sum + col.width, 0) + 140;

const STATUS_COLORS: Record<
  RowStatus,
  "success" | "default" | "warning" | "error"
> = {
  Active: "success",
  Inactive: "default",
  "On Leave": "warning",
  Probation: "error",
};

const actionBoxSx = {
  p: "4px 8px",
  display: "flex",
  gap: 0.5,
  alignItems: "center",
  flexShrink: 0,
} as const;

const iconBtnSx = { borderRadius: "8px" } as const;

const chipSx = {
  fontWeight: 600,
  fontSize: "0.7rem",
  borderRadius: "6px",
} as const;

const VirtualRow = memo<ListChildComponentProps<VirtualItemData>>(
  ({ index, style, data }) => {
    const dispatch = useAppDispatch();
    const { pageRows, drafts, dirtyRowIds, editingRowId } = data;
    const row = pageRows[index];

    const isEditing = editingRowId === row?.id;
    const isDirty = !!dirtyRowIds[row?.id];

    const handleStartEdit = useCallback(
      () => row && dispatch(startEdit(row.id)),
      [dispatch, row],
    );

    const handleSave = useCallback(() => {
      if (!row) return;
      const draft = drafts[row.id] ?? {};
      const errors = validateDraft(row, draft);
      if (Object.keys(errors).length > 0) {
        return;
      }
      dispatch(saveRow(row.id));
    }, [dispatch, row, drafts]);

    const handleCancel = useCallback(
      () => row && dispatch(cancelEdit(row.id)),
      [dispatch, row],
    );
    const handleUndo = useCallback(
      () => row && dispatch(undoRow(row.id)),
      [dispatch, row],
    );

    const rowSx = useMemo(
      () => ({
        display: "flex",
        width: TOTAL_WIDTH,
        borderBottom: "1px solid #f3f4f6",
        backgroundColor: isEditing
          ? alpha("#4f46e5", 0.08)
          : isDirty
            ? alpha("#f59e0b", 0.08)
            : "transparent",
        transition: "background-color 0.2s ease",
        "&:hover": {
          backgroundColor: isEditing
            ? alpha("#4f46e5", 0.08)
            : alpha("#4f46e5", 0.04),
        },
        alignItems: "center",
      }),
      [isEditing, isDirty],
    );

    if (!row) return null;

    return (
      <Box style={style} sx={rowSx}>
        {COLUMNS.map((col) => (
          <Box
            key={col.id}
            sx={{
              width: col.width,
              minWidth: col.width,
              maxWidth: col.width,
              p: isEditing ? "4px" : "6px 8px",
              overflow: "hidden",
              fontSize: "0.8125rem",
              display: "flex",
              alignItems: "center",
              alignSelf: "stretch",
              borderRight: "1px solid #f3f4f6",
            }}
          >
            {col.id === "status" && !isEditing ? (
              <Chip
                label={row.status}
                color={STATUS_COLORS[row.status]}
                size="small"
                variant="outlined"
                sx={chipSx}
              />
            ) : (
              <EditableCell
                row={row}
                column={col}
                isEditing={isEditing}
                draftValue={drafts[row.id]?.[col.id as keyof RowDraft]}
                forceValidate={isEditing}
              />
            )}
          </Box>
        ))}

        <Box sx={actionBoxSx}>
          {isEditing ? (
            <>
              <Tooltip title="Save">
                <IconButton
                  size="small"
                  color="success"
                  onClick={handleSave}
                  aria-label="Save row"
                  sx={iconBtnSx}
                >
                  <Save fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Cancel">
                <IconButton
                  size="small"
                  color="error"
                  onClick={handleCancel}
                  aria-label="Cancel edit"
                  sx={iconBtnSx}
                >
                  <Cancel fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          ) : (
            <>
              <Tooltip title="Edit row">
                <IconButton
                  size="small"
                  color="primary"
                  onClick={handleStartEdit}
                  aria-label="Edit row"
                  sx={iconBtnSx}
                >
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
              {isDirty && (
                <Tooltip title="Undo changes">
                  <IconButton
                    size="small"
                    color="warning"
                    onClick={handleUndo}
                    aria-label="Undo changes"
                    sx={iconBtnSx}
                  >
                    <Undo fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            </>
          )}
        </Box>
      </Box>
    );
  },
);

export default VirtualRow;
