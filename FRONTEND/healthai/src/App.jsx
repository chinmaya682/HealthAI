import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { globalCSS } from "./styles/tokens";

import Navbar from "./components/Navbar";
import GradientBlobs from "./components/GradientBlobs";
import PageWrapper from "./layouts/PageWrapper";
import { ToastNotification } from "./components/UI";

import LandingPage from "./pages/LandingPage";
import DashboardPage from "./pages/DashboardPage";
import PredictPage from "./pages/PredictPage";
import ChatPage from "./pages/ChatPage";
import ImagingPage from "./pages/ImagingPage";
import AppointmentsPage from "./pages/AppointmentsPage";
import EmergencyPage from "./pages/EmergencyPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";

const WITH_SIDEBAR = ["dashboard", "predict", "chat", "imaging", "appointments", "emergency", "settings"];

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(true);
  const [toast, setToast] = useState(null);

  // Inject global CSS once
  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.textContent = globalCSS;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const useSidebar = WITH_SIDEBAR.includes(page);

  const renderPage = () => {
    switch (page) {
      case "landing":      return <LandingPage setPage={setPage} />;
      case "dashboard":    return <DashboardPage setPage={setPage} />;
      case "predict":      return <PredictPage />;
      case "chat":         return <ChatPage />;
      case "imaging":      return <ImagingPage />;
      case "appointments": return <AppointmentsPage />;
      case "emergency":    return <EmergencyPage />;
      case "settings":     return <SettingsPage setUser={setUser} setPage={setPage} />;
      case "login":        return <LoginPage setPage={setPage} setUser={setUser} />;
      default:             return <LandingPage setPage={setPage} />;
    }
  };

  // Login page has its own full-screen layout
  if (page === "login") {
    return (
      <div style={{ position: "relative", overflow: "hidden" }}>
        <GradientBlobs />
        <AnimatePresence mode="wait">
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoginPage setPage={setPage} setUser={setUser} />
          </motion.div>
        </AnimatePresence>
        <AnimatePresence>
          {toast && (
            <ToastNotification message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
      <Navbar currentPage={page} setPage={setPage} user={user} />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <PageWrapper withSidebar={useSidebar} setPage={setPage} currentPage={page}>
            {renderPage()}
          </PageWrapper>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <ToastNotification message={toast.msg} type={toast.type} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
