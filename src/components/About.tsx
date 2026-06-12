"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Dumbbell, Users, Heart, Zap, ShieldAlert, Award } from "lucide-react";
import Image from "next/image";

const CARDS_DATA = [
  {
    icon: Dumbbell,
    title: "Modern Equipment",
    desc: "Latest selectorized and plate-loaded machines for every muscle group.",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop",
    keyword: "equipment",
  },
  {
    icon: Users,
    title: "Pro Trainers",
    desc: "Certified, experienced coaches committed to your success and safety.",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop",
    keyword: "trainer",
  },
  {
    icon: Heart,
    title: "Cardio Zone",
    desc: "Hi-tech treadmills, cycles, and rowing machines for HIIT workout sessions.",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    keyword: "cardio",
  },
  {
    icon: Zap,
    title: "Strength Zone",
    desc: "Olympic barbells, heavy dumbbells, power cages, and lifting platforms.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    keyword: "strength",
  },
  {
    icon: Award,
    title: "Affordable Plans",
    desc: "Premium quality fitness experiences at local, budget-friendly rates.",
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop",
    keyword: "membership",
  },
  {
    icon: ShieldAlert,
    title: "Personal Training",
    desc: "1-on-1 coaching plans with diet recommendations customized just for you.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
    keyword: "coaching",
  },
];

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;

    // Calculate rotate values up to max 8deg
    const rotateX = -(y / (box.height / 2)) * 8;
    const rotateY = (x / (box.width / 2)) * 8;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <section id="about" className="py-24 bg-[#080808] relative overflow-hidden">
      {/* Red ambient background spot */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block"
          >
            WHY METRO FITNESS?
          </motion.h2>
          {/* Underline drawing on scroll */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "160px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="h-[3px] bg-primary mx-auto mt-3"
          />
        </div>

        {/* 6 Grid Cards */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {CARDS_DATA.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="group relative flex flex-col h-[400px] rounded-xl overflow-hidden glass-card cursor-pointer border border-white/10 hover:border-primary/50 transition-all duration-300"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-w-7xl) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-20 group-hover:opacity-40"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
                </div>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col justify-end p-8 h-full">
                  {/* Rotating Icon */}
                  <div className="mb-4 self-start">
                    <span className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/20 text-primary shadow-[0_0_15px_rgba(232,0,14,0.1)] transition-transform duration-500 group-hover:rotate-[360deg] group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_20px_rgba(232,0,14,0.4)]">
                      <IconComponent className="w-6 h-6" />
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="font-display text-2xl tracking-wider text-white mb-2 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p className="font-body text-sm text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                    {card.desc}
                  </p>
                </div>

                {/* Subtle border glow shadow in card corner */}
                <div className="absolute -bottom-1 -right-1 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/20 transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
