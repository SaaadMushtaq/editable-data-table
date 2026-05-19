import {
  memo,
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FocusEvent,
} from "react";
import {
  TextField,
  Typography,
  Box,
  Select,
  MenuItem,
  Tooltip,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  DEPARTMENTS,
  ROLES,
  COUNTRIES,
  STATUSES,
} from "../../constants/dropdownOptions";
import type { ColumnDef, Row } from "../../types";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { updateDraft } from "../../store/tableSlice";
import { validate } from "../../utils/validation";

interface Props {
  row: Row;
  column: ColumnDef;
  isEditing: boolean;
  draftValue?: string;
  forceValidate?: boolean;
}

const ERROR_COLOR = "#ef4444";
const ERROR_BORDER = `1px solid ${ERROR_COLOR}`;

function getInputSx(hasError: boolean) {
  return {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#fff",
      borderRadius: 2,
      fontWeight: 500,
      fontSize: "0.95rem",
      "& .MuiOutlinedInput-notchedOutline": {
        ...(hasError
          ? { border: ERROR_BORDER }
          : { borderColor: alpha("#6366f1", 0.15) }),
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        ...(hasError
          ? { border: ERROR_BORDER }
          : { borderColor: alpha("#6366f1", 0.3) }),
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        ...(hasError
          ? {
              border: ERROR_BORDER,
              boxShadow: `0 0 0 2px ${alpha(ERROR_COLOR, 0.15)}`,
            }
          : { borderColor: alpha("#6366f1", 0.5) }),
      },
    },
  };
}

function getSelectSx(hasError: boolean) {
  return {
    fontWeight: 500,
    fontSize: "0.95rem",
    borderRadius: 2,
    backgroundColor: "#fff",
    "& .MuiOutlinedInput-notchedOutline": {
      ...(hasError
        ? { border: ERROR_BORDER }
        : { borderColor: alpha("#6366f1", 0.15) }),
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      ...(hasError
        ? { border: ERROR_BORDER }
        : { borderColor: alpha("#6366f1", 0.3) }),
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      ...(hasError
        ? {
            border: ERROR_BORDER,
            boxShadow: `0 0 0 2px ${alpha(ERROR_COLOR, 0.15)}`,
          }
        : { borderColor: alpha("#6366f1", 0.5) }),
    },
  };
}

const inputStyleProps = { style: { padding: "4px 8px", fontSize: 13 } };
const wrapperSx = { px: 0.5, width: "100%" } as const;

const errorTooltipSlotProps = {
  tooltip: {
    sx: {
      backgroundColor: ERROR_COLOR,
      fontSize: "0.75rem",
      fontWeight: 500,
      borderRadius: "6px",
      px: 1.25,
      py: 0.5,
    },
  },
  arrow: { sx: { color: ERROR_COLOR } },
};

