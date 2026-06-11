import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Heart, Activity, Moon, TrendingUp, Droplets, Plus,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";
import { colors } from "../styles/tokens";
import { heartRateData, weeklyStepsData, activities } from "../data";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { StatCard, SkeletonLoader, HealthBadge } from "../components/UI";

export default function DashboardPage() {
  const [waterCount, setWaterCount] = useState(6);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const activityColors = {
    danger: "#EF4444",
    primary: colors.primary,
    success: colors.success,
    purple: "#8B5CF6",
  };

  const activityIcons = { danger: Heart, primary: Droplets, success: Activity, purple: Moon };

  return (
    <div style={{ padding: "24px 32px 48px" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
          Good morning, John
        </h1>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Here's your health overview for today
        </p>
      </div>

      {/* Top Stats */}
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}
      >
        {loading ? (
          [1, 2, 3, 4].map((i) => <SkeletonLoader key={i} height={110} />)
        ) : (
          <>
            <StatCard icon={Heart} label="Heart Rate" value="74 bpm" trend="+2% vs yesterday" color="#EF4444" />
            <StatCard icon={Activity} label="Steps Today" value="8,240" trend="82% of goal" color={colors.primary} />
            <StatCard icon={Moon} label="Sleep" value="7h 24m" trend="Good quality" color="#8B5CF6" />
            <StatCard icon={TrendingUp} label="Health Score" value="87" trend="+3 this week" color={colors.success} />
          </>
        )}
      </div>

      {/* Row 2: Heart Rate + Water */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginBottom: 16 }}>
        <GlassCard>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <p style={{ fontSize: 13, color: colors.textMuted, fontWeight: 500 }}>HEART RATE</p>
              <p style={{ fontSize: 22, fontWeight: 700, color: colors.text }}>
                74 <span style={{ fontSize: 14, fontWeight: 400, color: colors.textMuted }}>bpm</span>
              </p>
            </div>
            <HealthBadge label="Normal" color={colors.success} />
          </div>
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={heartRateData}>
              <defs>
                <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: colors.textMuted }} axisLine={false} tickLine={false} />
              <YAxis domain={[55, 100]} tick={{ fontSize: 11, fill: colors.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: colors.glass,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 12,
                  fontSize: 12,
                  backdropFilter: "blur(12px)",
                }}
              />
              <Area type="monotone" dataKey="value" stroke="#EF4444" strokeWidth={2.5} fill="url(#hrGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Water Tracker */}
        <GlassCard>
          <p style={{ fontSize: 13, color: colors.textMuted, fontWeight: 500, marginBottom: 8 }}>HYDRATION</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: colors.text, marginBottom: 4 }}>
            {(waterCount * 250 / 1000).toFixed(1)} L
          </p>
          <p style={{ fontSize: 12, color: colors.textMuted, marginBottom: 20 }}>of 2.5 L daily goal</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 20 }}>
            {Array(8).fill(0).map((_, i) => (
              <motion.div key={i} whileHover={{ scale: 1.1 }} onClick={() => setWaterCount(i + 1)} style={{ cursor: "pointer" }}>
                <Droplets
                  size={28}
                  color={i < waterCount ? colors.cyan : "rgba(148,163,184,0.3)"}
                  fill={i < waterCount ? `${colors.cyan}40` : "transparent"}
                />
              </motion.div>
            ))}
          </div>
          <PrimaryButton
            icon={Plus}
            onClick={() => setWaterCount(Math.min(8, waterCount + 1))}
            variant="secondary"
            size="sm"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Add Glass (250ml)
          </PrimaryButton>
        </GlassCard>
      </div>

      {/* Row 3: Steps + BMI */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 16 }}>
        <GlassCard style={{ gridColumn: "span 2" }}>
          <p style={{ fontSize: 13, color: colors.textMuted, fontWeight: 500, marginBottom: 4 }}>WEEKLY STEPS</p>
          <p style={{ fontSize: 22, fontWeight: 700, color: colors.text, marginBottom: 20 }}>
            {weeklyStepsData.reduce((s, d) => s + d.steps, 0).toLocaleString()}{" "}
            <span style={{ fontSize: 14, fontWeight: 400, color: colors.textMuted }}>this week</span>
          </p>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={weeklyStepsData} barSize={24}>
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: colors.textMuted }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: colors.glass,
                  border: `1px solid ${colors.border}`,
                  borderRadius: 12,
                  fontSize: 12,
                  backdropFilter: "blur(12px)",
                }}
              />
              <Bar dataKey="steps" radius={[6, 6, 0, 0]} fill={colors.primary} fillOpacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* BMI */}
        <GlassCard>
          <p style={{ fontSize: 13, color: colors.textMuted, fontWeight: 500, marginBottom: 8 }}>BMI TRACKER</p>
          <p style={{ fontSize: 36, fontWeight: 700, color: colors.text }}>22.4</p>
          <HealthBadge label="Healthy Weight" color={colors.success} />
          <div style={{ marginTop: 20 }}>
            {[
              { label: "Underweight", range: "< 18.5", active: false },
              { label: "Normal", range: "18.5–24.9", active: true },
              { label: "Overweight", range: "25–29.9", active: false },
            ].map((r, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "6px 0",
                  borderBottom: i < 2 ? `1px solid ${colors.borderSubtle}` : "none",
                }}
              >
                <span style={{ fontSize: 12, color: r.active ? colors.success : colors.textMuted, fontWeight: r.active ? 600 : 400 }}>
                  {r.label}
                </span>
                <span style={{ fontSize: 11, color: colors.textMuted }}>{r.range}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Recent Activity */}
      <GlassCard>
        <p style={{ fontSize: 13, color: colors.textMuted, fontWeight: 500, marginBottom: 20 }}>
          RECENT ACTIVITY
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {activities.map((a, i) => {
            const IconComp = activityIcons[a.colorKey];
            const col = activityColors[a.colorKey];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                style={{ display: "flex", alignItems: "center", gap: 16 }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    background: `${col}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconComp size={18} color={col} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 500, color: colors.text }}>{a.label}</p>
                  <p style={{ fontSize: 12, color: colors.textMuted }}>{a.time}</p>
                </div>
                <span style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>{a.value}</span>
              </motion.div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}
