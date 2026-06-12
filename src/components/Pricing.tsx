"use client";

import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Star, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  priceQuarterly: number; // monthly rate
  priceAnnual: number; // monthly rate
  popular: boolean;
  ctaText: string;
  features: PlanFeature[];
  bgTint: string;
}

const PLANS: Plan[] = [
  {
    id: "student",
    name: "STUDENT PLAN",
    priceMonthly: 699,
    priceQuarterly: 599,
    priceAnnual: 489,
    popular: false,
    ctaText: "STUDENT JOIN",
    bgTint: "group-hover:bg-zinc-800/10",
    features: [
      { text: "Full gym floor access", included: true },
      { text: "Cardio & strength zones", included: true },
      { text: "Locker room access", included: true },
      { text: "Group fitness classes", included: true },
      { text: "Personal trainer support", included: false },
      { text: "Diet consultation", included: false },
      { text: "Requires valid Student ID", included: true },
    ],
  },
  {
    id: "basic",
    name: "BASIC PLAN",
    priceMonthly: 999,
    priceQuarterly: 849,
    priceAnnual: 699,
    popular: false,
    ctaText: "GET STARTED",
    bgTint: "group-hover:bg-zinc-800/10",
    features: [
      { text: "Full gym floor access", included: true },
      { text: "Cardio & strength zones", included: true },
      { text: "Locker room access", included: true },
      { text: "Group fitness classes", included: false },
      { text: "Personal trainer support", included: false },
      { text: "Diet consultation", included: false },
      { text: "No student ID required", included: true },
    ],
  },
  {
    id: "pro",
    name: "PRO PLAN",
    priceMonthly: 1799,
    priceQuarterly: 1529,
    priceAnnual: 1259,
    popular: true,
    ctaText: "JOIN PRO",
    bgTint: "bg-primary/[0.03] group-hover:bg-primary/[0.06]",
    features: [
      { text: "Full gym floor access", included: true },
      { text: "Cardio & strength zones", included: true },
      { text: "Priority locker room access", included: true },
      { text: "Group fitness classes", included: true },
      { text: "Personal trainer (3x/week)", included: true },
      { text: "Diet consultation & charts", included: true },
      { text: "Body composition analysis", included: true },
    ],
  },
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly" | "annual">("monthly");

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Tilt angle up to 10 degrees
    const rotateX = -(y / (rect.height / 2)) * 10;
    const rotateY = (x / (rect.width / 2)) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${
      card.dataset.popular === "true" ? 1.07 : 1.02
    })`;
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(${
      card.dataset.popular === "true" ? 1.05 : 1.0
    })`;
  };

  const handleConfetti = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 50,
      angle: 90,
      spread: 60,
      origin: { x, y },
      colors: ["#E8000E", "#FF4444", "#ffffff"],
    });
  };

  return (
    <section id="pricing" className="py-24 bg-[#080808] relative overflow-hidden select-none">
      {/* Background spotlights */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title with bracket reveal */}
        <div className="text-center mb-12">
          <motion.h2 className="font-display text-4xl md:text-6xl text-white tracking-wider flex items-center justify-center gap-4">
            <motion.span
              initial={{ x: 20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-primary font-bold"
            >
              [
            </motion.span>
            <span>CHOOSE YOUR PLAN</span>
            <motion.span
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-primary font-bold"
            >
              ]
            </motion.span>
          </motion.h2>
          <p className="font-body text-xs md:text-sm text-white/50 tracking-wider uppercase mt-3">
            Choose the membership that fits your grind.
          </p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-16">
          <div className="flex items-center p-1 bg-glass border border-white/10 rounded-full backdrop-blur-md">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-5 py-2 rounded-full font-body text-xs tracking-wider transition-all cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-primary text-white shadow-lg"
                  : "text-white/60 hover:text-white"
              }`}
            >
              MONTHLY
            </button>
            <button
              onClick={() => setBillingCycle("quarterly")}
              className={`px-5 py-2 rounded-full font-body text-xs tracking-wider transition-all cursor-pointer ${
                billingCycle === "quarterly"
                  ? "bg-primary text-white shadow-lg"
                  : "text-white/60 hover:text-white"
              }`}
            >
              QUARTERLY
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-5 py-2 rounded-full font-body text-xs tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === "annual"
                  ? "bg-primary text-white shadow-lg"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <span>ANNUAL</span>
              <span className="bg-gold text-black text-[9px] font-black px-1.5 py-0.5 rounded-full">
                SAVE 30%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          {PLANS.map((plan) => {
            // Determine price based on cycle
            let price = plan.priceMonthly;
            let cycleText = "month";
            if (billingCycle === "quarterly") {
              price = plan.priceQuarterly;
              cycleText = "mo (billed quarterly)";
            } else if (billingCycle === "annual") {
              price = plan.priceAnnual;
              cycleText = "mo (billed annually)";
            }

            return (
              <motion.div
                key={plan.id}
                data-popular={plan.popular}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                onMouseMove={handleTiltMove}
                onMouseLeave={handleTiltLeave}
                className={`group relative rounded-2xl flex flex-col justify-between overflow-hidden border transition-all duration-300 ${
                  plan.popular
                    ? "border-primary bg-black shadow-red-glow/30 md:scale-[1.05] p-8 min-h-[580px] z-10"
                    : "border-white/10 bg-glass/60 hover:border-primary/40 p-6 min-h-[540px]"
                }`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Popular Pill Tag */}
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2">
                    <span className="bg-primary border border-primary/20 text-white text-[10px] font-black px-4 py-1.5 rounded-b-xl tracking-widest uppercase flex items-center gap-1 shadow-[0_4px_10px_rgba(232,0,14,0.3)]">
                      <Star className="w-3 h-3 fill-current" /> MOST POPULAR
                    </span>
                  </div>
                )}

                {/* Card Top Details */}
                <div className="mt-4">
                  <h3 className="font-display text-2xl tracking-widest text-white mb-4 group-hover:text-primary transition-colors">
                    {plan.name}
                  </h3>
                  
                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 mb-6">
                    <span className="font-display text-4xl md:text-5xl text-white">
                      ₹{price}
                    </span>
                    <span className="font-body text-xs text-white/50">
                      / {cycleText}
                    </span>
                  </div>

                  <div className="w-full h-[1px] bg-white/10 mb-6" />

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className={`flex items-start gap-2.5 font-body text-xs md:text-sm ${
                          feature.included ? "text-white/80" : "text-white/30 line-through"
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            feature.included ? "text-primary" : "text-white/20"
                          }`}
                        />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Button CTA */}
                <div>
                  <a
                    href="https://wa.me/919944255210?text=Hi!%20I%20want%20to%20register%20for%20the%20Metro%20Fitness%20Kovilpalayam%20plans."
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={handleConfetti}
                    className={`w-full py-3.5 rounded-lg font-display text-lg tracking-widest text-center flex items-center justify-center cursor-pointer transition-all ${
                      plan.popular
                        ? "bg-primary text-white shadow-[0_0_20px_rgba(232,0,14,0.4)] hover:shadow-[0_0_30px_rgba(232,0,14,0.7)] hover:scale-[1.02]"
                        : "bg-glass border border-white/10 hover:border-primary/50 text-white hover:bg-primary/10"
                    }`}
                  >
                    {plan.ctaText}
                  </a>
                </div>
                
                {/* Micro-glow in corner */}
                <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/20 transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
