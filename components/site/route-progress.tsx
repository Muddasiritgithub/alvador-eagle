"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

const OVERLAY_DELAY = 250; // ms — fast navigations only show the bar, no overlay flash
const SAFETY_TIMEOUT = 15000; // ms — never leave the loader stuck if something fails

/**
 * Page-change feedback. Starts the moment an internal link is clicked (or the
 * back/forward button is used) and finishes when the new page has rendered:
 *  - a glowing brand-gradient progress bar along the top
 *  - if loading takes a moment: a soft blur with the logo inside a spinning
 *    gradient ring
 */
export function RouteProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);
  const [progress, setProgress] = useState(0);
  const startedFrom = useRef<string | null>(null);

  const start = useCallback(() => {
    startedFrom.current = window.location.pathname;
    setProgress(0.08);
    setLoading(true);
  }, []);

  // 1) Detect navigation intent: clicks on internal links + back/forward.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return; // external link or mailto:
      if (url.pathname === window.location.pathname) return; // same page (or just an #anchor)
      start();
    };
    const onPopState = () => start();

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [start]);

  // 2) While loading: trickle the bar forward (never reaching 100% on its own),
  //    reveal the overlay after a short delay, and give up after the safety timeout.
  useEffect(() => {
    if (!loading) return;
    const trickle = window.setInterval(() => setProgress((p) => p + (0.9 - p) * 0.1), 200);
    const overlay = window.setTimeout(() => setShowOverlay(true), OVERLAY_DELAY);
    const safety = window.setTimeout(() => setLoading(false), SAFETY_TIMEOUT);
    return () => {
      window.clearInterval(trickle);
      window.clearTimeout(overlay);
      window.clearTimeout(safety);
    };
  }, [loading]);

  // 3) The new page has rendered → complete the bar, then fade everything out.
  useEffect(() => {
    if (!loading || pathname === startedFrom.current) return;
    setProgress(1);
    const done = window.setTimeout(() => {
      setLoading(false);
      setShowOverlay(false);
      setProgress(0);
    }, 350);
    return () => window.clearTimeout(done);
  }, [pathname, loading]);

  useEffect(() => {
    if (!loading) setShowOverlay(false);
  }, [loading]);

  return (
    <>
      {/* Top progress bar */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="bar"
            className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
            role="progressbar"
            aria-label="Loading page"
            aria-valuenow={Math.round(progress * 100)}
          >
            <motion.div
              className="route-bar h-full origin-left bg-arc-gradient"
              animate={{ scaleX: progress }}
              transition={{ ease: "easeOut", duration: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay for slower page loads — animation only, no text */}
      <AnimatePresence>
        {loading && showOverlay && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[70] grid place-items-center bg-white/45 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            role="status"
          >
            <span className="sr-only">Loading page</span>
            <motion.div
              className="relative grid h-28 w-28 place-items-center"
              initial={{ scale: 0.85, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 1.08, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
            >
              <span className="route-ring absolute inset-0 rounded-full" />
              <span className="route-ring route-ring--soft absolute inset-[-10px] rounded-full" />
              <motion.div
                className="grid h-20 w-20 place-items-center rounded-full bg-white shadow-float"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image src="/brand/logo.png" alt="" width={946} height={1004} className="h-12 w-auto" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
