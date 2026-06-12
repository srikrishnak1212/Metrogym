"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import Image from "next/image";

interface GalleryImage {
  url: string;
  title: string;
  category: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    title: "Premium Strength Floor",
    category: "STRENGTH",
  },
  {
    url: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop",
    title: "World-Class Equipment",
    category: "MACHINES",
  },
  {
    url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    title: "HIIT Workout Zone",
    category: "CARDIO",
  },
  {
    url: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop",
    title: "Olympic Deadlift Platform",
    category: "STRENGTH",
  },
  {
    url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
    title: "1-on-1 Personal Coaching",
    category: "TRAINING",
  },
  {
    url: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=600&auto=format&fit=crop",
    title: "Cardio Zone Setup",
    category: "CARDIO",
  },
  {
    url: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600&auto=format&fit=crop",
    title: "Functional Fitness Turf",
    category: "FUNCTIONAL",
  },
  {
    url: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=600&auto=format&fit=crop",
    title: "Free Weight Racks",
    category: "STRENGTH",
  },
  {
    url: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=600&auto=format&fit=crop",
    title: "Kettlebell & Functional Set",
    category: "FUNCTIONAL",
  },
  {
    url: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop",
    title: "Abdominal & Core Zone",
    category: "TRAINING",
  },
  {
    url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop",
    title: "Warm Up Stretch Floor",
    category: "MINDFULNESS",
  },
  {
    url: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop",
    title: "Flexibility & Balance Area",
    category: "MINDFULNESS",
  },
];

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx + 1) % GALLERY_IMAGES.length);
    }
  }, [lightboxIdx]);

  const handlePrev = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    }
  }, [lightboxIdx]);

  const handleClose = useCallback(() => {
    setLightboxIdx(null);
  }, []);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx, handleNext, handlePrev, handleClose]);

  return (
    <section id="gallery" className="py-24 bg-[#080808] relative overflow-hidden select-none">
      
      {/* Behind-Title Infinite Text Marquee (Hollow text) */}
      <div className="absolute top-[120px] left-0 right-0 overflow-hidden pointer-events-none select-none z-0 opacity-10">
        <div className="flex w-max gap-8 animate-[marquee_30s_linear_infinite] font-display text-[12vw] uppercase text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.15)] whitespace-nowrap leading-none">
          <span>METRO FITNESS STRENGTH TRANSFORMATION CONFIDENCE</span>
          <span>METRO FITNESS STRENGTH TRANSFORMATION CONFIDENCE</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 relative">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.35em] text-primary uppercase block mb-3 animate-pulse"
          >
            Visual Showcase
          </motion.span>
          <h2 className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block">
            INSIDE METRO FITNESS
          </h2>
          <div className="h-[2px] bg-primary w-24 mx-auto mt-4" />
        </div>

        {/* Masonry Columns Grid (Native CSS Columns for ultimate performance) */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={idx}
              onClick={() => setLightboxIdx(idx)}
              className="break-inside-avoid relative rounded-xl overflow-hidden group border border-white/5 cursor-pointer shadow-lg hover:border-primary/30 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-auto min-h-[220px]">
                <img
                  src={img.url}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-108"
                />
              </div>

              {/* Red Overlay Cover on Hover */}
              <div className="absolute inset-0 bg-[#E8000E]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

              {/* Title & View Icon Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-5 z-20">
                {/* View Icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-primary rounded-full text-white scale-75 group-hover:scale-100 transition-transform duration-350 shadow-[0_0_15px_rgba(232,0,14,0.6)]">
                  <Eye className="w-5 h-5" />
                </div>
                
                {/* Category tag */}
                <span className="text-[9px] font-black text-gold tracking-widest uppercase mb-1.5 inline-block">
                  {img.category}
                </span>
                
                {/* Title text */}
                <h3 className="font-display text-xl text-white tracking-wider translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Live Instagram CTA Banner */}
        <div className="mt-20 rounded-2xl bg-gradient-to-r from-primary/80 to-[#9d0006] p-8 md:p-12 relative overflow-hidden border border-primary/20 shadow-red-glow/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-[40px] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-black/10 rounded-full blur-[40px] pointer-events-none" />
          
          <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
            <span className="p-4 bg-white/10 rounded-full text-white shadow-inner flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </span>
            <div>
              <h3 className="font-display text-2xl md:text-4xl text-white tracking-wide leading-tight">
                FOLLOW FOR DAILY MOTIVATION
              </h3>
              <p className="font-body text-sm text-white/80 font-medium">
                Join our active community on Instagram: <span className="font-bold">@metrofitnesskovilpalayam</span>
              </p>
            </div>
          </div>

          <a
            href="https://instagram.com/metrofitnesskovilpalayam"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-black hover:bg-zinc-900 text-white font-display text-base tracking-widest rounded-lg transition-colors flex items-center gap-2 shadow-lg cursor-pointer"
          >
            <span>FOLLOW ON INSTAGRAM</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal (Dynamic Portal Layout) */}
      {lightboxIdx !== null && (
        <div className="fixed inset-0 z-[999999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 select-none">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 text-white/60 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer"
            title="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 text-white/60 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer"
            title="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/60 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors z-50 cursor-pointer"
            title="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Content Wrapper */}
          <div className="relative max-w-4xl max-h-[80vh] aspect-[4/3] w-full flex items-center justify-center flex-col">
            <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(232,0,14,0.15)] bg-zinc-950">
              <Image
                src={GALLERY_IMAGES[lightboxIdx].url}
                alt={GALLERY_IMAGES[lightboxIdx].title}
                fill
                className="object-contain"
                sizes="800px"
              />
            </div>
            
            {/* Title / Description */}
            <div className="mt-4 text-center">
              <span className="text-[10px] font-black text-gold tracking-widest uppercase block mb-1">
                {GALLERY_IMAGES[lightboxIdx].category}
              </span>
              <h3 className="font-display text-2xl text-white tracking-wider">
                {GALLERY_IMAGES[lightboxIdx].title}
              </h3>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
