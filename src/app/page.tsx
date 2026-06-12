"use client";

import React, { useEffect } from "react";
import { useStore } from "@/store/useStore";

// Section Components
import Hero3D from "@/components/Hero3D";
import About from "@/components/About";
import StatsBand from "@/components/StatsBand";
import GymTour3D from "@/components/GymTour3D";
import Transformations from "@/components/Transformations";
import Pricing from "@/components/Pricing";
import Trainers from "@/components/Trainers";
import BMICalculator from "@/components/BMICalculator";
import Gallery from "@/components/Gallery";
import AIAssistant from "@/components/AIAssistant";
import Contact from "@/components/Contact";
import Outro3D from "@/components/Outro3D";

const SECTIONS = [
  "hero",
  "about",
  "tour",
  "transformations",
  "pricing",
  "trainers",
  "bmi",
  "gallery",
  "contact",
  "outro"
];

export default function Home() {
  const setActiveSection = useStore((state) => state.setActiveSection);

  useEffect(() => {
    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, {
      root: null, // Uses viewport
      rootMargin: "-25% 0px -55% 0px", // Trigger active states when section is centered
      threshold: 0.05,
    });

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return (
    <div className="flex flex-col min-h-screen bg-[#080808]">
      {/* 1. Hero Full-Viewport Header Section */}
      <Hero3D />

      {/* 2. About Glassmorphic Grid Cards Section */}
      <About />

      {/* 3. Cinematic Stats Count-Up Band */}
      <StatsBand />

      {/* 4. Interactive 3D Gym Floor Map Tour */}
      <GymTour3D />

      {/* 5. Before/After transformations comparison slider & testimonies */}
      <Transformations />

      {/* 6. Membership Plans &confetti burst interactions */}
      <Pricing />

      {/* 7. Coaches profile listing section */}
      <Trainers />

      {/* 8. Biometric BMI & Calorie/Macro calculator */}
      <BMICalculator />

      {/* 9. Visual Masonry Grid &Lightbox banner */}
      <Gallery />

      {/* 10. AI Trainer Assistant popup widget &Daily quote carousel */}
      <AIAssistant />

      {/* 11. Contacts details &Google Maps embed */}
      <Contact />

      {/* 12. Cinematic Outro 3D dumbbells, God-Rays &footer */}
      <Outro3D />
    </div>
  );
}
