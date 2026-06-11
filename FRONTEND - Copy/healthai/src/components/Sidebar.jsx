import { motion } from "framer-motion";
import {
  Home, Brain, MessageSquare, Camera, Calendar,
  AlertTriangle, Settings, Activity, Shield,
} from "lucide-react";
import { colors } from "../styles/tokens";
import GlassCard from "./GlassCard";

const navItems = [
  { icon: Home, label: "Dashboard", page: "dashboard" },
  { icon: Brain, label: "AI Predict", page: "predict" },
  { icon: MessageSquare, label: "AI Chat", page: "chat" },
  { icon: Camera, label: "Imaging", page: "imaging" },
  { icon: Calendar, label: "Appointments", page: "appointments" },
  { icon: AlertTriangle, label: "Emergency", page: "emergency" },
  { icon: Settings, label: "Settings", page: "settings" },
];

export default function Sidebar({ currentPage, setPage }) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      style={{
        width: 240,
        minHeight: "100vh",
        padding: "100px 16px 24px",
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
        borderRight: `1px solid ${colors.borderSubtle}`,
        background: "rgba(248,250,252,0.92)",
        backdropFilter: "blur(24px)",
      }}
    >
      {navItems.map((item, i) => (
        <motion.button
          key={item.page}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => setPage(item.page)}
          whileHover={{ x: 2, background: `${colors.primary}08` }}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 16px",
            borderRadius: 12,
            marginBottom: 4,
            background: currentPage === item.page ? `${colors.primary}12` : "transparent",
            color: currentPage === item.page ? colors.primary : colors.textSecondary,
            fontSize: 14,
            fontWeight: currentPage === item.page ? 600 : 400,
            border: "none",
            cursor: "pointer",
          }}
        >
          <item.icon size={18} />
          {item.label}
          {currentPage === item.page && (
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: 2,
                background: colors.primary,
                marginLeft: "auto",
              }}
            />
          )}
        </motion.button>
      ))}

      {/* Health Score Widget */}
      <div style={{ position: "absolute", bottom: 24, left: 16, right: 16 }}>
        <GlassCard
          style={{
            padding: "1rem",
            background: `linear-gradient(135deg, ${colors.primary}15, ${colors.cyan}10)`,
          }}
        >
          <Shield size={20} color={colors.primary} style={{ marginBottom: 8 }} />
          <p style={{ fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 4 }}>
            Health Score
          </p>
          <p style={{ fontSize: 24, fontWeight: 700, color: colors.primary }}>
            87
            <span style={{ fontSize: 13, fontWeight: 500, color: colors.textMuted }}>/100</span>
          </p>
          <div
            style={{
              height: 4,
              background: "rgba(148,163,184,0.2)",
              borderRadius: 99,
              marginTop: 8,
            }}
          >
            <div
              style={{
                height: "100%",
                width: "87%",
                background: `linear-gradient(90deg, ${colors.primary}, ${colors.cyan})`,
                borderRadius: 99,
              }}
            />
          </div>
        </GlassCard>
      </div>
    </motion.aside>
  );
}
