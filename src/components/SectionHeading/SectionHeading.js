"use client";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { appleEase } from "@/utils/animations";

export default function SectionHeading({ label, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: appleEase }}
    >
      <Box sx={{ mb: { xs: 6, md: 8 } }}>
        <Typography
          variant="subtitle1"
          sx={{
            color: "text.secondary",
            fontSize: "0.75rem",
            mb: 1.5,
          }}
        >
          {label}
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: "2.5rem", md: "3.5rem" },
            color: "text.primary",
          }}
        >
          {title}
        </Typography>
      </Box>
    </motion.div>
  );
}
