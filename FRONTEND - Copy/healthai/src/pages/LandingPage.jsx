import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity, Brain, MessageSquare, Image, Calendar, Shield,
  ArrowRight, Star, ChevronDown, Heart, Droplets, Moon,
} from "lucide-react";
import {
  AreaChart, Area, ResponsiveContainer,
} from "recharts";
import { colors } from "../styles/tokens";
import { heartRateData, testimonials, faqs } from "../data";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { HealthBadge } from "../components/UI";
import Footer from "../components/Footer";

const stats = [
  { value: "2M+", label: "Patients Monitored" },
  { value: "94.7%", label: "AI Accuracy" },
  { value: "500+", label: "Partner Doctors" },
  { value: "15min", label: "Avg Response Time" },
];

const features = [
  { icon: Brain, title: "AI Disease Prediction", desc: "Advanced ML models trained on millions of clinical records to identify health risks with precision.", color: colors.primary },
  { icon: Activity, title: "Real-time Monitoring", desc: "Continuous health tracking with smart alerts for anomalies in your vital signs.", color: colors.cyan },
  { icon: MessageSquare, title: "24/7 Health Assistant", desc: "Conversational AI that answers health questions, triages symptoms, and guides care decisions.", color: "#8B5CF6" },
  { icon: Image, title: "Medical Imaging AI", desc: "Analyze X-rays, MRIs and CT scans with radiologist-grade accuracy from your device.", color: "#10B981" },
  { icon: Calendar, title: "Smart Appointments", desc: "Intelligent scheduling with top specialists, adapted to your health history and urgency.", color: colors.warning },
  { icon: Shield, title: "HIPAA Compliant", desc: "Enterprise-grade security with end-to-end encryption protecting your most sensitive data.", color: "#EF4444" },
];

