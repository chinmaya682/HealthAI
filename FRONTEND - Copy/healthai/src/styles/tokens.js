export const colors = {
  primary: "#3B82F6",
  accent: "#7DA7FF",
  button: "#2563EB",
  cyan: "#06B6D4",
  bg: "#F8FAFC",
  bgSecondary: "#EEF2FF",
  glass: "rgba(255,255,255,0.65)",
  glassDark: "rgba(255,255,255,0.45)",
  border: "rgba(255,255,255,0.35)",
  borderSubtle: "rgba(148,163,184,0.2)",
  text: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#6B7280",
  success: "#22C55E",
  danger: "#EF4444",
  warning: "#F59E0B",
};

export const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Poppins', sans-serif; background: ${colors.bg}; color: ${colors.text}; overflow-x: hidden; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(148,163,184,0.4); border-radius: 99px; }
  .glass { background: ${colors.glass}; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,0.35); }
  .gradient-blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; z-index: 0; }
  input, textarea, select { outline: none; font-family: 'Poppins', sans-serif; }
  button { cursor: pointer; font-family: 'Poppins', sans-serif; border: none; }
  * { transition: color 0.2s, background 0.2s, border-color 0.2s, opacity 0.2s; }
`;
