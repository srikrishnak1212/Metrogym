"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Share2, Copy, Check } from "lucide-react";

export default function ReferralModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const shown = sessionStorage.getItem("shownReferral");
      if (!shown) {
        setIsOpen(true);
        sessionStorage.setItem("shownReferral", "true");
      }
    }, 45000); // 45 seconds

    return () => clearTimeout(timer);
  }, []);

  const referralUrl = typeof window !== "undefined" ? window.location.origin + "?ref=metro-fitness" : "";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareText = "Hey! Check out Metro Fitness Kovilpalayam - Coimbatore's premium gym. Join through my link to get a special discount: ";

  const handleShareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + referralUrl)}`;
    window.open(url, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-[#080808]/80 backdrop-blur-md">
          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-primary/20 bg-black/90 p-8 text-center shadow-red-glow"
          >
            {/* Background Red Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px]" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px]" />

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-4">
              <span className="p-3 bg-primary/10 rounded-full border border-primary/30 text-primary">
                <Gift className="w-7 h-7 animate-bounce" />
              </span>
            </div>

            <h3 className="font-display text-3xl tracking-wide text-white mb-2">
              REFER A FRIEND, GET 1 MONTH FREE!
            </h3>

            <p className="font-body text-sm text-white/70 mb-6">
              Share the strength! For every friend who signs up for a membership, we&apos;ll add <span className="text-primary font-bold">1 FREE MONTH</span> to your current plan.
            </p>

            <div className="space-y-4">
              {/* Copy URL Row */}
              <div className="flex gap-2 p-2 bg-glass border border-white/10 rounded-lg items-center">
                <label htmlFor="referral-url" className="sr-only">Your referral link</label>
                <input
                  id="referral-url"
                  name="referralUrl"
                  type="text"
                  readOnly
                  value={referralUrl}
                  className="flex-1 bg-transparent px-2 text-xs text-white/60 focus:outline-none overflow-hidden select-all"
                />
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/30 hover:bg-primary/20 text-white rounded text-xs transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-500" />
                      <span className="text-green-500 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Share Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleShareWhatsApp}
                  className="flex items-center justify-center gap-2 py-3 bg-[#25D366] hover:bg-[#20ba56] text-white font-body text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <span>Share on WhatsApp</span>
                </button>
                
                <button
                  onClick={() => {
                    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(referralUrl)}`;
                    window.open(url, "_blank");
                  }}
                  className="flex items-center justify-center gap-2 py-3 bg-glass border border-white/10 hover:bg-white/5 text-white font-body text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share on X</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
