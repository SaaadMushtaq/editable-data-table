import { TableChart } from "@mui/icons-material";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <AppBar position="fixed" elevation={1} sx={{ zIndex: 1100 }}>
      <Toolbar variant="dense">
        <motion.div
          initial={{ rotate: -10, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
        >
          <TableChart sx={{ mr: 1.5, fontSize: "28px" }} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          style={{ flexGrow: 1 }}
        >
          <Typography variant="h6" fontWeight={700}>
            Advanced Editable Data Table
          </Typography>
        </motion.div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
