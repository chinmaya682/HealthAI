import { motion } from "framer-motion";
import { Check, X, Bell } from "lucide-react";
import { colors } from "../styles/tokens";
import GlassCard from "./GlassCard";

// ── Avatar ────────────────────────────────────────────────────────
export function Avatar({ initials, color = colors.primary, size = 40 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        background: `${color}20`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size / 3,
        fontWeight: 700,
        color,
        border: `2px solid ${color}30`,
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  );
}

// ── HealthBadge ───────────────────────────────────────────────────
export function HealthBadge({ label, color = colors.primary }) {
  return (
    <span
      style={{
        display: "inline-block",
        background: `${color}15`,
        color,
        fontSize: 11,
        fontWeight: 600,
        padding: "4px 12px",
        borderRadius: 99,
        border: `1px solid ${color}30`,
        letterSpacing: "0.04em",
      }}
    >
      {label}
    </span>
  );
}

// ── StatCard ──────────────────────────────────────────────────────
export function StatCard({ icon: Icon, label, value, trend, color = colors.primary }) {
  return (
    <GlassCard>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p
            style={{
              fontSize: 12,
              color: colors.textMuted,
              fontWeight: 500,
              marginBottom: 6,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            {label}
          </p>
          <p style={{ fontSize: 28, fontWeight: 700, color: colors.text }}>{value}</p>
          {trend && (
            <p style={{ fontSize: 12, color: colors.success, marginTop: 4, fontWeight: 500 }}>{trend}</p>
          )}
        </div>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={20} color={color} />
        </div>
      </div>
    </GlassCard>
  );
}

// ── SkeletonLoader ────────────────────────────────────────────────
export function SkeletonLoader({ height = 100, borderRadius = 16 }) {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      style={{
        height,
        borderRadius,
        background: "rgba(148,163,184,0.15)",
        width: "100%",
      }}
    />
  );
}

// ── ToastNotification ─────────────────────────────────────────────
export function ToastNotification({ message, type = "success", onClose }) {
  const typeConfig = {
    success: { bg: "#22C55E", icon: Check },
    error: { bg: "#EF4444", icon: X },
    info: { bg: "#3B82F6", icon: Bell },
  };
  const cfg = typeConfig[type];

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      style={{
        position: "fixed",
        top: 24,
        right: 24,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: 12,
        background: cfg.bg,
        color: "#fff",
        padding: "14px 20px",
        borderRadius: 14,
        boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
        maxWidth: 340,
        fontSize: 14,
        fontWeight: 500,
      }}
    >
      <cfg.icon size={18} />
      {message}
      <button onClick={onClose} style={{ background: "none", color: "#fff", marginLeft: "auto" }}>
        <X size={14} />
      </button>
    </motion.div>
  );
}

// ── Toggle ────────────────────────────────────────────────────────
export function Toggle({ value, onChange }) {
  return (
    <motion.button
      onClick={() => onChange(!value)}
      style={{
        width: 46,
        height: 26,
        borderRadius: 13,
        background: value ? colors.primary : "rgba(148,163,184,0.3)",
        border: "none",
        cursor: "pointer",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <motion.div
        animate={{ x: value ? 22 : 2 }}
        style={{
          width: 22,
          height: 22,
          borderRadius: 11,
          background: "#fff",
          position: "absolute",
          top: 2,
          boxShadow: "0 1px 4px rgba(0,0,0,0.15)",
        }}
      />
    </motion.button>
  );
}
