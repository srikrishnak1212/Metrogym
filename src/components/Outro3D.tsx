"use client";

import React, { useEffect, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Dumbbell, Phone, MessageSquare, Heart } from "lucide-react";

const OutroCanvas = dynamic(() => import("./OutroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#040404] flex items-center justify-center">
      <Dumbbell className="w-16 h-16 text-primary/20 animate-spin" />
    </div>
  ),
});

export default function Outro3D() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const title1 = "YOUR TRANSFORMATION";
  const title2 = "STARTS TODAY";

  const handleScrollToPricing = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const pricingSection = document.querySelector("#pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const letterRevealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  } as any;

  return (
    <section
      id="outro"
      className="relative min-h-screen bg-[#040404] flex flex-col justify-between overflow-hidden"
    >
      {/* 3D Scene Background (Desktop only) */}
      {!isMobile && (
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
          <Suspense fallback={null}>
            <OutroCanvas />
          </Suspense>
        </div>
      )}

      {/* Mobile-only 2D SVG Background (Saves performance) */}
      {isMobile && (
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
          <Dumbbell className="w-80 h-80 text-white animate-pulse" />
        </div>
      )}

      {/* God Ray light overlay effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[40vh] bg-gradient-to-t from-primary/15 to-transparent blur-[80px] pointer-events-none z-10" />

      {/* Main Content Area */}
      <div className="relative z-20 flex-1 flex flex-col justify-center items-center text-center px-6 py-24 select-none">
        
        {/* transformation starts today headers */}
        <div className="space-y-2 mb-6">
          {/* YOUR TRANSFORMATION */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.04 } },
            }}
            className="font-display text-white text-4xl md:text-7xl lg:text-[7vw] leading-none tracking-widest flex flex-wrap justify-center"
          >
            {title1.split(" ").map((word, wIdx) => (
              <span key={wIdx} className="flex mx-2">
                {word.split("").map((letter, lIdx) => (
                  <motion.span key={lIdx} variants={letterRevealVariants}>
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>

          {/* STARTS TODAY */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } },
            }}
            className="font-display text-primary text-5xl md:text-8xl lg:text-[9vw] leading-none tracking-wider flex flex-wrap justify-center font-black"
          >
            {title2.split(" ").map((word, wIdx) => (
              <span key={wIdx} className="flex mx-2">
                {word.split("").map((letter, lIdx) => (
                  <motion.span key={lIdx} variants={letterRevealVariants}>
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h2>
        </div>

        {/* Sub-text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="font-body text-sm md:text-lg text-white/60 max-w-xl mb-10 leading-relaxed"
        >
          Join hundreds of members already crushing their goals in Kovilpalayam. 
          Your only regret will be not starting sooner.
        </motion.p>

        {/* CTA Button Block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="space-y-6 w-full max-w-md"
        >
          {/* Main Join Button */}
          <a
            href="#pricing"
            onClick={handleScrollToPricing}
            className="w-full py-4.5 bg-primary text-white font-display text-2xl tracking-widest rounded-xl hover:scale-103 active:scale-97 transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(232,0,14,0.5)] hover:shadow-[0_0_40px_rgba(232,0,14,0.8)] border border-primary/20 cursor-pointer relative group overflow-hidden"
          >
            {/* Metallic shine reflection effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <Dumbbell className="w-6 h-6 animate-pulse" />
            <span>JOIN METRO FITNESS</span>
          </a>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-4">
            <a
              href="tel:+919944255210"
              className="py-3 bg-glass border border-white/10 hover:border-primary text-white font-display text-sm tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              CALL US
            </a>
            
            <a
              href="https://wa.me/919944255210?text=Hi!%20I%20want%20to%20register%20now."
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 bg-[#25D366] hover:bg-[#20ba56] text-white font-display text-sm tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-lg cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              WHATSAPP US
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer Area */}
      <footer className="relative z-20 border-t border-white/5 bg-black/45 py-8 select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          
          {/* Logo & copyright */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="w-6 h-6 rounded bg-primary flex items-center justify-center font-display text-sm text-white font-bold">
                M
              </span>
              <span className="font-display text-lg tracking-wider text-white">
                METRO <span className="text-primary">FITNESS</span>
              </span>
            </div>
            <p className="font-body text-[10px] text-white/40">
              &copy; {new Date().getFullYear()} Metro Fitness Kovilpalayam. All Rights Reserved.
            </p>
          </div>

          {/* Crafted with love */}
          <div className="flex items-center gap-1 text-[10px] text-white/30 font-body">
            <span>Crafted near Pollachi, Coimbatore</span>
            <Heart className="w-3 h-3 text-primary fill-current" />
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/metrofitnesskovilpalayam"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-glass border border-white/5 text-white/60 hover:text-white rounded-lg hover:border-primary/45 transition-colors cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            
            <a
              href="https://wa.me/919944255210"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-glass border border-white/5 text-[#25D366] hover:text-[#20ba56] rounded-lg hover:border-primary/45 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>

        </div>
      </footer>
    </section>
  );
}
