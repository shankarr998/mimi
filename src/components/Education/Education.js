"use client";
import { Box, Typography, Grid, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";

export default function Education() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  return (
    <Box
      component="section"
      id="education"
      sx={{
        py: { xs: 12, md: 18 },
        px: 2,
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <SectionHeading label="Education" title="Academic Background" />

        <Grid container spacing={{ xs: 4, md: 5 }}>
          {resume.education.map((edu, i) => {
            const logoSrc =
              isDark && edu.logoDark ? edu.logoDark : edu.logo;

            return (
              <Grid key={i} size={{ xs: 12, sm: 6 }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    ease: appleEase,
                  }}
                >
                  <Box
                    sx={{
                      p: { xs: 3, md: 4 },
                      borderRadius: 3,
                      border: "1px solid",
                      borderColor: "divider",
                      bgcolor: "background.paper",
                      height: "100%",
                      transition:
                        "all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                      "&:hover": {
                        borderColor: "primary.main",
                        transform: "translateY(-4px)",
                        boxShadow: isDark
                          ? "0 8px 32px rgba(41,151,255,0.08)"
                          : "0 8px 32px rgba(0,113,227,0.08)",
                      },
                    }}
                  >
                    {/* University Logo */}
                    <Box
                      sx={{
                        height: 56,
                        mb: 3,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      <Image
                        src={logoSrc}
                        alt={`${edu.university} logo`}
                        width={200}
                        height={56}
                        style={{
                          maxHeight: 56,
                          width: "auto",
                          objectFit: "contain",
                          objectPosition: "left center",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.75rem",
                        color: "text.secondary",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        mb: 1.5,
                      }}
                    >
                      {edu.year}
                    </Typography>

                    <Typography
                      variant="h4"
                      sx={{
                        fontSize: { xs: "1.25rem", md: "1.4rem" },
                        color: "text.primary",
                        mb: 0.5,
                      }}
                    >
                      {edu.degree}
                    </Typography>

                    {edu.subtitle && (
                      <Typography
                        sx={{
                          fontSize: "0.9rem",
                          color: "text.secondary",
                          mb: 0.5,
                        }}
                      >
                        {edu.subtitle}
                      </Typography>
                    )}

                    <Typography
                      sx={{
                        fontSize: "0.95rem",
                        color: "primary.main",
                        fontWeight: 500,
                      }}
                    >
                      {edu.university}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            );
          })}
        </Grid>
      </Box>
    </Box>
  );
}
