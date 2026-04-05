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
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useThemeMode } from "@/app/providers";

const navLinks = [
  { label: "Classic View", href: "/classic" },
  { label: "Resume", href: "/resume.pdf", download: true },
  { label: "GitHub", href: "https://github.com", target: "_blank" },
  { label: "LinkedIn", href: "https://linkedin.com", target: "_blank" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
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
              ? isMobile ? theme.palette.background.default : "rgba(255,255,255,0.85)"
              : isMobile ? theme.palette.background.default : "rgba(10,10,10,0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(32px) saturate(1.8)" : "none",
          boxShadow: scrolled
            ? isLight ? "0 4px 20px rgba(0,0,0,0.03)" : "0 4px 30px rgba(0,0,0,0.4)"
            : "none",
          borderBottom: scrolled
            ? `1px solid ${theme.palette.divider}`
            : "1px solid transparent",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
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
            component={Link}
            href="/"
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
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Typography
                    key={link.label}
                    component={Link}
                    href={link.href}
                    target={link.target}
                    download={link.download}
                    rel={link.target === "_blank" ? "noopener noreferrer" : undefined}
                    sx={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.875rem",
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? "primary.main" : "text.secondary",
                      textDecoration: "none",
                      px: 1.5,
                      py: 0.75,
                      borderRadius: 2,
                      transition: "all 0.2s ease",
                      position: "relative",
                      "&:hover": {
                        color: isActive ? "primary.main" : "text.primary",
                        bgcolor: isLight ? "rgba(0,113,227,0.04)" : "rgba(255,255,255,0.04)",
                      },
                      "&:focus-visible": {
                        outline: `2px solid ${theme.palette.primary.main}`,
                        outlineOffset: "2px",
                      },
                      "&::after": isActive ? {
                        content: '""',
                        position: "absolute",
                        bottom: 0,
                        left: "15%",
                        right: "15%",
                        height: "2px",
                        bgcolor: "primary.main",
                        borderRadius: "2px",
                      } : {},
                    }}
                  >
                    {link.label}
                  </Typography>
                );
              })}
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
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <ListItemButton
                key={link.label}
                component={Link}
                href={link.href}
                target={link.target}
                download={link.download}
                onClick={() => setDrawerOpen(false)}
                selected={isActive}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  color: isActive ? "primary.main" : "text.primary",
                  "&.Mui-selected": {
                    bgcolor: isLight ? "rgba(0,113,227,0.08)" : "rgba(255,255,255,0.08)",
                    "&:hover": {
                      bgcolor: isLight ? "rgba(0,113,227,0.12)" : "rgba(255,255,255,0.12)",
                    },
                  },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontFamily: "var(--font-inter)",
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "1.1rem",
                    color: "inherit",
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
