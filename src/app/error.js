"use client";
import { Box, Typography, Button } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";

export default function Error({ reset }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
        textAlign: "center",
      }}
    >
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: "2rem", md: "3rem" },
          fontWeight: 700,
          color: "text.primary",
          mb: 1,
        }}
      >
        Something went wrong
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: "1rem", md: "1.15rem" },
          color: "text.secondary",
          mb: 4,
          maxWidth: 400,
        }}
      >
        An unexpected error occurred. Please try again.
      </Typography>
      <Button
        onClick={reset}
        variant="contained"
        startIcon={<RefreshIcon sx={{ fontSize: 16 }} />}
        sx={{ px: 4, py: 1.5 }}
      >
        Try Again
      </Button>
    </Box>
  );
}
