"use client";
import { Box, Typography, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";

export default function Contact() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 12, md: 18 },
        px: 2,
        bgcolor: "background.paper",
      }}
    >
      <Box
        sx={{
          maxWidth: 700,
          mx: "auto",
          textAlign: "center",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: appleEase }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              color: "text.secondary",
              fontSize: "0.75rem",
              mb: 2,
            }}
          >
            Contact
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2.5rem", md: "4rem" },
              color: "text.primary",
              mb: 3,
            }}
          >
            Let&apos;s Connect
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              mb: 5,
              fontSize: { xs: "1rem", md: "1.15rem" },
            }}
          >
            Have a project in mind or just want to chat about frontend
            engineering and AI? I&apos;d love to hear from you.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: appleEase }}
        >
          <Stack
            direction="column"
            spacing={2}
            alignItems="center"
            sx={{ mb: 6 }}
          >
            <Button
              variant="contained"
              href={`mailto:${resume.email}`}
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              sx={{ px: 4, py: 1.5 }}
            >
              Send an Email
            </Button>

            <Typography
              component="a"
              href={`tel:${resume.phone}`}
              sx={{
                fontSize: "0.9rem",
                color: "primary.main",
                fontWeight: 500,
                transition: "opacity 0.2s ease",
                "&:hover": { opacity: 0.7 },
              }}
            >
              {resume.phone}
            </Typography>
          </Stack>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Box
            sx={{
              width: 40,
              height: 1,
              bgcolor: "divider",
              mx: "auto",
              mb: 3,
            }}
          />
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.7rem",
              color: "text.secondary",
              letterSpacing: "0.04em",
            }}
          >
            &copy; {new Date().getFullYear()} Shankar S. Built with Next.js.
          </Typography>
        </motion.div>
      </Box>
    </Box>
  );
}
