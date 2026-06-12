"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, HelpCircle, Loader2, Play } from "lucide-react";

type Goal = "fat_loss" | "muscle_gain" | "endurance" | "general";

interface MacroSplit {
  protein: number; // in grams
  carbs: number; // in grams
  fats: number; // in grams
  proteinPercent: number;
  carbsPercent: number;
  fatsPercent: number;
}

export default function BMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<"male" | "female">("male");
  const [goal, setGoal] = useState<Goal>("muscle_gain");
  const [calculating, setCalculating] = useState(false);
  const [result, setResult] = useState<{
    bmi: number;
    category: "Underweight" | "Normal" | "Overweight" | "Obese";
    color: string;
    calories: number;
    macros: MacroSplit;
    suggestedPlan: string;
    workoutSplit: string;
  } | null>(null);

  const calculateBaseline = () => {
    setCalculating(true);
    setResult(null);

    // Simulate high-tech computing calculation delay
    setTimeout(() => {
      // 1. BMI Calculation
      const heightInMeters = height / 100;
      const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));

      let category: "Underweight" | "Normal" | "Overweight" | "Obese" = "Normal";
      let color = "text-green-500";
      if (bmi < 18.5) {
        category = "Underweight";
        color = "text-blue-400";
      } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal";
        color = "text-green-500";
      } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
        color = "text-orange-400";
      } else {
        category = "Obese";
        color = "text-red-500";
      }

      // 2. BMR (Mifflin-St Jeor Equation)
      let bmr = 10 * weight + 6.25 * height - 5 * age;
      if (gender === "male") {
        bmr += 5;
      } else {
        bmr -= 161;
      }

      // 3. Caloric Target based on Goal
      let multiplier = 1.45; // Moderately active base
      let calories = Math.round(bmr * multiplier);
      
      if (goal === "fat_loss") {
        calories -= 400; // Caloric Deficit
      } else if (goal === "muscle_gain") {
        calories += 300; // Caloric Surplus
      }

      // 4. Macro Splits (P/C/F)
      let pRatio = 0.3;
      let cRatio = 0.45;
      let fRatio = 0.25;

      if (goal === "muscle_gain") {
        pRatio = 0.35;
        cRatio = 0.4;
        fRatio = 0.25;
      } else if (goal === "fat_loss") {
        pRatio = 0.4;
        cRatio = 0.3;
        fRatio = 0.3;
      }

      const proteinGrams = Math.round((calories * pRatio) / 4);
      const carbsGrams = Math.round((calories * cRatio) / 4);
      const fatsGrams = Math.round((calories * fRatio) / 9);

      const macros: MacroSplit = {
        protein: proteinGrams,
        carbs: carbsGrams,
        fats: fatsGrams,
        proteinPercent: Math.round(pRatio * 100),
        carbsPercent: Math.round(cRatio * 100),
        fatsPercent: Math.round(fRatio * 100),
      };

      // 5. Suggested Plan and Splits
      let suggestedPlan = "Basic Plan (₹999/mo)";
      if (goal === "muscle_gain" || goal === "fat_loss") {
        suggestedPlan = "Pro Plan (₹1,799/mo) - Recommended";
      }
      if (age < 22) {
        suggestedPlan = "Student Plan (₹699/mo)";
      }

      let workoutSplit = "Upper / Lower Body Split (4 Days/Week)";
      if (goal === "muscle_gain") {
        workoutSplit = "Push / Pull / Legs (PPL) Split (5-6 Days/Week)";
      } else if (goal === "fat_loss") {
        workoutSplit = "HIIT Circuits + Dumbbell Strength (4 Days/Week)";
      } else if (goal === "endurance") {
        workoutSplit = "Full Body Athletic & Kettlebell Circuits (3-4 Days/Week)";
      }

      setResult({
        bmi,
        category,
        color,
        calories,
        macros,
        suggestedPlan,
        workoutSplit,
      });
      setCalculating(false);
    }, 1200);
  };

  const handleScrollToPricing = (e: React.MouseEvent) => {
    e.preventDefault();
    const pricingSection = document.querySelector("#pricing");
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="bmi" className="py-24 bg-[#080808] relative overflow-hidden select-none">
      {/* Background radial overlay */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.35em] text-primary uppercase block mb-3"
          >
            Diagnostics
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block"
          >
            FIND YOUR FITNESS BASELINE
          </motion.h2>
          <div className="h-[2px] bg-primary w-24 mx-auto mt-4" />
        </div>

        {/* Calculator Main Box */}
        <div className="glass-card rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden bg-black/40">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Input Side */}
            <div className="space-y-6">
              <h3 className="font-display text-2xl tracking-wider text-white border-b border-white/5 pb-2">
                MEASUREMENTS
              </h3>

              {/* Height Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <label className="text-white/70">Height (cm)</label>
                  <input
                    type="number"
                    min="100"
                    max="220"
                    value={height}
                    onChange={(e) => setHeight(Math.max(100, Math.min(220, parseInt(e.target.value) || 100)))}
                    className="w-16 bg-white/5 border border-white/10 rounded px-2 py-0.5 text-center text-primary font-bold text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <input
                  type="range"
                  min="100"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="w-full cursor-pointer accent-primary"
                />
              </div>

              {/* Weight Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <label className="text-white/70">Weight (kg)</label>
                  <input
                    type="number"
                    min="30"
                    max="150"
                    value={weight}
                    onChange={(e) => setWeight(Math.max(30, Math.min(150, parseInt(e.target.value) || 30)))}
                    className="w-16 bg-white/5 border border-white/10 rounded px-2 py-0.5 text-center text-primary font-bold text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <input
                  type="range"
                  min="30"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="w-full cursor-pointer accent-primary"
                />
              </div>

              {/* Age & Gender Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-white/50 font-bold uppercase tracking-wider">Age</label>
                  <select
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer"
                  >
                    {Array.from({ length: 46 }).map((_, i) => (
                      <option key={i} value={i + 15} className="bg-[#080808]">
                        {i + 15} Years
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-white/50 font-bold uppercase tracking-wider">Gender</label>
                  <div className="grid grid-cols-2 p-1 bg-white/5 border border-white/10 rounded-lg">
                    <button
                      onClick={() => setGender("male")}
                      className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                        gender === "male" ? "bg-primary text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      M
                    </button>
                    <button
                      onClick={() => setGender("female")}
                      className={`py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                        gender === "female" ? "bg-primary text-white" : "text-white/60 hover:text-white"
                      }`}
                    >
                      F
                    </button>
                  </div>
                </div>
              </div>

              {/* Goal Pills */}
              <div className="flex flex-col gap-2">
                <label className="text-xs text-white/50 font-bold uppercase tracking-wider">Goal</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "fat_loss", label: "Fat Loss" },
                    { id: "muscle_gain", label: "Muscle Gain" },
                    { id: "endurance", label: "Endurance" },
                    { id: "general", label: "General Fit" },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setGoal(p.id as Goal)}
                      className={`py-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                        goal === p.id
                          ? "bg-primary/20 border-primary text-white shadow-inner"
                          : "bg-white/5 border-white/10 text-white/60 hover:text-white"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculate Trigger */}
              <button
                onClick={calculateBaseline}
                disabled={calculating}
                className="w-full py-4 bg-primary text-white font-display text-xl tracking-widest rounded-lg flex items-center justify-center gap-2 hover:bg-primary/95 hover:shadow-[0_0_20px_rgba(232,0,14,0.3)] transition-all cursor-pointer"
              >
                {calculating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>ANALYZING STATS...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" />
                    <span>CALCULATE BASELINE</span>
                  </>
                )}
              </button>
            </div>

            {/* Output Side */}
            <div className="relative flex flex-col justify-center items-center border-t md:border-t-0 md:border-l border-white/5 pt-8 md:pt-0 md:pl-10 min-h-[350px]">
              <AnimatePresence mode="wait">
                {!result && !calculating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-white/40 space-y-2 select-none"
                  >
                    <HelpCircle className="w-12 h-12 mx-auto stroke-1" />
                    <p className="font-body text-sm font-semibold">
                      Enter details and calculate.
                    </p>
                    <p className="text-[11px] max-w-[200px] mx-auto opacity-70 leading-relaxed">
                      We will calculate your BMI, daily caloric needs, and personalized macro levels.
                    </p>
                  </motion.div>
                )}

                {calculating && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center text-white/40"
                  >
                    <Loader2 className="w-12 h-12 mx-auto animate-spin text-primary mb-2" />
                    <p className="font-display text-lg tracking-widest text-white">
                      COMPUTING BIOMETRICS
                    </p>
                  </motion.div>
                )}

                {result && !calculating && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 350, damping: 26 }}
                    className="w-full space-y-6 text-center md:text-left"
                  >
                    {/* BMI Ring/Gauge Display */}
                    <div className="flex flex-col items-center md:flex-row md:justify-start gap-4">
                      <div className="relative w-24 h-24 rounded-full border-4 border-white/10 flex flex-col items-center justify-center bg-black/40">
                        <span className="font-display text-3xl text-white font-black leading-none">
                          {result.bmi}
                        </span>
                        <span className="text-[9px] uppercase tracking-wider text-white/40 font-bold mt-1">
                          BMI
                        </span>
                      </div>
                      
                      <div>
                        <h4 className="font-body text-xs text-white/50 font-bold uppercase tracking-wider">
                          BMI Category
                        </h4>
                        <p className={`font-display text-3xl tracking-wide ${result.color} font-black`}>
                          {result.category}
                        </p>
                      </div>
                    </div>

                    {/* Caloric Intake Target */}
                    <div className="p-4 bg-primary/[0.03] border border-primary/10 rounded-xl">
                      <h4 className="font-body text-xs text-white/50 font-bold uppercase tracking-widest mb-1">
                        Daily Calorie Target
                      </h4>
                      <p className="font-display text-4xl text-primary font-bold">
                        {result.calories} <span className="font-body text-sm text-white/70">Kcal / Day</span>
                      </p>
                    </div>

                    {/* Macros splits rings */}
                    <div>
                      <h4 className="font-body text-xs text-white/50 font-bold uppercase tracking-widest mb-3">
                        Target Macros
                      </h4>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        {/* Protein */}
                        <div className="p-2 bg-glass border border-white/5 rounded-lg">
                          <div className="text-primary font-display text-xl font-bold">{result.macros.protein}g</div>
                          <div className="text-[10px] text-white/80 font-bold">PROTEIN</div>
                          <div className="text-[9px] text-white/40 mt-0.5">{result.macros.proteinPercent}%</div>
                        </div>

                        {/* Carbs */}
                        <div className="p-2 bg-glass border border-white/5 rounded-lg">
                          <div className="text-gold font-display text-xl font-bold">{result.macros.carbs}g</div>
                          <div className="text-[10px] text-white/80 font-bold">CARBS</div>
                          <div className="text-[9px] text-white/40 mt-0.5">{result.macros.carbsPercent}%</div>
                        </div>

                        {/* Fats */}
                        <div className="p-2 bg-glass border border-white/5 rounded-lg">
                          <div className="text-white font-display text-xl font-bold">{result.macros.fats}g</div>
                          <div className="text-[10px] text-white/80 font-bold">FATS</div>
                          <div className="text-[9px] text-white/40 mt-0.5">{result.macros.fatsPercent}%</div>
                        </div>
                      </div>
                    </div>

                    {/* Suggested Split & Plans */}
                    <div className="space-y-2 text-xs text-white/70 font-body">
                      <div>
                        Suggested Gym Plan:{" "}
                        <a
                          href="#pricing"
                          onClick={handleScrollToPricing}
                          className="text-primary font-bold hover:underline"
                        >
                          {result.suggestedPlan} &rarr;
                        </a>
                      </div>
                      <div>
                        Recommended Split: <span className="text-white font-semibold">{result.workoutSplit}</span>
                      </div>
                    </div>

                    {/* Slide Up Call to Action */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="border-t border-white/5 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left"
                    >
                      <div>
                        <p className="font-body text-[10px] text-white/40 uppercase tracking-widest font-black">
                          Ready to transform?
                        </p>
                        <p className="font-body text-xs text-white font-medium">
                          Your journey starts at Metro Fitness.
                        </p>
                      </div>
                      <div className="flex gap-2 w-full sm:w-auto">
                        <a
                          href="#pricing"
                          onClick={handleScrollToPricing}
                          className="flex-1 sm:flex-none px-4 py-2 bg-primary text-white font-display text-sm tracking-wider rounded hover:scale-105 transition-transform flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>JOIN NOW</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href="https://wa.me/919944255210?text=Hi!%20I%20just%20calculated%20my%20fitness%20baseline%20on%20your%20site%20and%20want%20to%20consult."
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none px-4 py-2 bg-[#25D366] text-white font-display text-sm tracking-wider rounded hover:scale-105 transition-transform flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <span>WHATSAPP</span>
                        </a>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
