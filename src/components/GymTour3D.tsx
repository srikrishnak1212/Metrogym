"use client";

import React, { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "framer-motion";
import { X, Dumbbell, ArrowRight, Eye } from "lucide-react";
import Image from "next/image";

// Lazy load R3F Canvas
const GymTourCanvas = dynamic(() => import("./GymTourCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-black/40">
      <div className="text-center">
        <Dumbbell className="w-12 h-12 text-primary animate-spin mx-auto mb-2" />
        <p className="font-body text-xs text-white/40 uppercase tracking-widest">
          Loading 3D Gym Layout...
        </p>
      </div>
    </div>
  ),
});

const ZONES_DATA = [
  {
    id: "free-weights",
    name: "Free Weights Zone",
    emoji: "🏋️",
    color: "#E8000E", // Red
    position: [-2.2, -0.2, 0] as [number, number, number],
    size: [1.8, 0.6, 2.5] as [number, number, number],
    desc: "Unleash raw strength. Engineered for heavy lifters, featuring commercial olympic bars, power cages, heavy dumbbells from 5kg to 50kg, plate-loaded strength stations, and lifting platforms.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=500&auto=format&fit=crop",
    hours: "5:30 AM - 10:00 PM",
  },
  {
    id: "cardio",
    name: "Cardio Zone",
    emoji: "❤️",
    color: "#0088FF", // Blue
    position: [2.2, -0.2, 0.4] as [number, number, number],
    size: [1.8, 0.6, 2.5] as [number, number, number],
    desc: "Elevate your stamina and heart rate. Packed with state-of-the-art interactive treadmills, commercial spin bikes, elliptical cross-trainers, concept-2 rowers, and step mills.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=500&auto=format&fit=crop",
    hours: "5:30 AM - 10:00 PM",
  },
  {
    id: "functional",
    name: "Functional Area",
    emoji: "💪",
    color: "#C9A84C", // Gold
    position: [0, -0.2, -2.0] as [number, number, number],
    size: [2.5, 0.6, 1.8] as [number, number, number],
    desc: "Improve mobility, core, and functional speed. Features a heavy-duty sled turf strip, battle ropes, kettlebells, wall balls, plyoboxes, suspension systems, and pull-up rigs.",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=500&auto=format&fit=crop",
    hours: "5:30 AM - 10:00 PM",
  },
  {
    id: "locker",
    name: "Locker Room",
    emoji: "🔑",
    color: "#71717a", // Grey
    position: [0, -0.2, 1.8] as [number, number, number],
    size: [2.2, 0.6, 1.6] as [number, number, number],
    desc: "Refresh, recover, and gear up in complete comfort. Access individual security lockers, clean private changing areas, showers, vanity mirrors, and hydration coolers.",
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=500&auto=format&fit=crop",
    hours: "5:30 AM - 10:00 PM",
  },
];

