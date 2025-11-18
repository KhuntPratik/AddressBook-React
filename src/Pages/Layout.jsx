import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <Box sx={{ display: "flex" }}>
      {/* Fixed Sidebar */}
      <Box
        sx={{
          width: 240,
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          bgcolor: "white",
          zIndex: 1000,
        }}
      >
        <Sidebar />
      </Box>

      {/* Page Content */}
      <Box
        sx={{
          flexGrow: 1,
          ml: "240px",
          p: 3,
          minHeight: "100vh",
          bgcolor: "#f5f5f5",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
