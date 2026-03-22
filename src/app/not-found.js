"use client";
import { Box, Typography, Button } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Link from "next/link";

export default function NotFound() {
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
        variant="h1"
        sx={{
          fontSize: { xs: "4rem", md: "6rem" },
          fontWeight: 700,
          color: "text.primary",
          mb: 1,
        }}
      >
        404
      </Typography>
      <Typography
        sx={{
          fontSize: { xs: "1rem", md: "1.15rem" },
          color: "text.secondary",
          mb: 4,
          maxWidth: 400,
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist.
      </Typography>
      <Button
        component={Link}
        href="/"
        variant="contained"
        startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
        sx={{ px: 4, py: 1.5 }}
      >
        Back to Home
      </Button>
    </Box>
  );
}
