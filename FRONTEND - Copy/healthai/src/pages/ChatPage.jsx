import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Brain, Mic, Send } from "lucide-react";
import { colors } from "../styles/tokens";
import { chatMessages, suggestedPrompts } from "../data";

export default function ChatPage() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  const send = (text) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        role: "user",
        content: msg,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content:
            "Thank you for sharing that. Based on what you've described, I recommend monitoring your symptoms closely. Staying hydrated, maintaining a regular sleep schedule, and reducing stress can be beneficial. If symptoms worsen or persist for more than 3 days, please consult a healthcare professional promptly.",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1800);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div style={{ height: "calc(100vh - 80px)", display: "flex" }}>
      {/* History Sidebar */}
      <div
        style={{
          width: 260,
          borderRight: `1px solid ${colors.borderSubtle}`,
          padding: "24px 16px",
          overflowY: "auto",
        }}
      >
        <p
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: colors.textMuted,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 12,
          }}
        >
          Conversations
        </p>
        {["Headache & fatigue", "Sleep issues", "Diet advice", "Blood pressure query"].map((c, i) => (
          <motion.div
            key={i}
            whileHover={{ x: 2 }}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              cursor: "pointer",
              marginBottom: 4,
              background: i === 0 ? `${colors.primary}10` : "transparent",
            }}
          >
            <p
              style={{
                fontSize: 13,
                fontWeight: i === 0 ? 600 : 400,
                color: i === 0 ? colors.primary : colors.textSecondary,
              }}
            >
              {c}
            </p>
            <p style={{ fontSize: 11, color: colors.textMuted, marginTop: 2 }}>
              {i === 0 ? "Just now" : `${i} day${i > 1 ? "s" : ""} ago`}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: "0 32px",
          maxWidth: 760,
        }}
      >
        {/* Messages */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "24px 0",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: "flex",
                gap: 12,
                flexDirection: msg.role === "user" ? "row-reverse" : "row",
                alignItems: "flex-end",
              }}
            >
              {msg.role === "assistant" && (
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: `${colors.primary}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Brain size={18} color={colors.primary} />
                </div>
              )}
              <div style={{ maxWidth: "75%" }}>
                <div
                  className="glass"
                  style={{
                    padding: "12px 16px",
                    borderRadius:
                      msg.role === "user" ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
                    background:
                      msg.role === "user"
                        ? `linear-gradient(135deg, ${colors.button}, ${colors.primary})`
                        : "rgba(255,255,255,0.65)",
                    border: msg.role === "user" ? "none" : `1px solid rgba(255,255,255,0.35)`,
                  }}
                >
                  <p
                    style={{
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: msg.role === "user" ? "#fff" : colors.text,
                    }}
                  >
                    {msg.content}
                  </p>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: colors.textMuted,
                    marginTop: 4,
                    textAlign: msg.role === "user" ? "right" : "left",
                  }}
                >
                  {msg.time}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: "flex", gap: 12, alignItems: "flex-end" }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: `${colors.primary}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Brain size={18} color={colors.primary} />
              </div>
              <div
                className="glass"
                style={{ padding: "16px 20px", borderRadius: "4px 18px 18px 18px" }}
              >
                <div style={{ display: "flex", gap: 4 }}>
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: 3,
                        background: colors.primary,
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length < 4 && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
            {suggestedPrompts.map((p, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => send(p)}
                style={{
                  padding: "8px 16px",
                  borderRadius: 20,
                  background: `${colors.primary}10`,
                  color: colors.primary,
                  fontSize: 12,
                  fontWeight: 500,
                  border: `1px solid ${colors.primary}25`,
                }}
              >
                {p}
              </motion.button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div
          className="glass"
          style={{
            padding: "12px 16px",
            borderRadius: 18,
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 24,
          }}
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask about your health..."
            style={{
              flex: 1,
              background: "none",
              border: "none",
              fontSize: 14,
              color: colors.text,
              padding: "4px 0",
            }}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: "rgba(148,163,184,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
            }}
          >
            <Mic size={16} color={colors.textMuted} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => send()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: colors.button,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
            }}
          >
            <Send size={16} color="#fff" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
