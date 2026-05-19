import { useState, type FC } from "react";
import { Box, Typography, Chip, Button, Badge } from "@mui/material";
import { FilterAlt } from "@mui/icons-material";
import { motion } from "framer-motion";
import type { Row } from "../../types";
import { useAppSelector } from "../../hooks/useAppDispatch";
import { COLUMNS } from "../../constants/columns";
import ExportButton from "../ExportButton";
import FilterDialog from "./FilterDialog";

interface Props {
  totalCount: number;
  filteredCount: number;
  allFilteredRows: Row[];
}

const MotionBox = motion.create(Box);

const TableToolbar: FC<Props> = ({
  totalCount,
  filteredCount,
  allFilteredRows,
}) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const filters = useAppSelector((s) => s.table.filters);
  const isFiltered = filteredCount < totalCount;
  const activeFilterCount = Object.keys(filters).length;

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
          py: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
          flexWrap: "wrap",
          gap: 2,
          background:
            "linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(248, 250, 252, 0.6) 100%)",
          backdropFilter: "blur(8px)",
        }}
      >
        <MotionBox
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexWrap: "wrap",
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.5px",
            }}
          >
            Employee Records
          </Typography>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.3 }}
          >
            <Chip
              label={
                isFiltered
                  ? `${filteredCount.toLocaleString()} / ${totalCount.toLocaleString()} rows`
                  : `${totalCount.toLocaleString()} rows`
              }
              size="small"
              color={isFiltered ? "primary" : "default"}
              variant="outlined"
              sx={{
                fontWeight: 600,
                backgroundColor: isFiltered
                  ? "rgba(99, 102, 241, 0.08)"
                  : "transparent",
                borderColor: isFiltered
                  ? "rgba(99, 102, 241, 0.3)"
                  : "rgba(71, 85, 105, 0.15)",
              }}
            />
          </motion.div>
        </MotionBox>

        <motion.div
          style={{ display: "flex", gap: "8px" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Badge
            badgeContent={activeFilterCount > 0 ? activeFilterCount : 0}
            color="primary"
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "#6366f1",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "11px",
                boxShadow: "0 2px 4px rgba(99, 102, 241, 0.3)",
              },
            }}
          >
            <Button
              variant="outlined"
              size="small"
              startIcon={<FilterAlt />}
              onClick={() => setFilterOpen(true)}
              sx={{
                borderColor: "rgba(71, 85, 105, 0.2)",
                color: "#475569",
                fontWeight: 600,
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  borderColor: "#6366f1",
                  backgroundColor: "rgba(99, 102, 241, 0.05)",
                  color: "#6366f1",
                },
              }}
            >
              Filters
            </Button>
          </Badge>
          <ExportButton allFilteredRows={allFilteredRows} />
        </motion.div>
      </Box>

      <FilterDialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        columns={COLUMNS}
      />
    </>
  );
};

export default TableToolbar;
