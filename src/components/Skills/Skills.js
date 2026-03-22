"use client";
import { Box, Typography, Chip, Grid } from "@mui/material";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading/SectionHeading";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";
import skillIcons from "./skillIcons";

export default function Skills() {
  return (
    <Box
      component="section"
      id="skills"
      sx={{
        py: { xs: 12, md: 18 },
        px: 2,
        bgcolor: "background.paper",
      }}
    >
      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <SectionHeading label="Skills" title="What I Work With" />

        <Grid container spacing={{ xs: 4, md: 5 }}>
          {resume.skills.map((group, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: appleEase,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    color: "text.primary",
                    mb: 2,
                  }}
                >
                  {group.category}
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  {group.items.map((skill, j) => {
                    const Icon = skillIcons[skill];
                    return (
                      <Chip
                        key={j}
                        label={skill}
                        size="small"
                        icon={Icon ? <Icon /> : undefined}
                      />
                    );
                  })}
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
