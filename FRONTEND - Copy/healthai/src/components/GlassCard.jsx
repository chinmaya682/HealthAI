import { motion } from "framer-motion";

export default function GlassCard({ children, style = {}, className = "", onClick }) {
  return (
    <motion.div
      className={`glass ${className}`}
      style={{
        borderRadius: 20,
        padding: "1.5rem",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
      whileHover={{ y: -2, boxShadow: "0 20px 60px rgba(59,130,246,0.08)" }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
