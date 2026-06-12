"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

interface TransformationCard {
  name: string;
  stat: string;
  duration: string;
  quote: string;
  beforeImg: string;
  afterImg: string;
}

const TRANSFORMATION_CARDS: TransformationCard[] = [
  {
    name: "Arun Kumar",
    stat: "Lost 18 kg",
    duration: "6 Months",
    quote: "Metro Fitness changed my life. The trainers push you to your absolute limits!",
    beforeImg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop",
    afterImg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Divya S",
    stat: "Gained 6 kg Muscle",
    duration: "4 Months",
    quote: "The environment is extremely motivating. The strength zone equipment is top class.",
    beforeImg: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop",
    afterImg: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=400&auto=format&fit=crop",
  },
  {
    name: "Sanjay R",
    stat: "Shredded 12 kg Fat",
    duration: "5 Months",
    quote: "Affordable plans, premium machines. Definitely the best gym in the Pollachi region.",
    beforeImg: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop",
    afterImg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop",
  },
];

const REVIEWS = [
  { name: "Karthik Raja", avatar: "https://i.pravatar.cc/100?img=33", rating: 5, quote: "Excellent environment and friendly trainers. Perfect workout spot!" },
  { name: "Nandhini Devi", avatar: "https://i.pravatar.cc/100?img=47", rating: 5, quote: "Coaches provide customized workout plans. Worth every rupee." },
  { name: "Ganesh M", avatar: "https://i.pravatar.cc/100?img=12", rating: 5, quote: "Clean showers, secure lockers, and best-in-class strength equipment." },
  { name: "Reka Murugan", avatar: "https://i.pravatar.cc/100?img=26", rating: 4, quote: "Love the HIIT classes here. Friendly crowd and great music!" },
  { name: "Vijay C", avatar: "https://i.pravatar.cc/100?img=11", rating: 5, quote: "The AI Coach and custom macro tracker really accelerated my progress." },
];

function CompareSlider({ beforeImg, afterImg, name }: { beforeImg: string; afterImg: string; name: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || e.type === "mousemove") {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="relative w-full aspect-[4/3] rounded-xl overflow-hidden cursor-ew-resize select-none border border-white/10"
    >
      {/* Before Image */}
      <div className="absolute inset-0">
        <Image src={beforeImg} alt={`${name} Before`} fill className="object-cover" />
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/85 text-[10px] font-bold text-white tracking-widest rounded-full border border-white/10 z-20">
          BEFORE
        </div>
      </div>
      
      {/* After Image */}
      <div
        className="absolute inset-0 z-10"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <Image src={afterImg} alt={`${name} After`} fill className="object-cover" />
        <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-[10px] font-bold text-white tracking-widest rounded-full border border-primary/20 z-20">
          AFTER
        </div>
      </div>

      {/* Slider Line divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-primary shadow-[0_0_15px_rgba(232,0,14,0.8)] z-20 cursor-ew-resize"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full flex items-center justify-center border border-white text-white text-[10px] shadow-[0_0_12px_rgba(232,0,14,0.6)]">
          ↔
        </div>
      </div>
    </div>
  );
}

export default function Transformations() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const smokeParticles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      opacity: number;
      growthRate: number;
    }> = [];

    const createSmoke = () => {
      if (smokeParticles.length < 15) {
        smokeParticles.push({
          x: Math.random() * width,
          y: height + 50,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -(0.4 + Math.random() * 0.6),
          size: Math.random() * 40 + 30,
          opacity: Math.random() * 0.15 + 0.05,
          growthRate: 0.15,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      createSmoke();

      smokeParticles.forEach((p, idx) => {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = "rgba(232, 0, 14, 0.08)";
        ctx.shadowBlur = p.size / 2;
        ctx.shadowColor = "rgba(232, 0, 14, 0.2)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.y += p.vy;
        p.x += p.vx;
        p.size += p.growthRate;
        p.opacity -= 0.0005;

        if (p.opacity <= 0 || p.y < -p.size) {
          smokeParticles.splice(idx, 1);
        }
      });

      animFrame = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const headlineWord = "REAL PEOPLE. REAL RESULTS.";

  return (
    <section
      id="transformations"
      className="relative bg-[#040404] py-24 overflow-hidden border-b border-white/5"
    >
      {/* Background low-opacity gym image overlay */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center opacity-[0.04] pointer-events-none" />

      {/* HTML5 smoke canvas overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 select-none">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.35em] text-primary uppercase block mb-3"
          >
            Proof of progress
          </motion.span>
          
          {/* Staggered Letter Reveal Headline */}
          <h2 className="font-display text-4xl md:text-7xl text-white tracking-widest flex flex-wrap justify-center leading-none">
            {headlineWord.split(" ").map((word, wordIdx) => (
              <span key={wordIdx} className="flex mx-2">
                {word.split("").map((letter, letterIdx) => (
                  <motion.span
                    key={letterIdx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: (wordIdx * 5 + letterIdx) * 0.05,
                      duration: 0.4,
                      ease: "easeOut",
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>
            ))}
          </h2>
          <div className="h-[2px] bg-primary w-24 mx-auto mt-4" />
        </div>

        {/* 3 Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {TRANSFORMATION_CARDS.map((card, idx) => (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-glass rounded-2xl border border-white/5 p-6 flex flex-col justify-between hover:border-primary/20 transition-all shadow-xl"
            >
              {/* Slider */}
              <CompareSlider
                beforeImg={card.beforeImg}
                afterImg={card.afterImg}
                name={card.name}
              />
              
              {/* Card Meta details */}
              <div className="mt-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-display text-xl text-white tracking-wide">
                    {card.name}
                  </h3>
                  <span className="px-2.5 py-0.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {card.stat}
                  </span>
                </div>
                <div className="text-[10px] text-gold uppercase tracking-widest font-semibold mb-3">
                  Duration: {card.duration}
                </div>
                <p className="font-body text-xs md:text-sm text-white/60 leading-relaxed italic">
                  &ldquo;{card.quote}&rdquo;
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Horizontal scrolling testimonial marquee ticker */}
        <div className="w-full relative overflow-hidden py-4 border-y border-white/5 bg-black/45 mb-24 select-none">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#040404] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#040404] to-transparent z-10 pointer-events-none" />

          {/* Marquee Inner */}
          <div className="flex w-max gap-8 animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused]">
            {/* Render reviews twice for infinite scroll seamless feel */}
            {[...REVIEWS, ...REVIEWS].map((rev, idx) => (
              <div
                key={idx}
                className="w-[280px] md:w-[320px] shrink-0 p-5 rounded-xl border border-white/5 bg-[#080808]/80 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/10 bg-zinc-800">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={rev.avatar} alt={rev.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-body text-xs font-bold text-white">{rev.name}</h4>
                    <div className="flex gap-0.5 mt-0.5 text-gold">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="font-body text-xs text-white/60 leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Full-width motivational quote */}
        <div className="text-center py-8">
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-body text-xl md:text-3xl lg:text-4xl italic font-semibold text-white/80 max-w-4xl mx-auto leading-relaxed"
          >
            &ldquo;The pain you feel today will be the strength you feel tomorrow.&rdquo;
          </motion.p>
        </div>

      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
