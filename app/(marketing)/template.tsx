"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";

// False until the first page has rendered. The very first page load is shown
// immediately (fast first paint, good for SEO); every page you navigate to
// after that glides in.
let hasNavigated = false;

/** A template re-mounts on every navigation, which is what triggers the transition. */
export default function MarketingTemplate({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={hasNavigated ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
