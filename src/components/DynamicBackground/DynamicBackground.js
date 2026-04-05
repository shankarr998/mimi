"use client";
import { Box, useTheme } from "@mui/material";
import { motion } from "framer-motion";

export default function DynamicBackground() {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: -1,
        overflow: "hidden",
        bgcolor: "background.default",
      }}
    >
      {/* Background Gradients */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          top: "-10%",
          left: "-10%",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background: isLight
            ? "radial-gradient(circle, rgba(0,113,227,0.08) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(41,151,255,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: "absolute",
          bottom: "-10%",
          right: "-10%",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background: isLight
            ? "radial-gradient(circle, rgba(147,51,234,0.06) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Subtle Noise Texture */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: isLight ? 0.02 : 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3Y%3Cfilter id='noiseFilter'%3Y%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          pointerEvents: "none",
        }}
      />
    </Box>
  );
}
