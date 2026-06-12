"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Zap } from "lucide-react";

interface Trainer {
  name: string;
  specialty: string;
  exp: string;
  tag: string;
  image: string;
  silhouette: string;
}

const TRAINERS: Trainer[] = [
  {
    name: "Rajesh Kumar",
    specialty: "Strength & Powerlifting",
    exp: "6 Years",
    tag: "STRENGTH",
    image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=400&auto=format&fit=crop",
    silhouette: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Priya Devi",
    specialty: "Cardio & HIIT Specialist",
    exp: "4 Years",
    tag: "HIIT",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=400&auto=format&fit=crop",
    silhouette: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Murugan S",
    specialty: "Bodybuilding Coach",
    exp: "8 Years",
    tag: "PHYSIQUE",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=400&auto=format&fit=crop",
    silhouette: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=200&auto=format&fit=crop",
  },
  {
    name: "Kavitha R",
    specialty: "Yoga & Flexibility",
    exp: "5 Years",
    tag: "MINDFULNESS",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop",
    silhouette: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=200&auto=format&fit=crop",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-[#080808] relative overflow-hidden select-none">
      {/* Background neon dots */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.35em] text-primary uppercase block mb-3"
          >
            Elite Coaches
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block"
          >
            THE COACHES BEHIND YOUR TRANSFORMATION
          </motion.h2>
          <div className="h-[2px] bg-primary w-24 mx-auto mt-4" />
        </div>

        {/* Trainers Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="group relative flex flex-col items-center bg-glass border border-white/5 rounded-2xl p-6 overflow-hidden cursor-pointer hover:border-primary/30 transition-all duration-300 shadow-xl"
            >
              {/* Silhouette background inside card */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={trainer.silhouette}
                  alt=""
                  fill
                  sizes="200px"
                  className="object-cover opacity-[0.03] group-hover:opacity-[0.06] transition-opacity duration-300"
                />
              </div>

              {/* Profile Image with animated red glow ring */}
              <div className="relative w-28 h-28 md:w-36 md:h-36 mb-6 z-10 rounded-full flex items-center justify-center">
                {/* Glowing neon ring backdrop */}
                <span className="absolute inset-0 rounded-full border border-primary/40 animate-pulse-ring group-hover:border-primary/80 transition-colors" />
                <span className="absolute inset-2 rounded-full border-2 border-primary/20 group-hover:border-primary/40 transition-colors" />
                
                {/* Circular Image */}
                <div className="relative w-[90%] h-[90%] rounded-full overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                  <Image
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    sizes="(max-w-7xl) 25vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Tag & Name */}
              <div className="relative z-10 text-center w-full flex flex-col items-center flex-grow justify-between">
                <div>
                  <span className="px-2.5 py-0.5 bg-primary/10 border border-primary/30 text-primary text-[9px] font-black rounded-full uppercase tracking-widest inline-flex items-center gap-1 mb-3">
                    <Zap className="w-2.5 h-2.5" /> {trainer.tag}
                  </span>
                  
                  <h3 className="font-display text-2xl tracking-wider text-white mb-1 group-hover:text-primary transition-colors">
                    {trainer.name}
                  </h3>
                  
                  <p className="font-body text-xs text-white/50 mb-4 max-w-[150px]">
                    {trainer.specialty}
                  </p>
                </div>

                {/* Experience & Button */}
                <div className="w-full mt-4 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-1 text-[10px] text-gold uppercase tracking-widest font-black">
                    <Award className="w-3.5 h-3.5" /> {trainer.exp} EXP
                  </div>

                  {/* Slide up View Profile button */}
                  <a
                    href="https://wa.me/919944255210?text=Hi!%20I%20want%20to%20consult%20with%20your%20trainer."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full py-2 bg-primary/10 border border-primary/30 text-white font-display text-xs tracking-widest rounded hover:bg-primary hover:border-primary transition-all duration-300 opacity-100 lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 text-center cursor-pointer"
                  >
                    CONSULT NOW
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
