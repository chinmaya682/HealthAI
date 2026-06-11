import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Calendar, Check, ArrowRight } from "lucide-react";
import { colors } from "../styles/tokens";
import { doctors, timeSlots, specialties } from "../data";
import GlassCard from "../components/GlassCard";
import PrimaryButton from "../components/PrimaryButton";
import { Avatar } from "../components/UI";

export default function AppointmentsPage() {
  const [filter, setFilter] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [booked, setBooked] = useState(false);

  const filtered = filter === "All" ? doctors : doctors.filter((d) => d.specialty === filter);

  return (
    <div style={{ padding: "24px 32px 48px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: colors.text, letterSpacing: "-0.03em" }}>
          Book Appointment
        </h1>
        <p style={{ fontSize: 15, color: colors.textSecondary, marginTop: 4 }}>
          Find and schedule with top-rated specialists
        </p>
      </div>

      {/* Specialty Filter */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {specialties.map((s) => (
          <motion.button
            key={s}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setFilter(s)}
            style={{
              padding: "8px 18px",
              borderRadius: 20,
              border: `1px solid ${filter === s ? colors.primary : colors.borderSubtle}`,
              background: filter === s ? `${colors.primary}12` : "transparent",
              color: filter === s ? colors.primary : colors.textSecondary,
              fontSize: 13,
              fontWeight: filter === s ? 600 : 400,
            }}
          >
            {s}
          </motion.button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: selectedDoctor ? "1fr 380px" : "1fr", gap: 24 }}>
        {/* Doctor Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
            alignContent: "start",
          }}
        >
          {filtered.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard
                style={{
                  cursor: "pointer",
                  border:
                    selectedDoctor?.id === doc.id
                      ? `2px solid ${colors.primary}`
                      : `1px solid ${colors.borderSubtle}`,
                }}
                onClick={() => { setSelectedDoctor(doc); setSelectedSlot(null); setBooked(false); }}
              >
                <div style={{ display: "flex", gap: 14, marginBottom: 16 }}>
                  <Avatar initials={doc.img} color={doc.color} size={52} />
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 600, color: colors.text }}>{doc.name}</p>
                    <p style={{ fontSize: 13, color: colors.textMuted }}>{doc.specialty}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                      <Star size={12} color={colors.warning} fill={colors.warning} />
                      <span style={{ fontSize: 13, fontWeight: 600, color: colors.text }}>{doc.rating}</span>
                      <span style={{ fontSize: 12, color: colors.textMuted }}>({doc.reviews})</span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: 4,
                        background: doc.available ? colors.success : colors.danger,
                      }}
                    />
                    <span
                      style={{
                        fontSize: 12,
                        color: doc.available ? colors.success : colors.danger,
                        fontWeight: 500,
                      }}
                    >
                      {doc.available ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <span style={{ fontSize: 15, fontWeight: 700, color: colors.text }}>
                    ${doc.fee}
                    <span style={{ fontSize: 11, fontWeight: 400, color: colors.textMuted }}>/visit</span>
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Booking Panel */}
        <AnimatePresence>
          {selectedDoctor && (
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
            >
              <GlassCard style={{ position: "sticky", top: 100 }}>
                {booked ? (
                  <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: 36,
                        background: `${colors.success}15`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto 20px",
                      }}
                    >
                      <Check size={32} color={colors.success} />
                    </motion.div>
                    <h3 style={{ fontSize: 20, fontWeight: 700, color: colors.text, marginBottom: 8 }}>
                      Appointment Confirmed
                    </h3>
                    <p style={{ fontSize: 14, color: colors.textSecondary, marginBottom: 20 }}>
                      {selectedDoctor.name} • {selectedSlot}
                    </p>
                    <PrimaryButton
                      icon={ArrowRight}
                      onClick={() => { setBooked(false); setSelectedDoctor(null); setSelectedSlot(null); }}
                    >
                      Done
                    </PrimaryButton>
                  </div>
                ) : (
                  <>
                    <div
                      style={{
                        display: "flex",
                        gap: 14,
                        marginBottom: 24,
                        paddingBottom: 20,
                        borderBottom: `1px solid ${colors.borderSubtle}`,
                      }}
                    >
                      <Avatar initials={selectedDoctor.img} color={selectedDoctor.color} size={48} />
                      <div>
                        <p style={{ fontSize: 16, fontWeight: 600, color: colors.text }}>{selectedDoctor.name}</p>
                        <p style={{ fontSize: 13, color: colors.textMuted }}>{selectedDoctor.specialty}</p>
                      </div>
                    </div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: colors.text, marginBottom: 12 }}>
                      Select Time Slot
                    </p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: 8,
                        marginBottom: 24,
                      }}
                    >
                      {timeSlots.map((slot) => (
                        <motion.button
                          key={slot}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedSlot(slot)}
                          style={{
                            padding: 10,
                            borderRadius: 10,
                            fontSize: 13,
                            fontWeight: 500,
                            border: `1px solid ${selectedSlot === slot ? colors.primary : colors.borderSubtle}`,
                            background: selectedSlot === slot ? `${colors.primary}12` : "transparent",
                            color: selectedSlot === slot ? colors.primary : colors.textSecondary,
                            cursor: "pointer",
                          }}
                        >
                          {slot}
                        </motion.button>
                      ))}
                    </div>
                    <PrimaryButton
                      icon={Calendar}
                      onClick={() => selectedSlot && setBooked(true)}
                      style={{
                        width: "100%",
                        justifyContent: "center",
                        opacity: selectedSlot ? 1 : 0.4,
                      }}
                    >
                      Confirm Booking — ${selectedDoctor.fee}
                    </PrimaryButton>
                  </>
                )}
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
