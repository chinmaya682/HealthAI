import { motion } from "framer-motion";
import { colors } from "../styles/tokens";

export default function PrimaryButton({
  children,
  icon: Icon,
  onClick,
  style = {},
  variant = "primary",
  size = "md",
}) {
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    fontFamily: "Poppins",
    fontWeight: 500,
    borderRadius: 12,
    cursor: "pointer",
    border: "none",
    transition: "all 0.2s",
  };

  const sizes = {
    sm: { padding: "8px 16px", fontSize: 13 },
    md: { padding: "12px 24px", fontSize: 14 },
    lg: { padding: "16px 32px", fontSize: 16 },
  };

  const variants = {
    primary: { background: colors.button, color: "#fff" },
    secondary: { background: "rgba(59,130,246,0.1)", color: colors.primary },
    ghost: { background: "transparent", color: colors.textSecondary, border: `1px solid ${colors.borderSubtle}` },
    danger: { background: "#EF4444", color: "#fff" },
  };

  const iconSize = size === "sm" ? 14 : size === "lg" ? 18 : 16;

  return (
    <motion.button
      whileHover={{ scale: 1.02, opacity: 0.92 }}
      whileTap={{ scale: 0.97 }}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      onClick={onClick}
    >
      {Icon && <Icon size={iconSize} />}
      {children}
    </motion.button>
  );
}
