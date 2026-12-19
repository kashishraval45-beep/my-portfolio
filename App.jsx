import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import HomePage from "./pages/HomePage";
import { NotFoundPage, PrivacyPolicyPage, SitemapPage, TermsPage } from "./pages/LegalPages";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const location = useLocation();
  const completeLoading = useCallback(() => setLoading(false), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 80);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar onContact={() => setContactOpen(true)} />
        <AnimatePresence>{loading && <Preloader key="preloader" onComplete={completeLoading} />}</AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Routes location={location}>
              <Route path="/" element={<HomePage onContact={() => setContactOpen(true)} />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
            <Footer onContact={() => setContactOpen(true)} />
          </motion.div>
        </AnimatePresence>
        <ContactModal open={contactOpen} onClose={closeContact} />
      </div>
    </MotionConfig>
  );
}
