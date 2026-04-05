"use client";
import { useState, useRef, useEffect, useCallback, memo } from "react";
import {
  Box,
  Typography,
  TextField,
  IconButton,
  Stack,
  Avatar,
  Chip,
  Skeleton,
  LinearProgress,
  useTheme,
  Button,
  Container,
  Tooltip,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/Check";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import Link from "next/link";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { appleEase } from "@/utils/animations";
import DynamicBackground from "@/components/DynamicBackground/DynamicBackground";
import { useThemeMode } from "@/app/providers";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { resume } from "@/data/resume";

const suggestedPrompts = [
  "What is Shankar's expertise?",
  "Tell me about his recent projects",
  "How can I contact him?",
  "What are his core technical skills?",
];

function TypingDots() {
  return (
    <Box sx={{ py: 1.5, px: 2, bgcolor: "rgba(30,30,30,0.4)", borderRadius: "20px", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.05)" }}>
      <Typography
        sx={{
          fontSize: "0.85rem",
          color: "text.secondary",
          fontFamily: "var(--font-geist-mono)",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
          gap: 0.5,
          "&::after": {
            content: '"..."',
            animation: "typingEllipsis 1.5s steps(4) infinite",
            width: "1.5em",
            textAlign: "left",
          },
          "@keyframes typingEllipsis": {
            "0%": { content: '""' },
            "33%": { content: '"."' },
            "66%": { content: '".."' },
            "100%": { content: '"..."' },
          },
        }}
      >
        THINKING
      </Typography>
    </Box>
  );
}

const MessageBubble = memo(function MessageBubble({ msg }) {
  const isAgent = msg.role === "agent";
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box
      sx={{
        display: "flex",
        gap: 1.5,
        justifyContent: isAgent ? "flex-start" : "flex-end",
        maxWidth: 800,
        width: "100%",
        mx: "auto",
        px: { xs: 2.5, md: 0 },
        "&:hover .copy-btn": { opacity: 1 },
      }}
    >
      {isAgent && (
        <Avatar
          sx={{
            width: 32,
            height: 32,
            bgcolor: "primary.main",
            mt: 0.5,
            flexShrink: 0,
            boxShadow: `0 4px 12px ${theme.palette.primary.main}33`,
          }}
        >
          <SmartToyOutlinedIcon sx={{ fontSize: 18, color: "#fff" }} />
        </Avatar>
      )}
      <Box sx={{ position: "relative", maxWidth: "85%" }}>
        <Box
          sx={{
            px: 2.5,
            py: 1.8,
            borderRadius: isAgent
              ? "4px 22px 22px 22px"
              : "22px 4px 22px 22px",
            bgcolor: isAgent
              ? isLight
                ? "rgba(255,255,255,0.85)"
                : "rgba(30,30,30,0.4)"
              : "primary.main",
            backdropFilter: isAgent ? "blur(20px)" : "none",
            border: isAgent ? `1px solid ${theme.palette.divider}` : "none",
            boxShadow: isAgent 
              ? isLight ? "0 4px 20px rgba(0,0,0,0.03)" : "0 4px 20px rgba(0,0,0,0.2)"
              : `0 4px 20px ${theme.palette.primary.main}44`,
            wordBreak: "break-word",
          }}
        >
          {isAgent ? (
            <MarkdownRenderer>{msg.text}</MarkdownRenderer>
          ) : (
            <Typography
              sx={{
                fontSize: "0.95rem",
                lineHeight: 1.6,
                color: "#fff",
                whiteSpace: "pre-line",
              }}
            >
              {msg.text}
            </Typography>
          )}
        </Box>
        {isAgent && msg.text && (
          <IconButton
            className="copy-btn"
            size="small"
            onClick={handleCopy}
            sx={{
              position: "absolute",
              bottom: -10,
              right: -10,
              opacity: 0,
              transition: "opacity 0.2s ease",
              color: copied ? "success.main" : "text.secondary",
              width: 28,
              height: 28,
              bgcolor: "background.paper",
              border: `1px solid ${theme.palette.divider}`,
              "&:hover": { bgcolor: isLight ? "#f5f5f7" : "#222" },
            }}
          >
            {copied ? <CheckIcon sx={{ fontSize: 14 }} /> : <ContentCopyOutlinedIcon sx={{ fontSize: 14 }} />}
          </IconButton>
        )}
      </Box>
    </Box>
  );
});

function getMessageText(msg) {
  return (msg.parts ?? [])
    .filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("");
}

export default function Home() {
  const { messages, status, sendMessage, setMessages, error, stop } =
    useChat({ experimental_throttle: 50 });
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const isNearBottom = useRef(true);
  const { mode, toggleTheme } = useThemeMode();
  const theme = useTheme();
  const isLight = mode === "light";
  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    if (isNearBottom.current) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const send = (text) => {
    if (!text.trim() || isLoading) return;
    sendMessage({ text: text.trim() });
    setInput("");
    isNearBottom.current = true;
  };

  const handleSuggestedPrompt = (prompt) => {
    sendMessage({ text: prompt });
    isNearBottom.current = true;
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
  };

  const hasMessages = messages.length > 0;

  return (
    <>
      <DynamicBackground />
      
      {/* Floating Controls */}
      <Box 
        sx={{ 
          position: "fixed", 
          top: { xs: 20, md: 32 }, 
          right: { xs: 20, md: 32 }, 
          zIndex: 100, 
          display: "flex", 
          gap: 1.5 
        }}
      >
        <Tooltip title="Classic View">
          <IconButton
            component={Link}
            href="/classic"
            sx={{
              bgcolor: isLight ? "rgba(255,255,255,0.8)" : "rgba(30,30,30,0.6)",
              backdropFilter: "blur(12px)",
              border: `1px solid ${theme.palette.divider}`,
              color: "text.primary",
              boxShadow: isLight ? "0 4px 12px rgba(0,0,0,0.05)" : "0 4px 20px rgba(0,0,0,0.3)",
              "&:hover": { bgcolor: "primary.main", color: "#fff" }
            }}
          >
            <DescriptionOutlinedIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
        <Tooltip title={isLight ? "Dark Mode" : "Light Mode"}>
          <IconButton
            onClick={toggleTheme}
            sx={{
              bgcolor: isLight ? "rgba(255,255,255,0.8)" : "rgba(30,30,30,0.6)",
              backdropFilter: "blur(12px)",
              border: `1px solid ${theme.palette.divider}`,
              color: "text.primary",
              boxShadow: isLight ? "0 4px 12px rgba(0,0,0,0.05)" : "0 4px 20px rgba(0,0,0,0.3)",
              "&:hover": { bgcolor: "primary.main", color: "#fff" }
            }}
          >
            {isLight ? <DarkModeOutlinedIcon sx={{ fontSize: 20 }} /> : <LightModeOutlinedIcon sx={{ fontSize: 20 }} />}
          </IconButton>
        </Tooltip>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          position: "relative",
          zIndex: 1,
          pt: 0,
        }}
      >
        {/* Messages area */}
        <Box
          ref={scrollContainerRef}
          sx={{
            flex: 1,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            pb: 4,
            pt: { xs: 10, md: 6 }, // Clearance for floating buttons
          }}
        >
          <Container maxWidth="md" sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
            {!hasMessages ? (
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 3,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: appleEase }}
                >
                  <Avatar
                    sx={{
                      width: { xs: 64, md: 80 },
                      height: { xs: 64, md: 80 },
                      bgcolor: "primary.main",
                      mb: 2,
                      boxShadow: `0 8px 32px ${theme.palette.primary.main}33`,
                    }}
                  >
                    <SmartToyOutlinedIcon sx={{ fontSize: { xs: 28, md: 36 }, color: "#fff" }} />
                  </Avatar>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: appleEase }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 700, mb: 1, letterSpacing: "-0.02em" }}>
                    Shankar&apos;s AI Agent
                  </Typography>
                  <Typography color="text.secondary" sx={{ maxWidth: 500, mx: "auto", fontSize: "1.1rem" }}>
                    Assistant specialized in Shankar&apos;s career, skills, and projects. Ask me anything.
                  </Typography>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: appleEase }}
                >
                  <Stack direction="row" spacing={1.5} sx={{ mt: 2, flexWrap: "wrap", justifyContent: "center", gap: 1.5 }}>
                    <IconButton component="a" href="https://linkedin.com" target="_blank" color="inherit">
                      <LinkedInIcon />
                    </IconButton>
                  </Stack>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Stack 
                    direction="row" 
                    spacing={1} 
                    sx={{ 
                      mt: 4, 
                      flexWrap: "wrap", 
                      justifyContent: "center",
                      maxWidth: 600,
                      mx: "auto"
                    }}
                  >
                    {suggestedPrompts.map((prompt, i) => (
                      <Chip
                        key={i}
                        label={prompt}
                        onClick={() => handleSuggestedPrompt(prompt)}
                        sx={{
                          py: 2.2,
                          px: 1,
                          fontSize: "0.85rem",
                          fontWeight: 500,
                          color: isLight ? "text.primary" : "inherit",
                          bgcolor: isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.05)",
                          "&:hover": { bgcolor: "primary.main", color: "#fff" },
                          cursor: "pointer",
                          transition: "all 0.2s",
                          mb: 1,
                        }}
                      />
                    ))}
                  </Stack>
                </motion.div>
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3, pt: 4 }}>
                <AnimatePresence initial={false}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: appleEase }}
                    >
                      <MessageBubble
                        msg={{
                          role: msg.role === "user" ? "user" : "agent",
                          text: getMessageText(msg),
                        }}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
                {(status === "submitted" || (status === "streaming" && !getMessageText(messages[messages.length - 1]))) && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <Box sx={{ ml: 2 }}>
                      <TypingDots />
                    </Box>
                  </motion.div>
                )}
                <div ref={bottomRef} />
              </Box>
            )}
          </Container>
        </Box>

        {/* Input area */}
        <Box
          sx={{
            px: { xs: 2.5, md: 4 },
            pb: { xs: 3, md: 5 },
            pt: 2,
            position: "relative",
          }}
        >
          <Container maxWidth="md">
            <Box
              sx={{
                position: "relative",
                bgcolor: isLight ? "rgba(255,255,255,0.8)" : "rgba(30,30,30,0.6)",
                backdropFilter: "blur(20px)",
                borderRadius: "28px",
                px: 1.5,
                py: 0.5,
                border: `1px solid ${theme.palette.divider}`,
                boxShadow: isLight ? "0 10px 40px rgba(0,0,0,0.04)" : "0 10px 40px rgba(0,0,0,0.25)",
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                {hasMessages && (
                  <Tooltip title="Reset chat">
                    <IconButton onClick={handleReset} sx={{ color: "text.secondary", p: 1.2 }}>
                      <AddCommentOutlinedIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                  </Tooltip>
                )}
                <TextField
                  inputRef={inputRef}
                  fullWidth
                  multiline
                  maxRows={4}
                  placeholder="Ask about Shankar&apos;s experience..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  autoFocus
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: "1rem",
                      py: 1.5,
                      px: 1.5,
                      "& fieldset": { border: "none" },
                    },
                  }}
                />
                <IconButton
                  onClick={() => (isLoading ? stop() : send(input))}
                  sx={{
                    bgcolor: "primary.main",
                    color: "#fff",
                    p: 1.2,
                    ml: 1,
                    "&:hover": { bgcolor: "primary.dark" },
                    boxShadow: `0 4px 12px ${theme.palette.primary.main}44`,
                  }}
                >
                  <SendIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>
    </>
  );
}
