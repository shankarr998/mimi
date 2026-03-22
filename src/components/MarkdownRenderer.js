"use client";
import { Box, Typography, useTheme } from "@mui/material";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function MarkdownRenderer({ children }) {
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => (
          <Typography
            sx={{
              fontSize: "0.9rem",
              lineHeight: 1.65,
              color: "text.primary",
              mb: 1,
              "&:last-child": { mb: 0 },
            }}
          >
            {children}
          </Typography>
        ),
        strong: ({ children }) => (
          <strong style={{ fontWeight: 600 }}>{children}</strong>
        ),
        em: ({ children }) => <em>{children}</em>,
        h1: ({ children }) => (
          <Typography
            sx={{
              fontSize: "1.05rem",
              fontWeight: 700,
              color: "text.primary",
              mt: 1.5,
              mb: 0.5,
              "&:first-of-type": { mt: 0 },
            }}
          >
            {children}
          </Typography>
        ),
        h2: ({ children }) => (
          <Typography
            sx={{
              fontSize: "1rem",
              fontWeight: 650,
              color: "text.primary",
              mt: 1.25,
              mb: 0.5,
              "&:first-of-type": { mt: 0 },
            }}
          >
            {children}
          </Typography>
        ),
        h3: ({ children }) => (
          <Typography
            sx={{
              fontSize: "0.95rem",
              fontWeight: 600,
              color: "text.primary",
              mt: 1,
              mb: 0.25,
            }}
          >
            {children}
          </Typography>
        ),
        h4: ({ children }) => (
          <Typography
            sx={{
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "text.primary",
              mt: 0.75,
              mb: 0.25,
            }}
          >
            {children}
          </Typography>
        ),
        ul: ({ children }) => (
          <Box
            component="ul"
            sx={{
              pl: "1.2em",
              mb: 1,
              mt: 0.25,
              "&:last-child": { mb: 0 },
              listStyleType: "disc",
            }}
          >
            {children}
          </Box>
        ),
        ol: ({ children }) => (
          <Box
            component="ol"
            sx={{
              pl: "1.2em",
              mb: 1,
              mt: 0.25,
              "&:last-child": { mb: 0 },
              listStyleType: "decimal",
            }}
          >
            {children}
          </Box>
        ),
        li: ({ children }) => (
          <Typography
            component="li"
            sx={{
              fontSize: "0.9rem",
              lineHeight: 1.65,
              color: "text.primary",
              mb: 0.25,
              "&::marker": { color: "text.secondary" },
            }}
          >
            {children}
          </Typography>
        ),
        code: ({ inline, children, ...props }) => {
          if (inline) {
            return (
              <Box
                component="code"
                sx={{
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.82em",
                  px: "0.4em",
                  py: "0.15em",
                  borderRadius: 1,
                  bgcolor: isLight
                    ? "rgba(0,0,0,0.05)"
                    : "rgba(255,255,255,0.08)",
                }}
              >
                {children}
              </Box>
            );
          }
          return <code {...props}>{children}</code>;
        },
        pre: ({ children }) => (
          <Box
            component="pre"
            sx={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.82rem",
              lineHeight: 1.6,
              p: 1.5,
              borderRadius: 2,
              bgcolor: isLight
                ? "rgba(0,0,0,0.04)"
                : "rgba(255,255,255,0.06)",
              overflowX: "auto",
              mb: 1,
              mt: 0.5,
              "&:last-child": { mb: 0 },
              "& code": {
                fontFamily: "inherit",
                fontSize: "inherit",
                p: 0,
                bgcolor: "transparent",
              },
            }}
          >
            {children}
          </Box>
        ),
        a: ({ href, children }) => (
          <Box
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "primary.main",
              textDecoration: "underline",
              textUnderlineOffset: 2,
              "&:hover": { opacity: 0.8 },
            }}
          >
            {children}
          </Box>
        ),
        blockquote: ({ children }) => (
          <Box
            component="blockquote"
            sx={{
              borderLeft: `3px solid`,
              borderColor: "primary.main",
              pl: 1.5,
              ml: 0,
              my: 1,
              opacity: 0.85,
              "&:last-child": { mb: 0 },
            }}
          >
            {children}
          </Box>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
