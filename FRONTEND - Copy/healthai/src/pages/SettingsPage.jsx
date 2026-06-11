import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Bell, Sun, Shield, Edit3, Trash2, LogOut, ChevronRight,
} from "lucide-react";
import { colors } from "../styles/tokens";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { Avatar, HealthBadge, Toggle } from "../components/UI";

export default function SettingsPage({ setUser, setPage }) {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    emergency: true,
  });
  const [darkMode, setDarkMode] = useState(false);
  const [biometric, setBiometric] = useState(true);
  const [twoFA, setTwoFA] = useState(false);

  const sections = [
    {
      title: "Profile",
      icon: User,
      items: [
        { label: "Full Name", value: "John Doe", type: "text" },
        { label: "Email", value: "john.doe@example.com", type: "text" },
        { label: "Date of Birth", value: "March 15, 1988", type: "text" },
        { label: "Blood Type", value: "O+", type: "text" },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        { label: "Email Notifications", type: "toggle", key: "email" },
        { label: "SMS Alerts", type: "toggle", key: "sms" },
        { label: "Push Notifications", type: "toggle", key: "push" },
        { label: "Emergency Alerts", type: "toggle", key: "emergency" },
      ],
    },
    {
      title: "Appearance",
      icon: Sun,
      items: [{ label: "Dark Mode", type: "toggle-single", key: "darkMode" }],
    },
    {
      title: "Security",
      icon: Shield,
      items: [
        { label: "Biometric Login", type: "toggle-single", key: "biometric" },
        { label: "Two-Factor Auth", type: "toggle-single", key: "twoFA" },
        { label: "Change Password", type: "action" },
        { label: "Active Sessions", type: "action" },
      ],
    },
  ];

  const getToggleSingleValue = (key) => {
    if (key === "darkMode") return darkMode;
    if (key === "biometric") return biometric;
    if (key === "twoFA") return twoFA;
    return false;
  };

  const setToggleSingleValue = (key, val) => {
    if (key === "darkMode") setDarkMode(val);
    else if (key === "biometric") setBiometric(val);
    else if (key === "twoFA") setTwoFA(val);
  };

  return (
    <div style={{ padding: "24px 32px 48px", maxWidth: 780, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
          Settings
        </h1>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Manage your account and preferences
        </p>
      </div>

      {/* Profile Card */}
      <GlassCard
        style={{
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          gap: 20,
        }}
      >
        <Avatar initials="JD" color={colors.primary} size={64} />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: 18, fontWeight: 700, color: colors.text }}>John Doe</p>
          <p style={{ fontSize: 14, color: colors.textMuted }}>john.doe@example.com</p>
          <div style={{ marginTop: 6 }}>
            <HealthBadge label="Premium Plan" color={colors.primary} />
          </div>
        </div>
        <PrimaryButton icon={Edit3} variant="ghost" size="sm">
          Edit Photo
        </PrimaryButton>
      </GlassCard>

      {/* Sections */}
      {sections.map((section, si) => (
        <motion.div
          key={si}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: si * 0.08 }}
        >
          <GlassCard style={{ marginBottom: 16 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 20,
                paddingBottom: 16,
                borderBottom: `1px solid ${colors.borderSubtle}`,
              }}
            >
              <section.icon size={18} color={colors.primary} />
              <p style={{ fontSize: 15, fontWeight: 600, color: colors.text }}>{section.title}</p>
            </div>

            {section.items.map((item, ii) => (
              <div
                key={ii}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "12px 0",
                  borderBottom:
                    ii < section.items.length - 1 ? `1px solid ${colors.borderSubtle}` : "none",
                }}
              >
                <span style={{ fontSize: 14, color: colors.text }}>{item.label}</span>

                {item.type === "text" && (
                  <span style={{ fontSize: 14, color: colors.textMuted }}>{item.value}</span>
                )}

                {item.type === "toggle" && (
                  <Toggle
                    value={notifications[item.key]}
                    onChange={(v) => setNotifications((p) => ({ ...p, [item.key]: v }))}
                  />
                )}

                {item.type === "toggle-single" && (
                  <Toggle
                    value={getToggleSingleValue(item.key)}
                    onChange={(v) => setToggleSingleValue(item.key, v)}
                  />
                )}

                {item.type === "action" && (
                  <PrimaryButton icon={ChevronRight} variant="ghost" size="sm">
                    {item.label === "Change Password" ? "Update" : "Manage"}
                  </PrimaryButton>
                )}
              </div>
            ))}
          </GlassCard>
        </motion.div>
      ))}

      {/* Danger Zone */}
      <GlassCard style={{ border: `1px solid ${colors.danger}25` }}>
        <p style={{ fontSize: 15, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
          Danger Zone
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <PrimaryButton
            icon={LogOut}
            variant="ghost"
            onClick={() => { setUser(false); setPage("landing"); }}
          >
            Sign Out
          </PrimaryButton>
          <PrimaryButton icon={Trash2} variant="danger" size="sm">
            Delete Account
          </PrimaryButton>
        </div>
      </GlassCard>
    </div>
  );
}
