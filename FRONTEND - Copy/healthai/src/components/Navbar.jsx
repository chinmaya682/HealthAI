import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Activity, Bell, LogIn } from "lucide-react";
import { colors } from "../styles/tokens";
import { Avatar } from "./UI";
import PrimaryButton from "./PrimaryButton";

const navLinks = [
  { label: "Dashboard", page: "dashboard" },
  { label: "Predict", page: "predict" },
  { label: "AI Chat", page: "chat" },
  { label: "Imaging", page: "imaging" },
  { label: "Doctors", page: "appointments" },
  { label: "Emergency", page: "emergency" },
];

export default function Navbar({ currentPage, setPage, user }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "0 2rem",
        background: scrolled ? "rgba(248,250,252,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? `1px solid ${colors.borderSubtle}` : "none",
        transition: "all 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
          onClick={() => setPage("landing")}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.cyan})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Activity size={18} color="#fff" />
          </div>
          <span style={{ fontSize: 18, fontWeight: 700, color: colors.text, letterSpacing: "-0.02em" }}>
            HealthAI
          </span>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", gap: 2 }}>
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => setPage(link.page)}
              style={{
                padding: "8px 16px",
                borderRadius: 10,
                background: currentPage === link.page ? `${colors.primary}12` : "transparent",
                color: currentPage === link.page ? colors.primary : colors.textSecondary,
                fontSize: 14,
                fontWeight: 500,
                border: "none",
                cursor: "pointer",
              }}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "rgba(148,163,184,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "none",
            }}
          >
            <Bell size={16} color={colors.textSecondary} />
          </motion.button>

          {user ? (
            <div
              style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
              onClick={() => setPage("settings")}
            >
              <Avatar initials="JD" color={colors.primary} size={34} />
              <span style={{ fontSize: 14, fontWeight: 500, color: colors.text }}>John D.</span>
            </div>
          ) : (
            <PrimaryButton icon={LogIn} onClick={() => setPage("login")} size="sm">
              Sign In
            </PrimaryButton>
          )}
        </div>
      </div>
    </motion.nav>
  );
}
