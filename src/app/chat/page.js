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
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import StopOutlinedIcon from "@mui/icons-material/StopOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import AddCommentOutlinedIcon from "@mui/icons-material/AddCommentOutlined";
import ContentCopyOutlinedIcon from "@mui/icons-material/ContentCopyOutlined";
import CheckIcon from "@mui/icons-material/Check";
import Link from "next/link";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { appleEase } from "@/utils/animations";

const suggestedPrompts = [
  "Tell me about your experience",
  "What are your core skills?",
  "Have you worked with AI?",
  "Why should we hire you?",
  "What projects have you built?",
  "How can I contact you?",
];

function TypingDots() {
  return (
    <Stack direction="row" spacing={1} alignItems="center" sx={{ py: 0.5 }}>
      <Stack direction="row" spacing={0.6}>
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: "primary.main",
              opacity: 0.5,
              animation: "typingPulse 1.2s ease-in-out infinite",
              animationDelay: `${i * 0.2}s`,
              "@keyframes typingPulse": {
                "0%, 100%": { opacity: 0.3 },
                "50%": { opacity: 0.8 },
              },
            }}
          />
        ))}
      </Stack>
      <Typography
        sx={{
          fontSize: "0.75rem",
          color: "text.secondary",
          fontFamily: "var(--font-geist-mono)",
          letterSpacing: "0.02em",
        }}
      >
        Thinking...
      </Typography>
    </Stack>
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
        px: { xs: 2, md: 0 },
        "&:hover .copy-btn": { opacity: 1 },
        "@media (hover: none)": {
          "& .copy-btn": { opacity: 0.4 },
        },
      }}
    >
      {isAgent && (
        <Avatar
          sx={{
            width: 28,
            height: 28,
            bgcolor: "primary.main",
            mt: 0.5,
            flexShrink: 0,
          }}
        >
          <SmartToyOutlinedIcon sx={{ fontSize: 15, color: "#fff" }} />
        </Avatar>
      )}
      <Box sx={{ position: "relative", maxWidth: "85%" }}>
        <Box
          sx={{
            px: 2,
            py: 1.5,
            borderRadius: isAgent
              ? "4px 18px 18px 18px"
              : "18px 4px 18px 18px",
            bgcolor: isAgent
              ? isLight
                ? "grey.100"
                : "rgba(255,255,255,0.06)"
              : "primary.main",
            wordBreak: "break-word",
            overflowWrap: "break-word",
          }}
        >
          {isAgent ? (
            <MarkdownRenderer>{msg.text}</MarkdownRenderer>
          ) : (
            <Typography
              sx={{
                fontSize: "0.9rem",
                lineHeight: 1.65,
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
            aria-label={copied ? "Copied" : "Copy message"}
            sx={{
              position: "absolute",
              bottom: -4,
              right: -4,
              opacity: 0,
              transition: "opacity 0.2s ease",
              color: copied ? "#34c759" : "text.secondary",
              width: 26,
              height: 26,
              bgcolor: isLight
                ? "rgba(255,255,255,0.9)"
                : "rgba(30,30,30,0.9)",
              border: `1px solid ${theme.palette.divider}`,
              backdropFilter: "blur(8px)",
              "&:hover": {
                bgcolor: isLight
                  ? "rgba(255,255,255,1)"
                  : "rgba(40,40,40,1)",
              },
            }}
          >
            {copied ? (
              <CheckIcon sx={{ fontSize: 13 }} />
            ) : (
              <ContentCopyOutlinedIcon sx={{ fontSize: 13 }} />
            )}
          </IconButton>
        )}
      </Box>
    </Box>
  );
});

function useKeyboardHeight() {
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const vv = window.visualViewport;
    if (!vv) return;

    const onResize = () => {
      const kbHeight = window.innerHeight - vv.height;
      setKeyboardHeight(kbHeight > 0 ? kbHeight : 0);
    };

    vv.addEventListener("resize", onResize);
    vv.addEventListener("scroll", onResize);

    return () => {
      vv.removeEventListener("resize", onResize);
      vv.removeEventListener("scroll", onResize);
    };
  }, []);

  return keyboardHeight;
}

