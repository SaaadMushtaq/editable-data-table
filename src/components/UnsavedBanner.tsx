import { Alert, AlertTitle } from "@mui/material";
import { useUnsavedChanges } from "../hooks/useUnsavedChanges";
import { motion } from "framer-motion";

const UnsavedBanner = () => {
  const hasDrafts = useUnsavedChanges();
  if (!hasDrafts) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <Alert
        severity="warning"
        sx={{
          mt: 4,
          borderRadius: "8px",
          background:
            "linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(249, 115, 22, 0.04) 100%)",
          border: "1px solid",
          borderColor: "rgba(245, 158, 11, 0.2)",
        }}
      >
        <AlertTitle sx={{ fontWeight: 700 }}>You have unsaved edits</AlertTitle>
        Leaving or refreshing this page will discard in-progress edits.
      </Alert>
    </motion.div>
  );
};

export default UnsavedBanner;
