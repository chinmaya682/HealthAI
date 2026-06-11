import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, LifeBuoy, Phone, MapPin, Heart } from "lucide-react";
import { colors } from "../styles/tokens";
import { hospitals } from "../data";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { HealthBadge } from "../components/UI";

export default function EmergencyPage() {
  const [sosActive, setSosActive] = useState(false);
  const [counting, setCounting] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const triggerSOS = () => {
    setCounting(true);
    let c = 5;
    const t = setInterval(() => {
      c -= 1;
      setCountdown(c);
      if (c === 0) {
        clearInterval(t);
        setCounting(false);
        setSosActive(true);
        setCountdown(5);
      }
    }, 1000);
  };

  return (
    <div style={{ padding: "24px 32px 48px" }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <AlertTriangle size={24} color={colors.danger} />
          <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
            Emergency Services
          </h1>
        </div>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4, marginLeft: 36 }}>
          Immediate access to emergency contacts and nearby hospitals
        </p>
      </div>

      {/* Active Alert Banner */}
      {sosActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            padding: "20px 24px",
            borderRadius: 16,
            background: "#EF4444",
            marginBottom: 24,
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
            <LifeBuoy size={28} color="#fff" />
          </motion.div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Emergency Alert Sent</p>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>
              Emergency services have been notified. Help is on the way.
            </p>
          </div>
          <button
            onClick={() => setSosActive(false)}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: 8,
              padding: "8px 16px",
              color: "#fff",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </motion.div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 24 }}>
        {/* Left: SOS + Contacts */}
        <div>
          <GlassCard style={{ textAlign: "center", padding: "2.5rem 1.5rem", marginBottom: 16 }}>
            <p
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: colors.textMuted,
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: 24,
              }}
            >
              Emergency SOS
            </p>
            <div style={{ position: "relative", display: "inline-block", marginBottom: 24 }}>
              {counting && (
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  style={{
                    position: "absolute",
                    inset: -20,
                    borderRadius: "50%",
                    background: "#EF4444",
                    zIndex: 0,
                  }}
                />
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={counting ? undefined : triggerSOS}
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 60,
                  background: "linear-gradient(135deg, #EF4444, #DC2626)",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 8px 32px rgba(239,68,68,0.4)",
                }}
              >
                <LifeBuoy size={36} color="#fff" />
                <span style={{ fontSize: counting ? 22 : 13, fontWeight: 700, color: "#fff", marginTop: 4 }}>
                  {counting ? countdown : "SOS"}
                </span>
              </motion.button>
            </div>
            <p style={{ fontSize: 13, color: colors.textMuted, lineHeight: 1.6 }}>
              {counting
                ? "Release to cancel"
                : "Hold to send emergency alert to services and contacts"}
            </p>
          </GlassCard>

          {/* Emergency Contacts */}
          <GlassCard>
            <p style={{ fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
              Emergency Contacts
            </p>
            {[
              { name: "National Emergency", num: "911" },
              { name: "Poison Control", num: "1-800-222-1222" },
              { name: "Crisis Helpline", num: "988" },
            ].map((c, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 0",
                  borderBottom: i < 2 ? `1px solid ${colors.borderSubtle}` : "none",
                }}
              >
                <span style={{ fontSize: 13, color: colors.textSecondary }}>{c.name}</span>
                <a
                  href={`tel:${c.num}`}
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: colors.danger,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <Phone size={14} />
                  {c.num}
                </a>
              </div>
            ))}
          </GlassCard>
        </div>

        {/* Right: Hospitals + Advisory */}
        <div>
          <GlassCard style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: colors.text }}>Nearby Hospitals</p>
              <HealthBadge label="GPS Active" color={colors.success} />
            </div>
            {hospitals.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: 16,
                  borderRadius: 14,
                  background: "rgba(248,250,252,0.6)",
                  marginBottom: 12,
                  border: `1px solid ${colors.borderSubtle}`,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: `${colors.danger}12`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Heart size={22} color={colors.danger} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 15, fontWeight: 600, color: colors.text }}>{h.name}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 4 }}>
                    <span
                      style={{
                        fontSize: 12,
                        color: colors.textMuted,
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                      }}
                    >
                      <MapPin size={11} />
                      {h.distance}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        color: h.open ? colors.success : colors.danger,
                        fontWeight: 500,
                      }}
                    >
                      {h.open ? "Open 24h" : "Closed"}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <PrimaryButton icon={Phone} size="sm" variant="danger">Call</PrimaryButton>
                  <PrimaryButton icon={MapPin} size="sm" variant="ghost">Directions</PrimaryButton>
                </div>
              </motion.div>
            ))}
          </GlassCard>

          {/* Advisory */}
          <GlassCard
            style={{
              background: `linear-gradient(135deg, ${colors.warning}08, ${colors.danger}05)`,
              border: `1px solid ${colors.warning}25`,
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <AlertTriangle size={20} color={colors.warning} />
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 6 }}>
                  Medical Advisory
                </p>
                <p style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 1.7 }}>
                  If you or someone nearby is experiencing a life-threatening emergency, call 911
                  immediately. Do not rely solely on this application in medical emergencies. Always
                  follow the guidance of trained emergency responders.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
