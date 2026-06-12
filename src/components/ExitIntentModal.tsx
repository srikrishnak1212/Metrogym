"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Sparkles } from "lucide-react";

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Disable on mobile/touch since there's no cursor exit intent
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const handleMouseLeave = (e: MouseEvent) => {
      const shown = sessionStorage.getItem("shownExitIntent");
      // Check if cursor moves to top of viewport
      if (e.clientY < 20 && !shown) {
        setIsOpen(true);
        sessionStorage.setItem("shownExitIntent", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#080808]/80 backdrop-blur-md">
          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-primary/20 bg-black/90 p-8 text-center shadow-red-glow"
          >
            {/* Background Red Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px]" />
            <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px]" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <>
                <div className="flex justify-center mb-4">
                  <span className="p-3 bg-primary/10 rounded-full border border-primary/30 text-primary">
                    <Sparkles className="w-6 h-6 animate-pulse" />
                  </span>
                </div>
                
                <h3 className="font-display text-3xl tracking-wide text-white mb-2">
                  WAIT! DON&apos;T LEAVE EMPTY-HANDED!
                </h3>
                
                <p className="font-body text-sm text-white/70 mb-6">
                  Get a <span className="text-primary font-bold">FREE 3-DAY VIP PASS</span> to Metro Fitness Kovilpalayam. Experience the energy today.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <label htmlFor="exit-intent-email" className="sr-only">Email address</label>
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                      id="exit-intent-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-glass border border-white/10 rounded-lg text-white font-body text-sm placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-white font-display text-lg tracking-widest rounded-lg hover:bg-primary/95 transition-colors shadow-lg hover:shadow-primary/20 cursor-pointer"
                  >
                    CLAIM FREE VIP PASS
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8">
                <div className="flex justify-center mb-4">
                  <span className="p-3 bg-green-500/10 rounded-full border border-green-500/30 text-green-500">
                    ✓
                  </span>
                </div>
                <h3 className="font-display text-3xl tracking-wide text-white mb-2">
                  YOU&apos;RE IN!
                </h3>
                <p className="font-body text-sm text-white/70">
                  Your VIP Pass has been sent to <span className="text-primary font-bold">{email}</span>. Show it at our reception desk!
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
