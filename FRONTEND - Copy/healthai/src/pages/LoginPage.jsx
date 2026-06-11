import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, User, Mail, Lock, Globe, Shield, Brain, Clock, Loader } from "lucide-react";
import { colors } from "../styles/tokens";
import GradientBlobs from "../components/GradientBlobs";

export default function LoginPage({ setPage, setUser }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser(true);
      setPage("dashboard");
    }, 1400);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        background: colors.bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <GradientBlobs />

      {/* Left Panel */}
      <div
        style={{
          background: `linear-gradient(145deg, ${colors.primary}15, ${colors.bgSecondary})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 1, maxWidth: 440 }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.cyan})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Activity size={20} color="#fff" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 700, color: colors.text }}>HealthAI</span>
          </div>

          <h2
            style={{
              fontSize: "2.2rem",
              fontWeight: 700,
              color: colors.text,
              lineHeight: 1.25,
              marginBottom: 20,
              letterSpacing: "-0.04em",
            }}
          >
            Your health,
            <br />
            intelligently monitored
          </h2>
          <p style={{ fontSize: 15, color: colors.textSecondary, lineHeight: 1.75, marginBottom: 40 }}>
            Join 2 million patients who trust HealthAI for daily health monitoring, early disease
            detection, and 24/7 AI-powered care.
          </p>

          {[
            { icon: Shield, t: "HIPAA & GDPR Compliant" },
            { icon: Brain, t: "94.7% AI Prediction Accuracy" },
            { icon: Clock, t: "24/7 Health Monitoring" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: `${colors.primary}12`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <f.icon size={18} color={colors.primary} />
              </div>
              <span style={{ fontSize: 14, color: colors.text, fontWeight: 500 }}>{f.t}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 80px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 380 }}>
          <h2
            style={{
              fontSize: "1.8rem",
              fontWeight: 700,
              color: colors.text,
              marginBottom: 8,
              letterSpacing: "-0.03em",
            }}
          >
            {mode === "login" ? "Welcome back" : "Create account"}
          </h2>
          <p style={{ fontSize: 14, color: colors.textSecondary, marginBottom: 32 }}>
            {mode === "login"
              ? "Sign in to your HealthAI account"
              : "Start your free health journey today"}
          </p>

          {/* Google */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            style={{
              width: "100%",
              padding: 14,
              borderRadius: 12,
              border: `1px solid ${colors.borderSubtle}`,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              fontSize: 14,
              fontWeight: 500,
              color: colors.text,
              marginBottom: 24,
              cursor: "pointer",
            }}
          >
            <Globe size={18} color="#4285F4" />
            Continue with Google
          </motion.button>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: colors.borderSubtle }} />
            <span style={{ fontSize: 12, color: colors.textMuted }}>or continue with email</span>
            <div style={{ flex: 1, height: 1, background: colors.borderSubtle }} />
          </div>

          {/* Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {mode === "register" && (
              <div>
                <label
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: colors.text,
                    marginBottom: 6,
                    display: "block",
                  }}
                >
                  Full Name
                </label>
                <div style={{ position: "relative" }}>
                  <User size={16} color={colors.textMuted} style={{ position: "absolute", left: 14, top: 14 }} />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: "12px 14px 12px 42px",
                      borderRadius: 12,
                      border: `1px solid ${colors.borderSubtle}`,
                      fontSize: 14,
                      color: colors.text,
                      background: "rgba(248,250,252,0.8)",
                    }}
                  />
                </div>
              </div>
            )}

            <div>
              <label
                style={{ fontSize: 12, fontWeight: 600, color: colors.text, marginBottom: 6, display: "block" }}
              >
                Email
              </label>
              <div style={{ position: "relative" }}>
                <Mail size={16} color={colors.textMuted} style={{ position: "absolute", left: 14, top: 14 }} />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  type="email"
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    borderRadius: 12,
                    border: `1px solid ${colors.borderSubtle}`,
                    fontSize: 14,
                    color: colors.text,
                    background: "rgba(248,250,252,0.8)",
                  }}
                />
              </div>
            </div>

            <div>
              <label
                style={{ fontSize: 12, fontWeight: 600, color: colors.text, marginBottom: 6, display: "block" }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={16} color={colors.textMuted} style={{ position: "absolute", left: 14, top: 14 }} />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  type="password"
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    borderRadius: 12,
                    border: `1px solid ${colors.borderSubtle}`,
                    fontSize: 14,
                    color: colors.text,
                    background: "rgba(248,250,252,0.8)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={submit}
            style={{
              width: "100%",
              padding: 14,
              borderRadius: 12,
              background: `linear-gradient(135deg, ${colors.button}, ${colors.primary})`,
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              marginTop: 24,
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              border: "none",
              cursor: "pointer",
            }}
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }}>
                <Loader size={18} />
              </motion.div>
            ) : mode === "login" ? (
              "Sign In"
            ) : (
              "Create Account"
            )}
          </motion.button>

          <p style={{ fontSize: 13, textAlign: "center", color: colors.textSecondary }}>
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              style={{
                background: "none",
                border: "none",
                color: colors.primary,
                fontWeight: 600,
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              {mode === "login" ? "Sign up free" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
