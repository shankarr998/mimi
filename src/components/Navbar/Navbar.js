"use client";
import { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { useThemeMode } from "@/app/providers";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
  { label: "Chat", href: "/chat" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { mode, toggleTheme } = useThemeMode();
  const isLight = mode === "light";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: scrolled
            ? isLight
              ? "rgba(251,251,253,0.72)"
              : "rgba(0,0,0,0.72)"
            : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(1.8)" : "none",
          borderBottom: scrolled
            ? `0.5px solid ${theme.palette.divider}`
            : "0.5px solid transparent",
          transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: 1200,
            width: "100%",
            mx: "auto",
            px: { xs: 2, md: 4 },
            height: 72,
          }}
        >
          <Typography
            component="a"
            href="#"
            sx={{
              fontFamily: "var(--font-inter)",
              fontWeight: 600,
              fontSize: "1.25rem",
              color: "text.primary",
              mr: "auto",
              textDecoration: "none",
              letterSpacing: "-0.02em",
            }}
          >
            S.
          </Typography>

          {isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <IconButton
                onClick={toggleTheme}
                aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
                sx={{ color: "text.secondary" }}
                size="small"
              >
                {isLight ? (
                  <DarkModeOutlinedIcon sx={{ fontSize: 20 }} />
                ) : (
                  <LightModeOutlinedIcon sx={{ fontSize: 20 }} />
                )}
              </IconButton>
              <IconButton
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                sx={{ color: "text.primary" }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {navLinks.map((link) => (
                <Typography
                  key={link.label}
                  component="a"
                  href={link.href}
                  sx={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.875rem",
                    fontWeight: 400,
                    color: "text.secondary",
                    textDecoration: "none",
                    px: 1.5,
                    py: 0.75,
                    borderRadius: 2,
                    transition: "color 0.2s ease",
                    "&:hover": {
                      color: "text.primary",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
              <IconButton
                onClick={toggleTheme}
                aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
                sx={{
                  color: "text.secondary",
                  ml: 1,
                  transition: "color 0.2s ease",
                  "&:hover": { color: "text.primary", background: "transparent" },
                }}
                size="small"
              >
                {isLight ? (
                  <DarkModeOutlinedIcon sx={{ fontSize: 20 }} />
                ) : (
                  <LightModeOutlinedIcon sx={{ fontSize: 20 }} />
                )}
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: 360,
            background: theme.palette.background.default,
          },
        }}
      >
        <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end" }}>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            sx={{ color: "text.primary" }}
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {navLinks.map((link) => (
            <ListItemButton
              key={link.label}
              component="a"
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              sx={{
                borderRadius: 2,
                mb: 0.5,
              }}
            >
              <ListItemText
                primary={link.label}
                primaryTypographyProps={{
                  fontFamily: "var(--font-inter)",
                  fontWeight: 500,
                  fontSize: "1.1rem",
                  color: "text.primary",
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  );
}
