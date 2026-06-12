"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useStore } from "@/store/useStore";
import SoundToggle from "./SoundToggle";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Tour", href: "#tour" },
  { name: "Results", href: "#transformations" },
  { name: "Plans", href: "#pricing" },
  { name: "Trainers", href: "#trainers" },
  { name: "BMI", href: "#bmi" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { activeSection, theme, toggleTheme } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#080808]/85 border-b border-primary/10 py-3 backdrop-blur-md shadow-red-glow/10"
            : "bg-transparent py-5"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="w-8 h-8 rounded bg-primary flex items-center justify-center font-display text-xl text-white font-bold group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(232,0,14,0.6)]">
              M
            </span>
            <span className="font-display text-2xl tracking-wider text-white select-none">
              METRO <span className="text-primary">FITNESS</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-semibold tracking-wider transition-colors duration-250 relative py-1 cursor-pointer ${
                    isActive ? "text-primary font-bold" : "text-white/70 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Utilities */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-primary/20 bg-glass text-white backdrop-blur-md transition-all hover:bg-primary/20 hover:border-primary active:scale-95 flex items-center justify-center cursor-pointer"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? <Sun className="w-5 h-5 text-gold" /> : <Moon className="w-5 h-5 text-primary" />}
            </button>

            {/* Sound Toggle */}
            <SoundToggle />

            {/* CTA Join Button */}
            <a
              href="#pricing"
              onClick={(e) => handleNavClick(e, "#pricing")}
              className="px-5 py-2.5 bg-primary text-white font-display text-lg tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(232,0,14,0.4)] hover:shadow-[0_0_30px_rgba(232,0,14,0.7)] text-center cursor-pointer"
            >
              JOIN NOW
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full border border-primary/10 bg-glass text-white"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-primary" />}
            </button>
            <SoundToggle />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-primary/15 bg-glass text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#080808]/98 backdrop-blur-2xl flex flex-col justify-center items-center lg:hidden"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex flex-col gap-6 text-center select-none">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`font-display text-3xl tracking-widest cursor-pointer ${
                      isActive ? "text-primary" : "text-white/80 hover:text-white"
                    }`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx, duration: 0.4 }}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
              <motion.a
                href="#pricing"
                onClick={(e) => handleNavClick(e, "#pricing")}
                className="mt-6 px-8 py-3 bg-primary text-white font-display text-xl tracking-widest rounded-full shadow-[0_0_20px_rgba(232,0,14,0.4)] cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: NAV_LINKS.length * 0.1, duration: 0.4 }}
              >
                JOIN NOW
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