function getMessageText(msg) {
  return (msg.parts ?? [])
    .filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("");
}

export default function ChatPage() {
  const { messages, status, sendMessage, setMessages, error, stop } =
    useChat({
      experimental_throttle: 50,
    });
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const isNearBottom = useRef(true);
  const theme = useTheme();
  const isLight = theme.palette.mode === "light";

  const keyboardHeight = useKeyboardHeight();
  const isLoading = status === "streaming" || status === "submitted";

  const scrollTicking = useRef(false);
  const handleScroll = useCallback(() => {
    if (scrollTicking.current) return;
    scrollTicking.current = true;
    requestAnimationFrame(() => {
      const el = scrollContainerRef.current;
      if (el) {
        const threshold = 100;
        const atBottom =
          el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
        isNearBottom.current = atBottom;
      }
      scrollTicking.current = false;
    });
  }, []);

  useEffect(() => {
    if (isNearBottom.current) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (keyboardHeight > 0 && isNearBottom.current) {
      requestAnimationFrame(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [keyboardHeight]);

  useEffect(() => {
    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (isDesktop) {
      inputRef.current?.focus();
    }
  }, []);

  const send = (text) => {
    if (!text.trim() || isLoading) return;
    sendMessage({ text: text.trim() });
    setInput("");
    isNearBottom.current = true;
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const handleSuggestedPrompt = (prompt) => {
    sendMessage({ text: prompt });
    isNearBottom.current = true;
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    if (isDesktop) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleRetry = () => {
    const lastUserMsg = [...messages]
      .reverse()
      .find((m) => m.role === "user");
    if (lastUserMsg) {
      const text = getMessageText(lastUserMsg);
      if (text) sendMessage({ text });
    }
  };

  const hasMessages = messages.length > 0;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: keyboardHeight,
        overflowX: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: { xs: 1.5, md: 3 },
          py: 1,
          borderBottom: `0.5px solid ${theme.palette.divider}`,
          bgcolor: isLight
            ? "rgba(251,251,253,0.8)"
            : "rgba(0,0,0,0.8)",
          backdropFilter: "blur(20px)",
          position: "relative",
          zIndex: 10,
        }}
      >
        <IconButton
          component={Link}
          href="/"
          aria-label="Back to portfolio"
          sx={{
            color: "text.secondary",
            width: { xs: 44, md: 32 },
            height: { xs: 44, md: 32 },
            "&:hover": { color: "text.primary" },
          }}
        >
          <ArrowBackIcon sx={{ fontSize: 18 }} />
        </IconButton>

        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography
            sx={{
              fontFamily: "var(--font-inter)",
              fontWeight: 600,
              fontSize: "0.85rem",
              color: "text.primary",
            }}
          >
            Shankar&apos;s Agent
          </Typography>
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: "#34c759",
            }}
          />
        </Stack>

        {hasMessages ? (
          <IconButton
            onClick={handleReset}
            aria-label="New conversation"
            sx={{
              color: "text.secondary",
              width: { xs: 44, md: 32 },
              height: { xs: 44, md: 32 },
              "&:hover": { color: "text.primary" },
            }}
          >
            <AddCommentOutlinedIcon sx={{ fontSize: 17 }} />
          </IconButton>
        ) : (
          <Box sx={{ width: { xs: 44, md: 32 } }} />
        )}
      </Box>

      {/* Loading progress bar */}
      {isLoading && (
        <LinearProgress
          sx={{
            height: 2,
            flexShrink: 0,
            zIndex: 11,
            "& .MuiLinearProgress-bar": {
              animationDuration: "1.5s",
            },
          }}
        />
      )}

      {/* Messages area */}
      <Box
        ref={scrollContainerRef}
        onScroll={handleScroll}
        sx={{
          flex: 1,
          overflowY: "auto",
          overscrollBehavior: "contain",
          WebkitOverflowScrolling: "touch",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          zIndex: 1,
        }}
      >
        {!hasMessages ? (
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              px: 3,
              gap: 4,
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: appleEase }}
              >
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    mx: "auto",
                    mb: 2.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: isLight
                      ? "linear-gradient(135deg, rgba(0,113,227,0.1), rgba(0,113,227,0.02))"
                      : "linear-gradient(135deg, rgba(41,151,255,0.15), rgba(41,151,255,0.03))",
                  }}
                >
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: "primary.main",
                    }}
                  >
                    <SmartToyOutlinedIcon
                      sx={{ fontSize: 24, color: "#fff" }}
                    />
                  </Avatar>
                </Box>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: appleEase,
                  delay: 0.1,
                }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontFamily: "var(--font-inter)",
                    fontSize: { xs: "1.3rem", md: "1.6rem" },
                    fontWeight: 600,
                    color: "text.primary",
                    mb: 1,
                  }}
                >
                  Hi, I&apos;m Shankar&apos;s AI Agent
                </Typography>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: appleEase,
                  delay: 0.2,
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.95rem",
                    color: "text.secondary",
                    maxWidth: 480,
                    mx: "auto",
                    lineHeight: 1.6,
                  }}
                >
                  I know everything about Shankar&apos;s experience, skills,
                  and projects. Ask me anything.
                </Typography>
              </motion.div>
            </Box>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: appleEase, delay: 0.3 }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  justifyContent: "center",
                  maxWidth: 600,
                }}
              >
                {suggestedPrompts.map((prompt, i) => (
                  <Chip
                    key={i}
                    label={prompt}
                    onClick={() => handleSuggestedPrompt(prompt)}
                    sx={{
                      px: 1,
                      py: 2,
                      fontSize: "0.82rem",
                      fontFamily: "var(--font-inter)",
                      borderRadius: "12px !important",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </Box>
            </motion.div>
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              py: 2.5,
            }}
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: appleEase }}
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

            {isLoading &&
              !getMessageText(messages[messages.length - 1]) && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: appleEase }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      gap: 1.5,
                      maxWidth: 800,
                      width: "100%",
                      mx: "auto",
                      px: { xs: 2, md: 0 },
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        bgcolor: "primary.main",
                        mt: 0.5,
                        flexShrink: 0,
                      }}
                    >
                      <SmartToyOutlinedIcon
                        sx={{ fontSize: 15, color: "#fff" }}
                      />
                    </Avatar>
                    <Box
                      sx={{
                        px: 2,
                        py: 1.5,
                        borderRadius: "4px 18px 18px 18px",
                        bgcolor: isLight
                          ? "grey.100"
                          : "rgba(255,255,255,0.06)",
                        minWidth: { xs: 180, md: 240 },
                      }}
                    >
                      <TypingDots />
                      <Stack spacing={0.75} sx={{ mt: 1.5 }}>
                        <Skeleton
                          variant="text"
                          width="90%"
                          animation="wave"
                          sx={{
                            fontSize: "0.85rem",
                            bgcolor: isLight
                              ? "rgba(0,0,0,0.07)"
                              : "rgba(255,255,255,0.07)",
                          }}
                        />
                        <Skeleton
                          variant="text"
                          width="70%"
                          animation="wave"
                          sx={{
                            fontSize: "0.85rem",
                            bgcolor: isLight
                              ? "rgba(0,0,0,0.07)"
                              : "rgba(255,255,255,0.07)",
                          }}
                        />
                        <Skeleton
                          variant="text"
                          width="45%"
                          animation="wave"
                          sx={{
                            fontSize: "0.85rem",
                            bgcolor: isLight
                              ? "rgba(0,0,0,0.07)"
                              : "rgba(255,255,255,0.07)",
                          }}
                        />
                      </Stack>
                    </Box>
                  </Box>
                </motion.div>
              )}

            {status === "error" && error && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: appleEase }}
              >
                <Box
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    maxWidth: 800,
                    width: "100%",
                    mx: "auto",
                    px: { xs: 2, md: 0 },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 28,
                      height: 28,
                      bgcolor: "#ff3b30",
                      flexShrink: 0,
                    }}
                  >
                    <SmartToyOutlinedIcon
                      sx={{ fontSize: 15, color: "#fff" }}
                    />
                  </Avatar>
                  <Box
                    sx={{
                      px: 2,
                      py: 1.5,
                      borderRadius: "4px 18px 18px 18px",
                      bgcolor: isLight
                        ? "rgba(255,59,48,0.06)"
                        : "rgba(255,59,48,0.1)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.88rem",
                        color: "text.primary",
                        mb: 1,
                      }}
                    >
                      Something went wrong. Please try again.
                    </Typography>
                    <Chip
                      label="Retry"
                      size="small"
                      onClick={handleRetry}
                      sx={{
                        cursor: "pointer",
                        bgcolor: "primary.main",
                        color: "#fff",
                        "&:hover": { opacity: 0.85 },
                      }}
                    />
                  </Box>
                </Box>
              </motion.div>
            )}

            <div ref={bottomRef} />
          </Box>
        )}
      </Box>

      {/* Input area */}
      <Box
        sx={{
          px: { xs: 1.5, md: 3 },
          pt: 1.5,
          pb:
            keyboardHeight > 0
              ? 1.5
              : "calc(12px + env(safe-area-inset-bottom, 0px))",
          borderTop: `0.5px solid ${theme.palette.divider}`,
          bgcolor: isLight
            ? "rgba(251,251,253,0.8)"
            : "rgba(0,0,0,0.8)",
          backdropFilter: "blur(20px)",
          position: "relative",
          zIndex: 10,
        }}
      >
        <Box sx={{ maxWidth: 800, mx: "auto" }}>
          <Stack
            component="form"
            onSubmit={(e) => {
              e.preventDefault();
              if (isLoading) {
                stop();
              } else {
                send(input);
              }
            }}
            direction="row"
            spacing={1}
            alignItems="flex-end"
          >
            <TextField
              inputRef={inputRef}
              fullWidth
              multiline
              maxRows={4}
              placeholder="Ask about Shankar..."
              inputProps={{ "aria-label": "Chat message input" }}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              variant="outlined"
              size="small"
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "24px",
                  fontSize: "1rem",
                  color: "text.primary",
                  bgcolor: isLight
                    ? "rgba(0,0,0,0.03)"
                    : "rgba(255,255,255,0.04)",
                  py: 0.5,
                  px: 1,
                  "& fieldset": {
                    borderColor: theme.palette.divider,
                  },
                  "&:hover fieldset": {
                    borderColor: "primary.main",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 1,
                  },
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "text.secondary",
                  opacity: 1,
                },
              }}
            />
            <IconButton
              type="submit"
              disabled={!isLoading && !input.trim()}
              aria-label={isLoading ? "Stop generating" : "Send message"}
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                bgcolor: isLoading
                  ? isLight
                    ? "rgba(0,0,0,0.08)"
                    : "rgba(255,255,255,0.1)"
                  : input.trim()
                    ? "primary.main"
                    : isLight
                      ? "rgba(0,0,0,0.04)"
                      : "rgba(255,255,255,0.05)",
                color: isLoading
                  ? "text.primary"
                  : input.trim()
                    ? "#fff"
                    : "text.secondary",
                transition: "all 0.2s ease",
                flexShrink: 0,
                "&:hover": {
                  bgcolor: isLoading
                    ? isLight
                      ? "rgba(0,0,0,0.12)"
                      : "rgba(255,255,255,0.15)"
                    : input.trim()
                      ? "primary.main"
                      : isLight
                        ? "rgba(0,0,0,0.06)"
                        : "rgba(255,255,255,0.08)",
                  opacity: !isLoading && input.trim() ? 0.85 : 1,
                },
                "&.Mui-disabled": {
                  color: "text.secondary",
                },
              }}
            >
              {isLoading ? (
                <StopOutlinedIcon sx={{ fontSize: 16 }} />
              ) : (
                <SendIcon sx={{ fontSize: 16 }} />
              )}
            </IconButton>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