export default function GymTour3D() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeZoneId, setActiveZoneId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const activeZone = ZONES_DATA.find((z) => z.id === activeZoneId);

  return (
    <section
      ref={sectionRef}
      id="tour"
      className="relative min-h-screen bg-[#080808] py-24 select-none"
    >
      <div className="max-w-7xl mx-auto px-6 h-full flex flex-col justify-between">
        
        {/* Header */}
        <div className="text-center mb-12 relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.3em] text-primary uppercase block mb-2"
          >
            INTERACTIVE EXPERIENCE
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block px-4 py-1"
          >
            EXPLORE OUR GYM
          </motion.h2>
          <p className="font-body text-sm text-white/50 max-w-md mx-auto mt-2">
            {!isMobile
              ? "Scroll to fly through the floor plan and tap zones to explore."
              : "Tap zones on the illustrated map below to explore our setup."}
          </p>
        </div>

        {/* Layout Container */}
        <div className="flex-1 w-full min-h-[60vh] md:h-[75vh] relative flex flex-col lg:flex-row items-center border border-white/5 rounded-2xl bg-black/20 backdrop-blur-sm overflow-hidden">
          
          {/* Main Map / 3D Canvas area */}
          <div className="flex-1 w-full h-[50vh] lg:h-full relative">
            {!isMobile ? (
              <GymTourCanvas
                scrollProgress={scrollYProgress}
                zones={ZONES_DATA}
                activeZoneId={activeZoneId}
                onZoneClick={(id) => setActiveZoneId(id)}
              />
            ) : (
              // 2D Mobile Fallback illustrated map
              <div className="w-full h-full flex flex-col justify-center items-center p-4">
                <div className="relative w-full max-w-[340px] aspect-[4/3] border border-white/10 rounded-xl bg-black/60 p-4">
                  {/* Outer boundaries */}
                  <div className="absolute inset-2 border border-white/5 rounded-lg grid grid-cols-2 grid-rows-2 gap-2 p-1">
                    {/* Free Weights Button */}
                    <button
                      onClick={() => setActiveZoneId("free-weights")}
                      className={`relative rounded border flex flex-col items-center justify-center transition-all ${
                        activeZoneId === "free-weights"
                          ? "bg-red-950/40 border-primary text-white scale-[1.02]"
                          : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      <span className="text-xl">🏋️</span>
                      <span className="text-[10px] font-bold mt-1">Free Weights</span>
                    </button>

                    {/* Cardio Zone Button */}
                    <button
                      onClick={() => setActiveZoneId("cardio")}
                      className={`relative rounded border flex flex-col items-center justify-center transition-all ${
                        activeZoneId === "cardio"
                          ? "bg-blue-950/40 border-blue-500 text-white scale-[1.02]"
                          : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      <span className="text-xl">❤️</span>
                      <span className="text-[10px] font-bold mt-1">Cardio Zone</span>
                    </button>

                    {/* Functional Area Button */}
                    <button
                      onClick={() => setActiveZoneId("functional")}
                      className={`relative rounded border flex flex-col items-center justify-center transition-all ${
                        activeZoneId === "functional"
                          ? "bg-yellow-950/40 border-gold text-white scale-[1.02]"
                          : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      <span className="text-xl">💪</span>
                      <span className="text-[10px] font-bold mt-1">Functional</span>
                    </button>

                    {/* Locker Room Button */}
                    <button
                      onClick={() => setActiveZoneId("locker")}
                      className={`relative rounded border flex flex-col items-center justify-center transition-all ${
                        activeZoneId === "locker"
                          ? "bg-zinc-900 border-zinc-500 text-white scale-[1.02]"
                          : "bg-white/5 border-white/10 text-white/60"
                      }`}
                    >
                      <span className="text-xl">🔑</span>
                      <span className="text-[10px] font-bold mt-1">Lockers</span>
                    </button>
                  </div>
                </div>
                <div className="mt-4 text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-1.5 animate-pulse">
                  <Eye className="w-3.5 h-3.5" /> Tap any quadrant to explore
                </div>
              </div>
            )}
          </div>

          {/* Slide-in Details Drawer */}
          <AnimatePresence>
            {activeZone && (
              <motion.div
                initial={isMobile ? { y: "100%" } : { x: "100%" }}
                animate={isMobile ? { y: 0 } : { x: 0 }}
                exit={isMobile ? { y: "100%" } : { x: "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className={`absolute bg-black/95 border-primary/20 backdrop-blur-xl z-30 shadow-red-glow flex flex-col justify-between ${
                  isMobile
                    ? "bottom-0 left-0 right-0 h-[45vh] border-t rounded-t-2xl p-6"
                    : "top-0 right-0 bottom-0 w-[420px] border-l p-8"
                }`}
              >
                {/* Close & Header */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-display text-2xl md:text-3xl text-white flex items-center gap-2">
                      <span>{activeZone.emoji}</span>
                      <span>{activeZone.name}</span>
                    </span>
                    <button
                      onClick={() => setActiveZoneId(null)}
                      className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed mb-4">
                    {activeZone.desc}
                  </p>
                  
                  <div className="space-y-1 text-xs text-white/50 font-body">
                    <div>
                      Hours: <span className="text-white">{activeZone.hours}</span>
                    </div>
                  </div>
                </div>

                {/* Image and CTA */}
                <div className="mt-4 md:mt-8 space-y-4">
                  <div className="relative w-full h-24 md:h-36 rounded-lg overflow-hidden border border-white/10">
                    <Image
                      src={activeZone.image}
                      alt={activeZone.name}
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  </div>
                  
                  <a
                    href="#pricing"
                    onClick={(e) => {
                      setActiveZoneId(null);
                      const pricingSection = document.querySelector("#pricing");
                      if (pricingSection) {
                        pricingSection.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    className="w-full py-2.5 bg-primary text-white font-display text-base tracking-widest rounded flex items-center justify-center gap-1.5 hover:bg-primary/95 transition-all cursor-pointer"
                  >
                    <span>JOIN METRO FITNESS</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
