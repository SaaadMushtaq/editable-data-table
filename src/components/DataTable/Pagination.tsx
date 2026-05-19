import type { FC } from "react";
import {
  Box,
  Typography,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Divider,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import { motion } from "framer-motion";
import {
  FirstPage,
  LastPage,
  NavigateBefore,
  NavigateNext,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import { setPage, setPageSize } from "../../store/tableSlice";
import { PAGE_SIZE_OPTIONS } from "../../constants/columns";

interface Props {
  totalCount: number;
  totalPages: number;
}

const Pagination: FC<Props> = ({ totalCount, totalPages }) => {
  const dispatch = useAppDispatch();
  const { page, pageSize } = useAppSelector((s) => s.table);

  const from = totalCount === 0 ? 0 : page * pageSize + 1;
  const to = Math.min((page + 1) * pageSize, totalCount);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 2,
        px: 3,
        py: 1.5,
        borderTop: "1px solid",
        borderColor: "divider",
        background: () =>
          `linear-gradient(90deg, ${alpha("#6366f1", 0.07)} 0%, ${alpha("#06b6d4", 0.07)} 100%)`,
        borderRadius: "0 0 16px 16px",
        minHeight: 56,
        flexWrap: "wrap",
      }}
    >
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontWeight: 600, fontSize: "1rem", letterSpacing: 0.1 }}
      >
        Rows per page:
      </Typography>

      <Select
        value={pageSize}
        onChange={(e) => dispatch(setPageSize(Number(e.target.value)))}
        size="small"
        variant="outlined"
        sx={{
          mr: 1,
          minWidth: 70,
          borderRadius: 2,
          fontWeight: 600,
          fontSize: "0.95rem",
          "& .MuiOutlinedInput-root": {
            borderColor: alpha("#475569", 0.15),
            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              borderColor: alpha("#6366f1", 0.3),
            },
            "&.Mui-focused": {
              boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.1)",
            },
          },
        }}
      >
        {PAGE_SIZE_OPTIONS.map((s) => (
          <MenuItem key={s} value={s}>
            {s}
          </MenuItem>
        ))}
      </Select>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ fontWeight: 600, mr: 1, fontSize: "1rem" }}
      >
        {from}–{to} of {totalCount.toLocaleString()}
      </Typography>

      <Divider orientation="vertical" flexItem />

      {(
        [
          {
            title: "First page",
            Icon: FirstPage,
            action: () => dispatch(setPage(0)),
            disabled: page === 0,
          },
          {
            title: "Previous page",
            Icon: NavigateBefore,
            action: () => dispatch(setPage(page - 1)),
            disabled: page === 0,
          },
          {
            title: "Next page",
            Icon: NavigateNext,
            action: () => dispatch(setPage(page + 1)),
            disabled: page >= totalPages - 1,
          },
          {
            title: "Last page",
            Icon: LastPage,
            action: () => dispatch(setPage(totalPages - 1)),
            disabled: page >= totalPages - 1,
          },
        ] as const
      ).map(({ title, Icon, action, disabled }) => (
        <Tooltip key={title} title={title}>
          <motion.div
            whileHover={!disabled ? { scale: 1.1 } : {}}
            whileTap={!disabled ? { scale: 0.95 } : {}}
          >
            <span>
              <IconButton
                size="small"
                onClick={action}
                disabled={disabled}
                aria-label={title}
                sx={{
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  color: disabled ? "text.disabled" : "#4f46e5",
                  backgroundColor: disabled
                    ? "transparent"
                    : alpha("#6366f1", 0.07),
                  borderRadius: 2,
                  boxShadow: "none",
                  "&:not(:disabled):hover": {
                    color: "#3730a3",
                    backgroundColor: alpha("#6366f1", 0.15),
                  },
                }}
              >
                <Icon fontSize="small" />
              </IconButton>
            </span>
          </motion.div>
        </Tooltip>
      ))}
    </Box>
  );
};

export default Pagination;
