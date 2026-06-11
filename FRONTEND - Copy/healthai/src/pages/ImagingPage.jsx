import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Camera, Image, Check, Download, RefreshCw, Cpu, Stethoscope } from "lucide-react";
import { colors } from "../styles/tokens";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { HealthBadge } from "../components/UI";

export default function ImagingPage() {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);

  const startAnalysis = () => {
    setFile("chest_xray_sample.jpg");
    setAnalyzing(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 8;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setAnalyzing(false);
        setResult({
          finding: "No acute findings",
          confidence: 96,
          areas: [
            "Lung fields — clear",
            "Cardiac silhouette — normal size",
            "Bony thorax — intact",
            "No pleural effusion detected",
          ],
        });
      }
    }, 180);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    startAnalysis();
  };

  const reset = () => { setFile(null); setResult(null); setProgress(0); };

  return (
    <div style={{ padding: "24px 32px 48px", maxWidth: 900, margin: "0 auto" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
          Medical Image Analysis
        </h1>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Upload X-rays, MRIs, or CT scans for AI-powered radiological assessment
        </p>
      </div>

      {!file ? (
        /* Upload Zone */
        <motion.div
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          animate={{
            scale: dragging ? 1.01 : 1,
            borderColor: dragging ? colors.primary : "rgba(148,163,184,0.3)",
          }}
          style={{
            border: `2px dashed ${dragging ? colors.primary : "rgba(148,163,184,0.3)"}`,
            borderRadius: 24,
            padding: "80px 40px",
            textAlign: "center",
            cursor: "pointer",
            background: dragging ? `${colors.primary}05` : "rgba(248,250,252,0.6)",
            backdropFilter: "blur(12px)",
            transition: "all 0.2s",
          }}
          onClick={startAnalysis}
        >
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: `${colors.primary}12`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
            }}
          >
            <Upload size={28} color={colors.primary} />
          </div>
          <p style={{ fontSize: 18, fontWeight: 600, color: colors.text, marginBottom: 8 }}>
            Drop your scan here
          </p>
          <p style={{ fontSize: 14, color: colors.textMuted, marginBottom: 24 }}>
            Supports DICOM, JPEG, PNG — up to 50MB
          </p>
          <PrimaryButton icon={Camera} variant="secondary">Choose File</PrimaryButton>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 32 }}>
            {["Chest X-Ray", "Brain MRI", "Abdominal CT"].map((t) => (
              <div key={t} style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(148,163,184,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 8px",
                  }}
                >
                  <Image size={20} color={colors.textMuted} />
                </div>
                <span style={{ fontSize: 12, color: colors.textMuted }}>{t}</span>
              </div>
            ))}
          </div>
        </motion.div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Scan Preview */}
          <GlassCard>
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: colors.textMuted,
                marginBottom: 16,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Uploaded Scan
            </p>
            <div
              style={{
                background: "#0F172A",
                borderRadius: 16,
                height: 280,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "radial-gradient(circle at 50% 40%, rgba(59,130,246,0.08), transparent 70%)",
                }}
              />
              <div style={{ textAlign: "center" }}>
                <Image size={48} color="rgba(148,163,184,0.4)" style={{ marginBottom: 12 }} />
                <p style={{ fontSize: 13, color: "rgba(148,163,184,0.6)" }}>chest_xray_sample.jpg</p>
              </div>
              {analyzing && (
                <div style={{ position: "absolute", bottom: 16, left: 16, right: 16 }}>
                  <div style={{ height: 3, background: "rgba(255,255,255,0.15)", borderRadius: 99 }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, ${colors.primary}, ${colors.cyan})`,
                        borderRadius: 99,
                      }}
                    />
                  </div>
                  <p
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.5)",
                      marginTop: 6,
                      textAlign: "center",
                    }}
                  >
                    Analyzing... {progress}%
                  </p>
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <PrimaryButton icon={Download} variant="ghost" size="sm">Download</PrimaryButton>
              <PrimaryButton icon={RefreshCw} variant="ghost" size="sm" onClick={reset}>New Upload</PrimaryButton>
            </div>
          </GlassCard>

          {/* Results */}
          <div>
            {analyzing ? (
              <GlassCard
                style={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                  <Cpu size={40} color={colors.primary} />
                </motion.div>
                <p style={{ fontSize: 16, fontWeight: 600, color: colors.text, marginTop: 20, marginBottom: 8 }}>
                  AI Processing
                </p>
                <p
                  style={{
                    fontSize: 13,
                    color: colors.textMuted,
                    textAlign: "center",
                    maxWidth: 200,
                  }}
                >
                  Our model is analyzing your scan with radiologist-grade precision
                </p>
              </GlassCard>
            ) : result ? (
              <div>
                <GlassCard
                  style={{
                    marginBottom: 16,
                    background: `linear-gradient(135deg, ${colors.success}08, ${colors.primary}05)`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <HealthBadge label="AI Finding" color={colors.success} />
                      <h2 style={{ fontSize: 22, fontWeight: 700, color: colors.text, marginTop: 12 }}>
                        {result.finding}
                      </h2>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontSize: 36, fontWeight: 700, color: colors.success }}>
                        {result.confidence}%
                      </p>
                      <p style={{ fontSize: 11, color: colors.textMuted }}>confidence</p>
                    </div>
                  </div>
                  <div style={{ height: 4, background: "rgba(148,163,184,0.2)", borderRadius: 99, marginTop: 16 }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${result.confidence}%` }}
                      transition={{ duration: 1 }}
                      style={{
                        height: "100%",
                        background: `linear-gradient(90deg, ${colors.success}, ${colors.cyan})`,
                        borderRadius: 99,
                      }}
                    />
                  </div>
                </GlassCard>

                <GlassCard>
                  <p style={{ fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 16 }}>
                    Detailed Findings
                  </p>
                  {result.areas.map((a, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 0",
                        borderBottom: i < result.areas.length - 1 ? `1px solid ${colors.borderSubtle}` : "none",
                      }}
                    >
                      <Check size={14} color={colors.success} />
                      <span style={{ fontSize: 13, color: colors.textSecondary }}>{a}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                    <PrimaryButton icon={Download} size="sm">Full Report</PrimaryButton>
                    <PrimaryButton icon={Stethoscope} size="sm" variant="ghost">Consult Doctor</PrimaryButton>
                  </div>
                </GlassCard>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
