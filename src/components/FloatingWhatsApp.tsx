"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false);
  const phoneNumber = "919944255210";
  const message = encodeURIComponent("Hi! I want to join Metro Fitness Kovilpalayam. Please share more details.");

  return (
    <div className="fixed bottom-6 right-6 z-[49] flex items-center gap-3">
      {/* Tooltip */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 20 }}
        className="px-3 py-1.5 bg-black/90 text-white font-body text-xs rounded border border-white/10 backdrop-blur-md pointer-events-none whitespace-nowrap shadow-lg"
      >
        Chat with Us
      </motion.div>

      {/* Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] transition-all cursor-pointer group"
      >
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
        
        {/* SVG WhatsApp Icon */}
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 fill-current relative z-10 transition-transform group-hover:rotate-[15deg]"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.504-5.727-1.465L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.389 9.805-9.788.002-2.615-1.01-5.074-2.85-6.917C16.39 2.057 13.93 1.04 11.31 1.04A9.8 9.8 0 0 0 1.516 10.83c-.001 1.562.417 3.09 1.21 4.453l-.994 3.63 3.731-.977-.415-.152z" />
          <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.979-.277-.101-.478-.15-.68.15-.2.301-.775.979-.95 1.18-.175.201-.35.225-.651.075-3.078-1.538-5.187-3.846-5.886-5.053-.175-.301-.018-.465.132-.614.135-.133.3-.351.45-.526.15-.175.2-.3.3-.5.1-.201.05-.375-.025-.526-.075-.15-.68-1.637-.93-2.247-.244-.587-.492-.507-.68-.517-.174-.009-.375-.01-.576-.01-.201 0-.527.075-.803.375-.276.301-1.054 1.029-1.054 2.508 0 1.479 1.076 2.908 1.226 3.109.15.2 2.117 3.232 5.129 4.53 1.009.435 1.796.697 2.41 1.026.73.393 1.4.337 1.927.258.587-.088 1.78-.727 2.03-1.429.25-.702.25-1.302.175-1.429-.075-.127-.275-.201-.576-.352z" />
        </svg>
      </a>
    </div>
  );
}
