import { Activity } from "lucide-react";
import { colors } from "../styles/tokens";
import { HealthBadge } from "./UI";

const footerCols = [
  { title: "Platform", links: ["Dashboard", "AI Predict", "AI Chat", "Imaging"] },
  { title: "Company", links: ["About", "Careers", "Press", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "HIPAA", "Security"] },
];

export default function Footer({ setPage }) {
  return (
    <footer style={{ padding: "60px 2rem 32px", borderTop: `1px solid ${colors.borderSubtle}` }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
                cursor: "pointer",
              }}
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
              <span style={{ fontSize: 18, fontWeight: 700, color: colors.text }}>HealthAI</span>
            </div>
            <p
              style={{
                fontSize: 14,
                color: colors.textSecondary,
                lineHeight: 1.7,
                maxWidth: 280,
              }}
            >
              The world's most advanced AI healthcare platform. HIPAA compliant, clinically
              validated.
            </p>
          </div>

          {footerCols.map((col) => (
            <div key={col.title}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: colors.text,
                  marginBottom: 16,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {col.title}
              </p>
              {col.links.map((link) => (
                <p
                  key={link}
                  style={{
                    fontSize: 14,
                    color: colors.textSecondary,
                    marginBottom: 10,
                    cursor: "pointer",
                  }}
                >
                  {link}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: `1px solid ${colors.borderSubtle}`,
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ fontSize: 13, color: colors.textMuted }}>
            © 2025 HealthAI. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <HealthBadge label="HIPAA" color={colors.success} />
            <HealthBadge label="GDPR" color={colors.primary} />
            <HealthBadge label="SOC 2" color={colors.cyan} />
          </div>
        </div>
      </div>
    </footer>
  );
}