function FAQItem({ faq }) {
  const [open, setOpen] = useState(false);
  return (
    <GlassCard
      style={{ marginBottom: 12, cursor: "pointer", padding: "1.25rem 1.5rem" }}
      onClick={() => setOpen(!open)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontSize: 15, fontWeight: 500, color: colors.text }}>{faq.q}</p>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={18} color={colors.textMuted} />
        </motion.div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.p
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            style={{
              fontSize: 14,
              color: colors.textSecondary,
              marginTop: 12,
              lineHeight: 1.7,
              overflow: "hidden",
            }}
          >
            {faq.a}
          </motion.p>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

export default function LandingPage({ setPage }) {
  return (
    <div>
      {/* ── Hero ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 2rem 80px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <HealthBadge label="Trusted by 2M+ patients worldwide" color={colors.primary} />
            <h1
              style={{
                fontSize: "clamp(2.8rem,6vw,4.5rem)",
                fontWeight: 700,
                color: colors.text,
                lineHeight: 1.1,
                margin: "28px 0 24px",
                letterSpacing: "-0.04em",
              }}
            >
              Healthcare, reimagined
              <br />
              <span
                style={{
                  background: `linear-gradient(135deg, ${colors.primary}, ${colors.cyan})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                with intelligence
              </span>
            </h1>
            <p
              style={{
                fontSize: 18,
                color: colors.textSecondary,
                lineHeight: 1.75,
                maxWidth: 600,
                margin: "0 auto 40px",
                fontWeight: 400,
              }}
            >
              Predict diseases early, monitor vitals continuously, consult AI anytime. The complete
              health platform built for the way modern medicine works.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <PrimaryButton icon={ArrowRight} onClick={() => setPage("login")} size="lg">
                Get Started Free
              </PrimaryButton>
              <PrimaryButton icon={Activity} onClick={() => setPage("dashboard")} size="lg" variant="ghost">
                View Dashboard
              </PrimaryButton>
            </div>
          </motion.div>

          {/* Hero Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ marginTop: 60 }}
          >
            <GlassCard style={{ maxWidth: 700, margin: "0 auto", padding: "2rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  { icon: Heart, label: "Heart Rate", value: "72 bpm", color: "#EF4444" },
                  { icon: Activity, label: "Steps Today", value: "8,240", color: colors.primary },
                  { icon: Droplets, label: "Hydration", value: "1.8 L", color: colors.cyan },
                  { icon: Moon, label: "Sleep", value: "7h 12m", color: "#8B5CF6" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    style={{
                      textAlign: "center",
                      padding: 16,
                      borderRadius: 16,
                      background: `${item.color}08`,
                    }}
                  >
                    <item.icon size={24} color={item.color} style={{ marginBottom: 8 }} />
                    <p style={{ fontSize: 11, color: colors.textMuted, marginBottom: 4 }}>{item.label}</p>
                    <p style={{ fontSize: 18, fontWeight: 700, color: colors.text }}>{item.value}</p>
                  </motion.div>
                ))}
              </div>
              <div style={{ marginTop: 20 }}>
                <p style={{ fontSize: 12, color: colors.textMuted, marginBottom: 8 }}>
                  Heart Rate — Last 7 hours
                </p>
                <ResponsiveContainer width="100%" height={80}>
                  <AreaChart data={heartRateData}>
                    <defs>
                      <linearGradient id="hrHero" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.primary} stopOpacity={0.2} />
                        <stop offset="95%" stopColor={colors.primary} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={colors.primary}
                      strokeWidth={2}
                      fill="url(#hrHero)"
                      dot={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section style={{ padding: "80px 2rem", background: colors.bgSecondary }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 24,
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              style={{ textAlign: "center" }}
            >
              <p
                style={{
                  fontSize: "2.5rem",
                  fontWeight: 700,
                  color: colors.primary,
                  letterSpacing: "-0.04em",
                }}
              >
                {s.value}
              </p>
              <p style={{ fontSize: 14, color: colors.textSecondary, marginTop: 4 }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ padding: "100px 2rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <HealthBadge label="Platform Features" color={colors.cyan} />
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: 700,
                color: colors.text,
                margin: "20px 0 16px",
                letterSpacing: "-0.03em",
              }}
            >
              Everything you need
            </h2>
            <p style={{ fontSize: 16, color: colors.textSecondary, maxWidth: 500, margin: "0 auto" }}>
              A complete healthcare ecosystem powered by state-of-the-art AI
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard style={{ height: "100%" }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      background: `${f.color}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: 20,
                    }}
                  >
                    <f.icon size={22} color={f.color} />
                  </div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: colors.text, marginBottom: 10 }}>
                    {f.title}
                  </h3>
                  <p style={{ fontSize: 14, color: colors.textSecondary, lineHeight: 1.7 }}>{f.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ padding: "100px 2rem", background: colors.bgSecondary }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <HealthBadge label="Testimonials" color={colors.primary} />
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: 700,
                color: colors.text,
                margin: "20px 0",
                letterSpacing: "-0.03em",
              }}
            >
              Trusted by thousands
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard style={{ height: "100%" }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                    {Array(t.rating)
                      .fill(0)
                      .map((_, j) => (
                        <Star key={j} size={14} color={colors.warning} fill={colors.warning} />
                      ))}
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      color: colors.textSecondary,
                      lineHeight: 1.75,
                      marginBottom: 20,
                      fontStyle: "italic",
                    }}
                  >
                    "{t.text}"
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      borderTop: `1px solid ${colors.borderSubtle}`,
                      paddingTop: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 18,
                        background: `${colors.primary}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 13,
                        fontWeight: 700,
                        color: colors.primary,
                      }}
                    >
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>{t.name}</p>
                      <p style={{ fontSize: 12, color: colors.textMuted }}>{t.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: "100px 2rem" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2
              style={{
                fontSize: "2.5rem",
                fontWeight: 700,
                color: colors.text,
                letterSpacing: "-0.03em",
              }}
            >
              Frequently asked
            </h2>
          </div>
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <FAQItem faq={faq} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section
        style={{
          padding: "80px 2rem",
          textAlign: "center",
          background: `linear-gradient(135deg, ${colors.primary}08, ${colors.cyan}06)`,
        }}
      >
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: 700,
              color: colors.text,
              marginBottom: 16,
              letterSpacing: "-0.03em",
            }}
          >
            Stay informed about your health
          </h2>
          <p style={{ fontSize: 15, color: colors.textSecondary, marginBottom: 32 }}>
            Join our newsletter for weekly health insights, research updates, and platform news.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <input
              placeholder="Enter your email"
              style={{
                padding: "14px 20px",
                borderRadius: 12,
                border: `1px solid ${colors.borderSubtle}`,
                background: colors.glass,
                fontSize: 14,
                width: 280,
                color: colors.text,
                backdropFilter: "blur(10px)",
              }}
            />
            <PrimaryButton icon={ArrowRight}>Subscribe</PrimaryButton>
          </div>
        </div>
      </section>

      <Footer setPage={setPage} />
    </div>
  );
}