const EditableCell = memo<Props>(
  ({ row, column, isEditing, draftValue, forceValidate }) => {
    const dispatch = useAppDispatch();
    const rawValue = row[column.id];
    const displayValue = draftValue !== undefined ? draftValue : rawValue;

    const [error, setError] = useState("");
    const [tooltipOpen, setTooltipOpen] = useState(false);

    useEffect(() => {
      if (forceValidate && isEditing && column.editable) {
        const msg = validate(column.id, String(displayValue ?? ""));
        setError(msg);
      }
    }, [forceValidate, isEditing, column.editable, column.id, displayValue]);

    useEffect(() => {
      if (!isEditing) {
        setError("");
        setTooltipOpen(false);
      }
    }, [isEditing]);

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        dispatch(
          updateDraft({
            rowId: row.id,
            colId: column.id,
            value: e.target.value,
          }),
        );
        if (error) setError("");
      },
      [dispatch, row.id, column.id, error],
    );

    const handleBlur = useCallback(
      (value: string) => {
        const msg = validate(column.id, value);
        setError(msg);
        if (!msg) setTooltipOpen(false);
      },
      [column.id],
    );

    if (!isEditing || !column.editable) {
      const formatted =
        column.id === "salary" && typeof rawValue === "number"
          ? `$${Number(rawValue).toLocaleString()}`
          : String(displayValue ?? "");

      return (
        <Typography
          variant="body2"
          noWrap
          title={formatted}
          sx={{
            px: 1,
            fontVariantNumeric:
              column.type === "numeric" ? "tabular-nums" : undefined,
            color:
              column.type === "numeric" ? "text.secondary" : "text.primary",
            fontWeight: 500,
            fontSize: "0.95rem",
            fontFamily: "inherit",
          }}
        >
          {formatted}
        </Typography>
      );
    }

    if (["department", "role", "country", "status"].includes(column.id)) {
      let options: string[] = [];
      if (column.id === "department") options = [...DEPARTMENTS];
      if (column.id === "role") options = [...ROLES];
      if (column.id === "country") options = COUNTRIES;
      if (column.id === "status") options = STATUSES;

      return (
        <Box sx={wrapperSx}>
          <Tooltip
            title={error}
            open={!!error && tooltipOpen}
            arrow
            placement="top"
            slotProps={errorTooltipSlotProps}
          >
            <Select
              variant="outlined"
              size="small"
              fullWidth
              value={displayValue ?? ""}
              onChange={(e) =>
                handleChange({
                  target: { value: e.target.value as string },
                } as ChangeEvent<HTMLInputElement>)
              }
              onBlur={() => handleBlur(String(displayValue ?? ""))}
              onMouseEnter={() => error && setTooltipOpen(true)}
              onMouseLeave={() => setTooltipOpen(false)}
              displayEmpty
              inputProps={{ "aria-label": `Edit ${column.label}` }}
              sx={getSelectSx(!!error)}
            >
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
              {options.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {opt}
                </MenuItem>
              ))}
            </Select>
          </Tooltip>
        </Box>
      );
    }

    if (column.id === "joinDate") {
      return (
        <Box sx={wrapperSx}>
          <Tooltip
            title={error}
            open={!!error && tooltipOpen}
            arrow
            placement="top"
            slotProps={errorTooltipSlotProps}
          >
            <Box
              onMouseEnter={() => error && setTooltipOpen(true)}
              onMouseLeave={() => setTooltipOpen(false)}
            >
              <DatePicker
                selected={
                  displayValue ? new Date(displayValue as string) : null
                }
                onChange={(date: Date | null) => {
                  const value = date ? date.toISOString().slice(0, 10) : "";
                  handleChange({
                    target: { value },
                  } as ChangeEvent<HTMLInputElement>);
                  setError(validate(column.id, value));
                }}
                onBlur={() => handleBlur(String(displayValue ?? ""))}
                dateFormat="yyyy-MM-dd"
                customInput={
                  <TextField
                    variant="outlined"
                    size="small"
                    fullWidth
                    inputProps={{
                      "aria-label": `Edit ${column.label}`,
                      ...inputStyleProps,
                    }}
                    sx={getInputSx(!!error)}
                  />
                }
                wrapperClassName="date-picker-wrapper"
                popperPlacement="bottom"
              />
            </Box>
          </Tooltip>
        </Box>
      );
    }

    return (
      <Box sx={wrapperSx}>
        <Tooltip
          title={error}
          open={!!error && tooltipOpen}
          arrow
          placement="top"
          slotProps={errorTooltipSlotProps}
        >
          <TextField
            variant="outlined"
            size="small"
            fullWidth
            value={displayValue ?? ""}
            onChange={handleChange}
            onBlur={(e: FocusEvent<HTMLInputElement>) =>
              handleBlur(e.target.value)
            }
            onMouseEnter={() => error && setTooltipOpen(true)}
            onMouseLeave={() => setTooltipOpen(false)}
            type={
              column.id === "email"
                ? "email"
                : column.id === "age" || column.id === "salary"
                  ? "number"
                  : "text"
            }
            inputProps={{
              "aria-label": `Edit ${column.label}`,
              inputMode: column.type === "numeric" ? "numeric" : "text",
              ...inputStyleProps,
            }}
            sx={getInputSx(!!error)}
          />
        </Tooltip>
      </Box>
    );
  },
);

export default EditableCell;
