import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MIN_LOADING_TIME = 3000; // 3 seconds

const FullPageLoader = () => {
  const [loaded, setLoaded] = useState(false); // page fully loaded
  const [visible, setVisible] = useState(true); // loader visibility
  const [startTime] = useState(Date.now());

  // Detect page load
  useEffect(() => {
    const onLoad = () => setLoaded(true);

    if (document.readyState === "complete") {
      setLoaded(true);
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    // Safety fallback (5s)
    const fallback = setTimeout(() => setLoaded(true), 5000);

    return () => {
      window.removeEventListener("load", onLoad);
      clearTimeout(fallback);
    };
  }, []);

  // Ensure loader stays at least MIN_LOADING_TIME
  useEffect(() => {
    if (loaded) {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_LOADING_TIME - elapsed);

      const t = setTimeout(() => {
        setVisible(false);
      }, remaining);

      return () => clearTimeout(t);
    }
  }, [loaded, startTime]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }} // smooth fade
        >
          <div className="relative flex items-center justify-center">
            {/* Rotating Circle */}
            <motion.svg
              width="180"
              height="180"
              viewBox="0 0 140 140"
              className="absolute"
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 3.5,
                ease: "linear",
              }}
            >
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="90 200"
              />
            </motion.svg>

            {/* Logo */}
            <img
              src="/logo.jpeg"
              alt="Logo"
              className="w-24 h-24 object-contain z-10"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FullPageLoader;
