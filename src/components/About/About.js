"use client";
import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";

export default function About() {
  return (
    <Box
      component="section"
      id="about"
      sx={{
        py: { xs: 12, md: 18 },
        px: 2,
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <SectionHeading label="About" title="Who I Am" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: appleEase }}
        >
          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              maxWidth: 680,
              mb: { xs: 6, md: 8 },
              fontSize: { xs: "1.05rem", md: "1.2rem" },
              lineHeight: 1.85,
            }}
          >
            {resume.profile}
          </Typography>
        </motion.div>

        {/* Stats — clean row, no cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: appleEase }}
        >
          <Stack
            direction="row"
            divider={
              <Box
                sx={{
                  width: 1,
                  alignSelf: "stretch",
                  bgcolor: "divider",
                }}
              />
            }
            spacing={{ xs: 3, md: 6 }}
          >
            {resume.stats.map((stat, i) => (
              <Box key={i} sx={{ textAlign: "center", flex: 1 }}>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: "2.5rem", md: "3.5rem" },
                    color: "text.primary",
                    mb: 0.5,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: "text.secondary",
                    fontSize: "0.7rem",
                  }}
                >
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </motion.div>
      </Box>
    </Box>
  );
}
