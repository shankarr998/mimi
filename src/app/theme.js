"use client";
import { createTheme } from "@mui/material/styles";

export function getTheme(mode) {
  const isLight = mode === "light";

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isLight ? "#0071E3" : "#2997ff",
      },
      background: {
        default: isLight ? "#fbfbfd" : "#000000",
        paper: isLight ? "#f5f5f7" : "#1d1d1f",
      },
      text: {
        primary: isLight ? "#1d1d1f" : "#f5f5f7",
        secondary: "#86868b",
      },
      divider: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)",
    },
    typography: {
      fontFamily: "var(--font-inter), var(--font-geist-sans), sans-serif",
      h1: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 700,
        letterSpacing: "-0.04em",
      },
      h2: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 600,
        letterSpacing: "-0.02em",
      },
      h3: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 600,
        letterSpacing: "-0.02em",
      },
      h4: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 600,
      },
      h5: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 600,
      },
      h6: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 600,
      },
      subtitle1: {
        fontFamily: "var(--font-geist-mono), monospace",
        fontSize: "0.8125rem",
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      },
      body1: {
        lineHeight: 1.75,
        fontSize: "1.0625rem",
      },
      body2: {
        lineHeight: 1.7,
      },
      button: {
        fontFamily: "var(--font-inter), sans-serif",
        fontWeight: 500,
        textTransform: "none",
        letterSpacing: "0.01em",
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          "::selection": {
            background: isLight
              ? "rgba(0,113,227,0.2)"
              : "rgba(41,151,255,0.3)",
            color: isLight ? "#1d1d1f" : "#fff",
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "0.8rem",
            letterSpacing: "0.01em",
            border: "none",
            background: isLight ? "#f5f5f7" : "rgba(255,255,255,0.06)",
            color: isLight ? "#1d1d1f" : "#f5f5f7",
            transition: "opacity 0.2s ease",
            "&:hover": {
              opacity: 0.7,
              background: isLight ? "#e8e8ed" : "rgba(255,255,255,0.1)",
            },
          },
          icon: {
            fontSize: "0.875rem",
            marginLeft: 6,
            color: "inherit",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            padding: "12px 28px",
            fontSize: "0.9375rem",
            boxShadow: "none",
            "&:hover": {
              boxShadow: "none",
            },
          },
          contained: {
            background: isLight ? "#0071E3" : "#2997ff",
            color: "#ffffff",
            "&:hover": {
              background: isLight ? "#0077ED" : "#2DA5FF",
            },
          },
          outlined: {
            borderColor: isLight ? "rgba(0,0,0,0.15)" : "rgba(255,255,255,0.2)",
            color: isLight ? "#1d1d1f" : "#f5f5f7",
            "&:hover": {
              borderColor: isLight ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.4)",
              background: "transparent",
            },
          },
        },
      },
    },
  });
}
