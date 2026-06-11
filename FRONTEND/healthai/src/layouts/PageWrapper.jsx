import { motion } from "framer-motion";
import { colors } from "../styles/tokens";
import GradientBlobs from "../components/GradientBlobs";
import Sidebar from "../components/Sidebar";

export default function PageWrapper({ children, withSidebar = false, setPage, currentPage }) {
  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: colors.bg,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <GradientBlobs />

      {withSidebar && <Sidebar currentPage={currentPage} setPage={setPage} />}

      <main
        style={{
          flex: 1,
          marginLeft: withSidebar ? 240 : 0,
          paddingTop: 80,
          position: "relative",
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
