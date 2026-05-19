import { useMemo, useState, type FC } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Typography,
  Chip,
  FormHelperText,
  Box,
  Select,
  MenuItem,
} from "@mui/material";
import DatePicker from "react-datepicker";
import {
  DEPARTMENTS,
  ROLES,
  COUNTRIES,
  STATUSES,
} from "../../constants/dropdownOptions";
import { Close, FilterAlt, FilterAltOff } from "@mui/icons-material";
import { motion } from "framer-motion";
import type { ColumnDef, Row } from "../../types";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import { setFilter } from "../../store/tableSlice";
import "react-datepicker/dist/react-datepicker.css";

interface FilterDialogProps {
  open: boolean;
  onClose: () => void;
  columns: ColumnDef[];
}

const MotionStack = motion.create(Stack);
const MotionBox = motion.create(Box);

const FilterDialog: FC<FilterDialogProps> = ({ open, onClose, columns }) => {
  const dispatch = useAppDispatch();
  const reduxFilters = useAppSelector((s) => s.table.filters);
  const [localFilters, setLocalFilters] = useState<Record<string, string>>({});

  const { textColumns, numericColumns } = useMemo(() => {
    const text = columns.filter((col) => col.filterable && col.type === "text");
    const numeric = columns.filter(
      (col) => col.filterable && col.type === "numeric",
    );
    return { textColumns: text, numericColumns: numeric };
  }, [columns]);

  const activeFilterCount = Object.values(localFilters).filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  const handleFilterChange = (colId: string, value: string) => {
    setLocalFilters((prev) => ({ ...prev, [colId]: value }));
  };

  const handleClearAll = () => {
    setLocalFilters({});
  };

  const handleApply = () => {
    Object.entries(localFilters).forEach(([colId, value]) => {
      dispatch(setFilter({ colId: colId as keyof Row, value }));
    });
    Object.keys(reduxFilters).forEach((colId) => {
      if (!localFilters[colId]) {
        dispatch(setFilter({ colId: colId as keyof Row, value: "" }));
      }
    });
    onClose();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onTransitionEnter={() => setLocalFilters(reduxFilters)}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          pb: 2,
          background:
            "linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(79, 70, 229, 0.02) 100%)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{
            display: "flex",
            gap: "6px",
            alignItems: "center",
          }}
        >
          <FilterAlt
            fontSize="small"
            sx={{ color: "#6366f1", fontWeight: 700 }}
          />
          <Typography
            sx={{
              fontWeight: 700,
              color: "#1e293b",
              letterSpacing: "-0.5px",
            }}
          >
            Filter Records
          </Typography>
          {hasActiveFilters && (
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              style={{ marginLeft: "auto" }}
            >
              <Chip
                label={`${activeFilterCount} active`}
                size="small"
                color="primary"
                variant="filled"
                sx={{
                  fontWeight: 700,
                  fontSize: "12px",
                  background:
                    "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
                  boxShadow: "0 2px 8px rgba(99, 102, 241, 0.25)",
                }}
              />
            </motion.div>
          )}
        </motion.div>

        <Close sx={{ fontSize: 16, cursor: "pointer" }} onClick={onClose} />
      </DialogTitle>

      <DialogContent sx={{ pt: 3, pb: 3 }}>
        <MotionStack
          spacing={3}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {textColumns.length > 0 && (
            <MotionBox variants={itemVariants}>
              <Typography
                variant="subtitle2"
                sx={{
                  my: 2,
                  fontWeight: 700,
                  color: "#334155",
                  letterSpacing: "-0.25px",
                  textTransform: "uppercase",
                  fontSize: "11px",
                }}
              >
                ✦ Text Filters
              </Typography>
              <Stack spacing={2}>
                {textColumns.map((col) => {
                  let options: string[] | null = null;
                  if (col.id === "department") options = [...DEPARTMENTS];
                  if (col.id === "role") options = [...ROLES];
                  if (col.id === "country") options = [...COUNTRIES];
                  if (col.id === "status") options = [...STATUSES];
                  if (options) {
                    return (
                      <motion.div key={col.id} variants={itemVariants}>
                        <Select
                          label={col.label}
                          displayEmpty
                          variant="outlined"
                          size="small"
                          fullWidth
                          value={localFilters[col.id] ?? ""}
                          onChange={(e) =>
                            handleFilterChange(col.id, e.target.value)
                          }
                          sx={{
                            backgroundColor: "rgba(248, 250, 252, 0.5)",
                            borderRadius: "8px",
                            fontSize: 14,
                            height: 40,
                          }}
                          inputProps={{
                            "aria-label": `Filter by ${col.label}`,
                          }}
                        >
                          <MenuItem value="">
                            <em>All</em>
                          </MenuItem>
                          {options.map((opt) => (
                            <MenuItem
                              key={opt}
                              value={opt}
                              sx={{ fontSize: 14 }}
                            >
                              {opt}
                            </MenuItem>
                          ))}
                        </Select>
                      </motion.div>
                    );
                  }
                  if (col.id === "joinDate") {
                    return (
                      <motion.div key={col.id} variants={itemVariants}>
                        <Box sx={{ width: "100%" }}>
                          <DatePicker
                            selected={
                              localFilters[col.id]
                                ? new Date(localFilters[col.id])
                                : null
                            }
                            onChange={(date: Date | null) =>
                              handleFilterChange(
                                col.id,
                                date ? date.toISOString().slice(0, 10) : "",
                              )
                            }
                            dateFormat="yyyy-MM-dd"
                            customInput={
                              <TextField
                                label={col.label}
                                variant="outlined"
                                size="small"
                                fullWidth
                                sx={{
                                  "& .MuiOutlinedInput-root": {
                                    backgroundColor: "rgba(248, 250, 252, 0.5)",
                                    borderRadius: "8px",
                                    fontSize: 14,
                                    height: 40,
                                    width: "100%",
                                  },
                                  "& .MuiOutlinedInput-notchedOutline": {
                                    borderColor: "rgba(71, 85, 105, 0.15)",
                                  },
                                }}
                                inputProps={{
                                  "aria-label": `Filter by ${col.label}`,
                                  style: {
                                    padding: "4px 8px",
                                    fontSize: 14,
                                    width: "100%",
                                  },
                                }}
                              />
                            }
                            wrapperClassName="date-picker-wrapper full-width"
                            popperPlacement="bottom"
                          />
                        </Box>
                      </motion.div>
                    );
                  }
                  // Default text field
                  return (
                    <motion.div key={col.id} variants={itemVariants}>
                      <TextField
                        label={col.label}
                        placeholder={`Search by ${col.label}...`}
                        variant="outlined"
                        size="small"
                        fullWidth
                        value={localFilters[col.id] ?? ""}
                        onChange={(e) =>
                          handleFilterChange(col.id, e.target.value)
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            borderRadius: "8px",
                            backgroundColor: "rgba(248, 250, 252, 0.5)",
                            fontSize: 14,
                            height: 40,
                            "&:hover": {
                              backgroundColor: "rgba(248, 250, 252, 0.8)",
                              borderColor: "rgba(99, 102, 241, 0.3)",
                            },
                            "&.Mui-focused": {
                              backgroundColor: "#ffffff",
                              boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
                            },
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "rgba(71, 85, 105, 0.15)",
                          },
                        }}
                        inputProps={{ style: { fontSize: 14, height: 40 } }}
                      />
                    </motion.div>
                  );
                })}
              </Stack>
            </MotionBox>
          )}

          {numericColumns.length > 0 && (
            <MotionBox variants={itemVariants}>
              <Typography
                variant="subtitle2"
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  color: "#334155",
                  letterSpacing: "-0.25px",
                  textTransform: "uppercase",
                  fontSize: "11px",
                }}
              >
                ✦ Numeric Filters
              </Typography>
              <Stack spacing={2}>
                {numericColumns.map((col) => (
                  <motion.div key={col.id} variants={itemVariants}>
                    <Box>
                      <TextField
                        label={col.label}
                        placeholder="e.g. 50000-80000"
                        variant="outlined"
                        size="small"
                        fullWidth
                        value={localFilters[col.id] ?? ""}
                        onChange={(e) =>
                          handleFilterChange(col.id, e.target.value)
                        }
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                            borderRadius: "8px",
                            backgroundColor: "rgba(248, 250, 252, 0.5)",
                            "&:hover": {
                              backgroundColor: "rgba(248, 250, 252, 0.8)",
                              borderColor: "rgba(99, 102, 241, 0.3)",
                            },
                            "&.Mui-focused": {
                              backgroundColor: "#ffffff",
                              boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
                            },
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            borderColor: "rgba(71, 85, 105, 0.15)",
                          },
                        }}
                      />
                      <FormHelperText sx={{ mt: 0.5, color: "#64748b" }}>
                        Enter a number or a range like 30000-60000
                      </FormHelperText>
                    </Box>
                  </motion.div>
                ))}
              </Stack>
            </MotionBox>
          )}
        </MotionStack>
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          gap: 1,
          borderTop: "1px solid",
          borderColor: "divider",
          backgroundColor: "rgba(248, 250, 252, 0.3)",
        }}
      >
        <Button
          variant="text"
          color="error"
          startIcon={<FilterAltOff />}
          onClick={handleClearAll}
          disabled={!hasActiveFilters}
          sx={{
            fontWeight: 600,
            letterSpacing: "-0.25px",
            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:not(:disabled):hover": {
              backgroundColor: "rgba(239, 68, 68, 0.08)",
            },
          }}
        >
          Clear All
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={handleApply}
          sx={{
            fontWeight: 600,
            letterSpacing: "-0.25px",
            background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
            boxShadow: "0 2px 8px rgba(99, 102, 241, 0.2)",
            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(99, 102, 241, 0.3)",
              transform: "translateY(-1px)",
            },
          }}
        >
          Apply & Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FilterDialog;
