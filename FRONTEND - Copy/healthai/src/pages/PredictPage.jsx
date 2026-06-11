import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, X, Check, ChevronLeft, ArrowRight,
  Brain, Pill, BookOpen, AlertTriangle, Download,
  Calendar, RefreshCw, Loader,
} from "lucide-react";
import { colors } from "../styles/tokens";
import { symptoms } from "../data";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { HealthBadge } from "../components/UI";

export default function PredictPage() {
  const [step, setStep] = useState(1);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const filtered = symptoms.filter(
    (s) => s.toLowerCase().includes(search.toLowerCase()) && !selected.includes(s)
  );

  const analyze = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResult({
        condition: "Tension Headache",
        probability: 78,
        severity: "Mild",
        medicines: ["Ibuprofen 400mg", "Paracetamol 500mg", "Sumatriptan (if migraine-like)"],
        emergency: false,
      });
      setStep(3);
    }, 2200);
  };

  const reset = () => { setStep(1); setSelected([]); setResult(null); };

  return (
    <div style={{ padding: "24px 32px 48px", maxWidth: 860, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
          AI Disease Prediction
        </h1>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Describe your symptoms for an AI-powered health assessment
        </p>
      </div>

      {/* Stepper */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
        {["Symptoms", "Review", "Results"].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  background:
                    step > i + 1
                      ? colors.success
                      : step === i + 1
                      ? colors.primary
                      : "rgba(148,163,184,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s",
                }}
              >
                {step > i + 1 ? (
                  <Check size={14} color="#fff" />
                ) : (
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: step === i + 1 ? "#fff" : colors.textMuted,
                    }}
                  >
                    {i + 1}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: step === i + 1 ? 600 : 400,
                  color: step === i + 1 ? colors.text : colors.textMuted,
                }}
              >
                {s}
              </span>
            </div>
            {i < 2 && (
              <div
                style={{
                  flex: 1,
                  height: 1,
                  background: step > i + 1 ? colors.success : "rgba(148,163,184,0.2)",
                  margin: "0 16px",
                  transition: "all 0.3s",
                }}
              />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1 */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <GlassCard style={{ marginBottom: 16 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 12 }}>
                Search Symptoms
              </p>
              <div style={{ position: "relative" }}>
                <Search size={16} color={colors.textMuted} style={{ position: "absolute", left: 14, top: 14 }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Type a symptom..."
                  style={{
                    width: "100%",
                    padding: "12px 14px 12px 42px",
                    borderRadius: 12,
                    border: `1px solid ${colors.borderSubtle}`,
                    background: "rgba(248,250,252,0.8)",
                    fontSize: 14,
                    color: colors.text,
                  }}
                />
              </div>
              {search && (
                <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {filtered.slice(0, 6).map((s) => (
                    <motion.button
                      key={s}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => { setSelected((prev) => [...prev, s]); setSearch(""); }}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 20,
                        background: `${colors.primary}12`,
                        color: colors.primary,
                        fontSize: 13,
                        fontWeight: 500,
                        border: `1px solid ${colors.primary}30`,
                      }}
                    >
                      + {s}
                    </motion.button>
                  ))}
                </div>
              )}
            </GlassCard>

            {selected.length > 0 && (
              <GlassCard style={{ marginBottom: 16 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: colors.text, marginBottom: 12 }}>
                  Selected Symptoms ({selected.length})
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {selected.map((s) => (
                    <div
                      key={s}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 14px",
                        borderRadius: 20,
                        background: `${colors.primary}15`,
                        border: `1px solid ${colors.primary}30`,
                      }}
                    >
                      <span style={{ fontSize: 13, fontWeight: 500, color: colors.primary }}>{s}</span>
                      <button
                        onClick={() => setSelected((prev) => prev.filter((x) => x !== s))}
                        style={{ background: "none", display: "flex" }}
                      >
                        <X size={12} color={colors.primary} />
                      </button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 24 }}>
              {symptoms.filter((s) => !selected.includes(s)).slice(0, 9).map((s) => (
                <motion.button
                  key={s}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelected((prev) => [...prev, s])}
                  style={{
                    padding: 10,
                    borderRadius: 12,
                    background: "rgba(248,250,252,0.8)",
                    border: `1px solid ${colors.borderSubtle}`,
                    fontSize: 13,
                    color: colors.textSecondary,
                    textAlign: "center",
                  }}
                >
                  {s}
                </motion.button>
              ))}
            </div>

            <PrimaryButton
              icon={ArrowRight}
              onClick={() => { if (selected.length > 0) setStep(2); }}
              style={{ opacity: selected.length === 0 ? 0.4 : 1 }}
            >
              Continue ({selected.length} selected)
            </PrimaryButton>
          </motion.div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <GlassCard style={{ marginBottom: 20 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
                Review your symptoms
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                {selected.map((s) => <HealthBadge key={s} label={s} color={colors.primary} />)}
              </div>
              <div
                style={{
                  padding: 16,
                  borderRadius: 12,
                  background: `${colors.warning}10`,
                  border: `1px solid ${colors.warning}30`,
                }}
              >
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <AlertTriangle size={16} color={colors.warning} style={{ marginTop: 1 }} />
                  <p style={{ fontSize: 13, color: colors.textSecondary, lineHeight: 1.6 }}>
                    This AI analysis is for informational purposes only and does not constitute a
                    medical diagnosis. Always consult a qualified healthcare professional.
                  </p>
                </div>
              </div>
            </GlassCard>
            <div style={{ display: "flex", gap: 12 }}>
              <PrimaryButton icon={ChevronLeft} onClick={() => setStep(1)} variant="ghost">Back</PrimaryButton>
              <PrimaryButton icon={loading ? Loader : Brain} onClick={analyze}>
                {loading ? "Analyzing..." : "Run AI Analysis"}
              </PrimaryButton>
            </div>
          </motion.div>
        )}

        {/* Step 3 */}
        {step === 3 && result && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <GlassCard
              style={{
                marginBottom: 16,
                background: `linear-gradient(135deg, ${colors.primary}08, ${colors.cyan}05)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <HealthBadge label="AI Assessment Result" color={colors.primary} />
                  <h2 style={{ fontSize: 26, fontWeight: 700, color: colors.text, marginTop: 12, marginBottom: 4 }}>
                    {result.condition}
                  </h2>
                  <HealthBadge
                    label={result.severity + " Severity"}
                    color={result.severity === "Mild" ? colors.success : colors.warning}
                  />
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontSize: 42, fontWeight: 700, color: colors.primary, lineHeight: 1 }}>
                    {result.probability}%
                  </p>
                  <p style={{ fontSize: 12, color: colors.textMuted }}>match probability</p>
                </div>
              </div>
              <div style={{ height: 6, background: "rgba(148,163,184,0.2)", borderRadius: 99, marginBottom: 20 }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.probability}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  style={{
                    height: "100%",
                    background: `linear-gradient(90deg, ${colors.primary}, ${colors.cyan})`,
                    borderRadius: 99,
                  }}
                />
              </div>
            </GlassCard>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <GlassCard>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <Pill size={18} color={colors.primary} />
                  <p style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>Suggested Medicines</p>
                </div>
                {result.medicines.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 0",
                      borderBottom: i < result.medicines.length - 1 ? `1px solid ${colors.borderSubtle}` : "none",
                    }}
                  >
                    <Check size={14} color={colors.success} />
                    <span style={{ fontSize: 13, color: colors.textSecondary }}>{m}</span>
                  </div>
                ))}
              </GlassCard>

              <GlassCard>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                  <BookOpen size={18} color={colors.cyan} />
                  <p style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>Recommendations</p>
                </div>
                {["Stay hydrated", "Reduce screen exposure", "Get adequate rest", "Monitor symptoms daily"].map((r, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "10px 0",
                      borderBottom: i < 3 ? `1px solid ${colors.borderSubtle}` : "none",
                    }}
                  >
                    <ArrowRight size={14} color={colors.cyan} />
                    <span style={{ fontSize: 13, color: colors.textSecondary }}>{r}</span>
                  </div>
                ))}
              </GlassCard>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <PrimaryButton icon={Download} variant="ghost">Download PDF Report</PrimaryButton>
              <PrimaryButton icon={Calendar} variant="secondary">Book Doctor</PrimaryButton>
              <PrimaryButton icon={RefreshCw} onClick={reset} variant="ghost">New Analysis</PrimaryButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
