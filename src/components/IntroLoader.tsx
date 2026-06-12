"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Only run intro once per session to avoid annoying users
    const hasSeenIntro = sessionStorage.getItem("hasSeenIntro");
    if (hasSeenIntro) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem("hasSeenIntro", "true");
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 bg-[#080808] z-[999999] flex flex-col items-center justify-center overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* Logo Container */}
          <div className="flex flex-col items-center select-none text-center px-4">
            <svg
              viewBox="0 0 100 100"
              className="w-28 h-28 md:w-36 md:h-36 mb-6"
              style={{ overflow: "visible" }}
            >
              {/* Red glow shadow in background */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <motion.path
                d="M 15 85 L 15 15 L 50 65 L 85 15 L 85 85"
                fill="none"
                stroke="#E8000E"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#glow)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </svg>

            {/* METRO FITNESS Text Reveal */}
            <motion.h1
              className="font-display text-4xl md:text-6xl tracking-wider text-white mb-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.5, ease: "easeOut" }}
            >
              METRO FITNESS
            </motion.h1>

            {/* KOVILPALAYAM Text Reveal */}
            <motion.p
              className="font-body text-xs md:text-sm tracking-[0.4em] uppercase text-primary font-bold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.3 }}
            >
              KOVILPALAYAM
            </motion.p>
          </div>

          {/* Cinematic lighting effect in background */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
