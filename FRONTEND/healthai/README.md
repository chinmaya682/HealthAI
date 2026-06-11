# HealthAI — Premium AI Healthcare Platform

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
```

---

## Folder Structure

```
healthai/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                     # Entry point
    ├── App.jsx                      # Root — routing + layout
    │
    ├── styles/
    │   └── tokens.js                # Colors, global CSS
    │
    ├── data/
    │   └── index.js                 # All dummy data
    │
    ├── animations/
    │   └── variants.js              # Framer Motion variants
    │
    ├── components/
    │   ├── GradientBlobs.jsx        # Background blur blobs
    │   ├── GlassCard.jsx            # Glass morphism card
    │   ├── PrimaryButton.jsx        # Reusable button
    │   ├── UI.jsx                   # Avatar, Badge, Stat, Skeleton, Toast, Toggle
    │   ├── Navbar.jsx               # Top navigation bar
    │   ├── Sidebar.jsx              # Left sidebar (dashboard pages)
    │   └── Footer.jsx               # Landing page footer
    │
    ├── layouts/
    │   └── PageWrapper.jsx          # Page container with sidebar support
    │
    └── pages/
        ├── LandingPage.jsx          # Hero, features, testimonials, FAQ
        ├── DashboardPage.jsx        # Health metrics bento grid
        ├── PredictPage.jsx          # Multi-step AI symptom checker
        ├── ChatPage.jsx             # AI health chatbot
        ├── ImagingPage.jsx          # Medical image analysis
        ├── AppointmentsPage.jsx     # Doctor booking
        ├── EmergencyPage.jsx        # SOS + nearby hospitals
        ├── LoginPage.jsx            # Login / Register
        └── SettingsPage.jsx         # Profile + preferences
```

---

## Tech Stack

| Library        | Purpose                      |
|----------------|------------------------------|
| React 18       | UI framework                 |
| Vite           | Build tool & dev server      |
| Framer Motion  | Animations & transitions     |
| Lucide React   | Professional icon set        |
| Recharts       | Health analytics charts      |

No Tailwind required — the app uses inline styles with a centralized token system (`src/styles/tokens.js`).
