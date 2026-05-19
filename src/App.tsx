import { CssBaseline, ThemeProvider, Container, Box } from "@mui/material";
import { motion } from "framer-motion";
import DataTable from "./components/DataTable";
import type { FC } from "react";
import UnsavedBanner from "./components/UnsavedBanner";
import Navbar from "./components/Navbar";
import { theme } from "./utils/theme";

const App: FC = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />

    <Navbar />

    <Container
      maxWidth="xl"
      disableGutters
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 64px)",
        overflow: "hidden",
        px: 4,
      }}
    >
      <Box sx={{ py: 4, flexShrink: 0 }}>
        <UnsavedBanner />
      </Box>

      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            minHeight: 0,
            overflow: "hidden",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
        >
          <DataTable />
        </motion.div>
      </Box>
    </Container>
  </ThemeProvider>
);

export default App;
