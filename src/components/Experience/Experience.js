"use client";
import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";

export default function Experience() {
  return (
    <Box
      component="section"
      id="experience"
      sx={{
        py: { xs: 12, md: 18 },
        px: 2,
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <SectionHeading label="Experience" title="Where I've Worked" />

        {resume.experience.map((job, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: appleEase,
            }}
          >
            <Box
              sx={{
                py: { xs: 4, md: 5 },
                borderTop: i === 0 ? `1px solid` : "none",
                borderBottom: `1px solid`,
                borderColor: "divider",
              }}
            >
              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", md: "flex-start" }}
                spacing={{ xs: 1, md: 4 }}
                sx={{ mb: 3 }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h4"
                    sx={{
                      fontSize: { xs: "1.25rem", md: "1.5rem" },
                      color: "text.primary",
                      mb: 0.5,
                    }}
                  >
                    {job.role}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.95rem",
                      color: "text.secondary",
                    }}
                  >
                    {job.company}
                  </Typography>
                </Box>
                <Stack
                  direction={{ xs: "row", md: "column" }}
                  alignItems={{ xs: "center", md: "flex-end" }}
                  spacing={{ xs: 1.5, md: 0.5 }}
                  sx={{ flexShrink: 0 }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.8rem",
                      color: "text.secondary",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {job.period}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.8rem",
                      color: "text.secondary",
                    }}
                  >
                    {job.location}
                  </Typography>
                </Stack>
              </Stack>

              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  p: 0,
                  m: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                {job.bullets.map((bullet, j) => (
                  <Box
                    component="li"
                    key={j}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 1.5,
                      "&::before": {
                        content: '""',
                        mt: "10px",
                        minWidth: 4,
                        height: 4,
                        borderRadius: "50%",
                        bgcolor: "text.secondary",
                        flexShrink: 0,
                        opacity: 0.5,
                      },
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: "0.95rem",
                        lineHeight: 1.7,
                        color: "text.secondary",
                      }}
                    >
                      {bullet}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </motion.div>
        ))}
      </Box>
    </Box>
  );
}
