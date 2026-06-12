"use client";

import React, { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MessageSquare, Calendar, ChevronDown, Dumbbell } from "lucide-react";

// Lazy load Three.js Canvas to optimize initial bundle size and avoid SSR problems
const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroSkeleton />,
});

// Simple Loading Skeleton for 3D Canvas
function HeroSkeleton() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#080808]">
      <Dumbbell className="w-16 h-16 text-primary/30 animate-spin" />
    </div>
  );
}

export default function Hero3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleScrollToExplore = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const pricingSection = document.querySelector("#pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center bg-[#080808]"
    >
      {/* Gym background image (video removed - use poster image as static background) */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover scale-[1.05]"
        />
        <div className="absolute inset-0 bg-black/75 z-10" /> {/* Dark overlay */}
      </div>

      {/* 3D Canvas Background (Hidden on Mobile) */}
      {!isMobile && (
        <div className="absolute inset-0 w-full h-full z-10 pointer-events-auto">
          <Suspense fallback={<HeroSkeleton />}>
            <HeroCanvas />
          </Suspense>
        </div>
      )}

      {/* Mobile-only 2D Gym Logo Placeholder (Saves performance) */}
      {isMobile && (
        <div className="absolute inset-0 z-10 flex items-center justify-center opacity-30 select-none pointer-events-none">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="w-72 h-72 rounded-full border border-primary/20 flex items-center justify-center p-8 bg-glass"
          >
            <Dumbbell className="w-40 h-40 text-primary animate-pulse" />
          </motion.div>
        </div>
      )}

      {/* Floating Red Geometric Accents (subtle background details) */}
      <div className="absolute top-24 left-10 w-24 h-24 border-l border-t border-primary/10 rounded-tl-3xl z-10 hidden md:block animate-pulse" />
      <div className="absolute bottom-24 right-10 w-24 h-24 border-r border-b border-primary/10 rounded-br-3xl z-10 hidden md:block animate-pulse" />

      {/* Main Content Layout */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-32 flex flex-col justify-center items-center text-center select-none pointer-events-none">
        <div className="flex flex-col items-center max-w-4xl">
          {/* Pre-Headline */}
          <span
            className="font-body text-xs md:text-sm font-bold tracking-[0.35em] text-primary uppercase mb-4 pointer-events-auto"
          >
            KOVILPALAYAM&apos;S #1 FITNESS DESTINATION
          </span>

          {/* Main Headline */}
          <h1
            className="font-display text-white text-5xl md:text-7xl lg:text-[9vw] leading-[0.9] tracking-wider mb-4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] pointer-events-auto"
          >
            BUILD YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">BEST VERSION</span>
          </h1>

          {/* Sub-Headline */}
          <p
            className="font-body text-lg md:text-2xl font-semibold italic text-gold tracking-wide mb-3 pointer-events-auto"
          >
            Strength &middot; Transformation &middot; Confidence
          </p>

          {/* Description */}
          <p
            className="font-body text-sm md:text-lg text-white/60 max-w-xl mb-8 leading-relaxed pointer-events-auto"
          >
            Metro Fitness Kovilpalayam &mdash; where champions are made every single day.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 w-full justify-center pointer-events-auto"
          >
            {/* Join Now */}
            <a
              href="#pricing"
              onClick={handleScrollToPricing}
              className="px-8 py-4 bg-primary text-white font-display text-xl tracking-widest rounded-lg scale-100 hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(232,0,14,0.4)] hover:shadow-[0_0_40px_rgba(232,0,14,0.7)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Dumbbell className="w-5 h-5" />
              JOIN NOW
            </a>

            {/* Book Free Trial */}
            <a
              href="#pricing"
              onClick={handleScrollToPricing}
              className="px-8 py-4 bg-glass border border-white/10 hover:border-primary text-white font-display text-xl tracking-widest rounded-lg transition-all hover:bg-primary/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-5 h-5" />
              BOOK FREE TRIAL
            </a>

            {/* WhatsApp Contact */}
            <a
              href="https://wa.me/919944255210?text=Hi!%20I%20want%20to%20join%20Metro%20Fitness"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] text-white font-display text-xl tracking-widest rounded-lg hover:bg-[#20ba56] transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,211,102,0.2)] hover:shadow-[0_0_30px_rgba(37,211,102,0.4)] cursor-pointer"
            >
              <MessageSquare className="w-5 h-5" />
              WHATSAPP US
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Scroll chevron */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 select-none pointer-events-auto">
        <a
          href="#about"
          onClick={handleScrollToExplore}
          className="flex flex-col items-center text-white/40 hover:text-white transition-colors cursor-pointer"
        >
          <span className="font-body text-[10px] tracking-[0.3em] uppercase mb-1">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-6 h-6 animate-scroll-chevron text-primary" />
        </a>
      </div>
    </section>
  );
}
