import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import loadingImage from "../../loading.png";

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return undefined;
    }
    const start = Date.now();
    const duration = 1250;
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - start) / duration) * 100));
      setProgress(next);
      if (next === 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 260);
      }
    }, 24);
    return () => window.clearInterval(timer);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      <motion.div
        className="preloader"
        initial={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        aria-label={`Loading portfolio, ${progress}%`}
        role="status"
      >
        <img className="preloader-image" src={loadingImage} alt="Kashish Rawal" />
        <div className="preloader-top">
          <span className="mono">KR® · INDEPENDENT STUDIO</span>
          <span className="mono">BROOKLYN, NY</span>
        </div>
        <div className="preloader-center">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            Making the digital feel a little more human.
          </motion.p>
        </div>
        <div className="preloader-bottom">
          <span className="mono">A PORTFOLIO IN PROGRESS</span>
          <div className="preloader-progress">
            <span className="mono">{String(progress).padStart(3, "0")}</span>
            <span className="progress-line"><i style={{ width: `${progress}%` }} /></span>
            <span className="mono">100</span>
          </div>
        </div>
        <motion.div
          className="preloader-curtain"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
