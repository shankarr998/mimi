"use client";
import { useState, useEffect, useCallback } from "react";
import { Box, Typography, Button, Avatar, IconButton, useTheme } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CloseIcon from "@mui/icons-material/Close";
import Link from "next/link";
import { appleEase } from "@/utils/animations";

const STORAGE_KEY = "chat-prompt-seen";

export default function ChatPromptBubble() {
  const [mounted, setMounted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";

  const handleDismiss = useCallback(() => {
    setShowTooltip(false);
    localStorage.setItem(STORAGE_KEY, "true");
  }, []);

  // Mount + check localStorage for first visit
  useEffect(() => {
    setMounted(true);
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) {
      const timer = setTimeout(() => setShowTooltip(true), 2500);
      return () => clearTimeout(timer);
    }
  }, []);

  // Auto-dismiss tooltip after 8 seconds
  useEffect(() => {
    if (!showTooltip) return;
    const timer = setTimeout(handleDismiss, 8000);
    return () => clearTimeout(timer);
  }, [showTooltip, handleDismiss]);

  if (!mounted) return null;

  const pulseColor = isLight ? "0,113,227" : "41,151,255";

  return (
    <>
      {/* Tooltip card — first visit only */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.5, ease: appleEase }}
            style={{
              position: "fixed",
              bottom: 96,
              right: 32,
              zIndex: 1200,
            }}
          >
            <Box
              sx={{
                width: { xs: 280, sm: 300 },
                p: 2.5,
                borderRadius: "16px",
                bgcolor: isLight
                  ? "rgba(255,255,255,0.95)"
                  : "rgba(30,30,30,0.95)",
                backdropFilter: "blur(20px) saturate(1.8)",
                border: `0.5px solid ${theme.palette.divider}`,
                boxShadow: isLight
                  ? "0 8px 40px rgba(0,0,0,0.08), 0 2px 12px rgba(0,0,0,0.04)"
                  : "0 8px 40px rgba(0,0,0,0.4), 0 2px 12px rgba(0,0,0,0.2)",
                position: "relative",

                // Speech bubble tail
                "&::after": {
                  content: '""',
                  position: "absolute",
                  bottom: -6,
                  right: 28,
                  width: 12,
                  height: 12,
                  bgcolor: isLight
                    ? "rgba(255,255,255,0.95)"
                    : "rgba(30,30,30,0.95)",
                  transform: "rotate(45deg)",
                  borderBottom: `0.5px solid ${theme.palette.divider}`,
                  borderRight: `0.5px solid ${theme.palette.divider}`,
                },
              }}
            >
              {/* Close button */}
              <IconButton
                onClick={handleDismiss}
                aria-label="Dismiss chat prompt"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 28,
                  height: 28,
                  color: "text.secondary",
                  "&:hover": { color: "text.primary" },
                }}
              >
                <CloseIcon sx={{ fontSize: 16 }} />
              </IconButton>

              {/* Icon */}
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "primary.main",
                  mb: 1.5,
                }}
              >
                <SmartToyOutlinedIcon sx={{ fontSize: 18, color: "#fff" }} />
              </Avatar>

              {/* Heading */}
              <Typography
                sx={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  color: "text.primary",
                  mb: 0.5,
                }}
              >
                Chat with my AI agent
              </Typography>

              {/* Body */}
              <Typography
                sx={{
                  fontSize: "0.85rem",
                  color: "text.secondary",
                  lineHeight: 1.55,
                }}
              >
                Want to know more about me? Ask my AI anything about my
                experience, skills, and projects.
              </Typography>

              {/* CTA */}
              <Button
                component={Link}
                href="/chat"
                variant="contained"
                size="small"
                onClick={handleDismiss}
                sx={{ mt: 1.5, px: 3, py: 1, fontSize: "0.85rem" }}
              >
                Start Chatting
              </Button>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB — always visible */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1.5, ease: appleEase }}
        style={{
          position: "fixed",
          bottom: 32,
          right: 32,
          zIndex: 1200,
        }}
      >
        <Box
          component={Link}
          href="/chat"
          aria-label="Chat with AI agent"
          sx={{
            width: { xs: 52, md: 56 },
            height: { xs: 52, md: 56 },
            borderRadius: "50%",
            bgcolor: "primary.main",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            textDecoration: "none",
            boxShadow: isLight
              ? `0 4px 20px rgba(${pulseColor},0.3)`
              : `0 4px 20px rgba(${pulseColor},0.3)`,
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            "&:hover": {
              transform: "scale(1.08)",
              boxShadow: `0 6px 28px rgba(${pulseColor},0.4)`,
            },

            // Pulse animation — runs 3 times then stops
            animation: `fabPulse 2s ease-in-out 3`,
            animationDelay: "2.5s",
            animationFillMode: "backwards",
            "@keyframes fabPulse": {
              "0%, 100%": {
                boxShadow: `0 4px 20px rgba(${pulseColor},0.3)`,
              },
              "50%": {
                boxShadow: `0 0 0 12px rgba(${pulseColor},0), 0 4px 20px rgba(${pulseColor},0.3)`,
              },
            },
          }}
        >
          <SmartToyOutlinedIcon sx={{ fontSize: 24 }} />
        </Box>
      </motion.div>
    </>
  );
}
