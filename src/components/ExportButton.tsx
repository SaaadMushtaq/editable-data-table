import { useState, type FC } from "react";
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { FileDownload, TableChart } from "@mui/icons-material";
import { motion } from "framer-motion";
import type { Row } from "../types";
import { COLUMNS } from "../constants/columns";
import { exportToCSV } from "../utils/exportUtils";

interface Props {
  allFilteredRows: Row[];
}

const ExportButton: FC<Props> = ({ allFilteredRows }) => {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);

  return (
    <>
      <Tooltip title="Export table data">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<FileDownload />}
            onClick={(e) => setAnchor(e.currentTarget)}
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
            Export
          </Button>
        </motion.div>
      </Tooltip>

      <Menu
        anchorEl={anchor}
        open={Boolean(anchor)}
        onClose={() => setAnchor(null)}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        MenuListProps={
          {
            component: motion.div,
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.15 },
          } as {
            component: FC;
            initial: Record<string, unknown>;
            animate: Record<string, unknown>;
            transition: Record<string, unknown>;
          }
        }
      >
        <MenuItem
          onClick={() => {
            exportToCSV(allFilteredRows, COLUMNS);
            setAnchor(null);
          }}
          sx={{
            transition: "all 0.2s",
            "&:hover": {
              backgroundColor: "rgba(99, 102, 241, 0.08)",
            },
          }}
        >
          <ListItemIcon>
            <TableChart fontSize="small" />
          </ListItemIcon>
          <ListItemText
            primary="Export as CSV"
            secondary={`${allFilteredRows.length.toLocaleString()} rows (filtered)`}
          />
        </MenuItem>
      </Menu>
    </>
  );
};

export default ExportButton;
