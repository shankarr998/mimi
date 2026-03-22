"use client";
import { useRef } from "react";
import { Box, Typography, Button, Stack, useTheme } from "@mui/material";
import { motion, useScroll, useTransform } from "framer-motion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { resume } from "@/data/resume";
import { appleEase } from "@/utils/animations";

export default function Hero() {
  const ref = useRef(null);
  const theme = useTheme();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <Box
      ref={ref}
      component="section"
      sx={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* Subtle radial glow — very faint */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: 400, md: 700 },
          height: { xs: 400, md: 700 },
          borderRadius: "50%",
          background:
            theme.palette.mode === "light"
              ? "radial-gradient(circle, rgba(0,113,227,0.04) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(41,151,255,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box sx={{ textAlign: "center", maxWidth: 800 }}>
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: appleEase }}
          >
            <Typography
              variant="subtitle1"
              sx={{
                color: "text.secondary",
                fontSize: "0.75rem",
                mb: 3,
              }}
            >
              {resume.title}
            </Typography>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: appleEase }}
          >
            <Typography
              variant="h1"
              sx={{
                fontSize: {
                  xs: "3rem",
                  sm: "4.5rem",
                  md: "5.5rem",
                  lg: "6.5rem",
                },
                lineHeight: 0.95,
                color: "text.primary",
                mb: 3,
              }}
            >
              {resume.name}
            </Typography>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: appleEase }}
          >
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1.05rem", md: "1.25rem" },
                color: "text.secondary",
                maxWidth: 560,
                mx: "auto",
                mb: 5,
                lineHeight: 1.6,
              }}
            >
              Building scalable frontends & AI-powered experiences
              that ship real business value.
            </Typography>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: appleEase }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
              alignItems="center"
            >
              <Button
                variant="contained"
                href="#contact"
                sx={{ px: 4, py: 1.5 }}
              >
                Get in Touch
              </Button>
              <Button
                href="#experience"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                sx={{
                  color: "primary.main",
                  fontWeight: 500,
                  "&:hover": {
                    background: "transparent",
                    opacity: 0.7,
                  },
                }}
              >
                View Experience
              </Button>
            </Stack>
          </motion.div>
        </Box>
      </motion.div>
    </Box>
  );
}
