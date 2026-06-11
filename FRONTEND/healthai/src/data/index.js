export const heartRateData = [
  { time: "6am", value: 62 }, { time: "9am", value: 78 }, { time: "12pm", value: 85 },
  { time: "3pm", value: 72 }, { time: "6pm", value: 88 }, { time: "9pm", value: 69 }, { time: "Now", value: 74 },
];

export const weeklyStepsData = [
  { day: "Mon", steps: 8200 }, { day: "Tue", steps: 11400 }, { day: "Wed", steps: 6800 },
  { day: "Thu", steps: 9300 }, { day: "Fri", steps: 12100 }, { day: "Sat", steps: 7400 }, { day: "Sun", steps: 5200 },
];

export const sleepData = [
  { day: "Mon", deep: 1.5, light: 4.2, rem: 1.8 }, { day: "Tue", deep: 2.1, light: 3.8, rem: 2.2 },
  { day: "Wed", deep: 1.2, light: 4.8, rem: 1.5 }, { day: "Thu", deep: 1.9, light: 4.0, rem: 2.0 },
  { day: "Fri", deep: 2.3, light: 3.5, rem: 2.4 }, { day: "Sat", deep: 2.8, light: 3.2, rem: 2.6 },
  { day: "Sun", deep: 1.7, light: 4.5, rem: 1.9 },
];

export const doctors = [
  { id: 1, name: "Dr. Sarah Chen", specialty: "Cardiologist", rating: 4.9, reviews: 234, available: true, fee: 120, img: "SC", color: "#3B82F6" },
  { id: 2, name: "Dr. Michael Patel", specialty: "Neurologist", rating: 4.8, reviews: 189, available: true, fee: 150, img: "MP", color: "#8B5CF6" },
  { id: 3, name: "Dr. Emma Rodriguez", specialty: "General Physician", rating: 4.7, reviews: 312, available: false, fee: 90, img: "ER", color: "#06B6D4" },
  { id: 4, name: "Dr. James Wilson", specialty: "Dermatologist", rating: 4.6, reviews: 156, available: true, fee: 110, img: "JW", color: "#10B981" },
  { id: 5, name: "Dr. Aisha Okafor", specialty: "Psychiatrist", rating: 4.9, reviews: 98, available: true, fee: 180, img: "AO", color: "#F59E0B" },
  { id: 6, name: "Dr. Lucas Silva", specialty: "Orthopedist", rating: 4.5, reviews: 203, available: false, fee: 130, img: "LS", color: "#EF4444" },
];

export const symptoms = [
  "Headache", "Fever", "Chest Pain", "Shortness of Breath", "Nausea", "Fatigue",
  "Dizziness", "Back Pain", "Joint Pain", "Cough", "Sore Throat", "Abdominal Pain",
  "Rash", "Swelling", "Numbness",
];

export const chatMessages = [
  { id: 1, role: "assistant", content: "Hello! I'm your AI Health Assistant. How can I help you today?", time: "9:00 AM" },
  { id: 2, role: "user", content: "I've been having headaches for the past 3 days.", time: "9:02 AM" },
  { id: 3, role: "assistant", content: "I'm sorry to hear that. Headaches lasting several days can have various causes. Can you describe the pain? Is it throbbing, pressure-like, or sharp? Does it affect one or both sides of your head?", time: "9:02 AM" },
  { id: 4, role: "user", content: "It's more of a pressure behind my eyes, affecting both sides.", time: "9:04 AM" },
  { id: 5, role: "assistant", content: "Bilateral pressure behind the eyes is often associated with tension headaches, sinusitis, or eye strain. Given the duration, I'd recommend: staying well-hydrated, reducing screen time, and gentle neck stretches. If symptoms persist or worsen, please consult a physician.", time: "9:04 AM" },
];

export const suggestedPrompts = [
  "What are the symptoms of diabetes?",
  "How to improve sleep quality?",
  "Recommended diet for hypertension",
  "When should I see a doctor for chest pain?",
];

export const hospitals = [
  { name: "City General Hospital", distance: "0.8 km", phone: "+1 800 555 0101", open: true },
  { name: "St. Mary Medical Center", distance: "1.4 km", phone: "+1 800 555 0102", open: true },
  { name: "Regional Trauma Center", distance: "2.1 km", phone: "+1 800 555 0103", open: true },
];

export const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM",
];

export const activities = [
  { label: "Heart rate recorded", value: "74 bpm", time: "2 min ago", colorKey: "danger" },
  { label: "Water intake logged", value: "250 ml", time: "15 min ago", colorKey: "primary" },
  { label: "Steps goal reached", value: "10,000", time: "1 hr ago", colorKey: "success" },
  { label: "Sleep session ended", value: "7h 24m", time: "8 hr ago", colorKey: "purple" },
];

export const testimonials = [
  { name: "Emily Johnson", role: "Patient", text: "The AI health assistant helped me identify early signs of anemia. Truly remarkable technology that saved me a trip to the ER.", rating: 5 },
  { name: "Dr. Marcus Lee", role: "Physician", text: "As a doctor, I recommend this platform to patients for monitoring between visits. The analytics are clinical-grade.", rating: 5 },
  { name: "Priya Sharma", role: "Caregiver", text: "Managing my mother's health remotely has never been easier. The emergency features give me peace of mind.", rating: 5 },
];

export const faqs = [
  { q: "How accurate is the AI disease prediction?", a: "Our AI model has been validated with 94.7% accuracy on a dataset of over 1 million cases, cross-referenced with peer-reviewed medical literature." },
  { q: "Is my health data secure?", a: "All data is encrypted at rest and in transit using AES-256 encryption. We are HIPAA and GDPR compliant." },
  { q: "Can I share reports with my doctor?", a: "Yes. You can export comprehensive PDF reports and share them directly with healthcare providers via encrypted links." },
  { q: "Does the platform support emergency situations?", a: "Our Emergency page provides one-touch SOS, nearest hospital locator, and direct emergency services contact." },
];

export const specialties = [
  "All", "Cardiologist", "Neurologist", "General Physician",
  "Dermatologist", "Psychiatrist", "Orthopedist",
];
