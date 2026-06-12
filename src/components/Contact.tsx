"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageSquare, Clock, Compass } from "lucide-react";

export default function Contact() {
  const mapQueryUrl = "https://maps.google.com/maps?q=10.7382557,77.0196255&t=&z=15&ie=UTF8&iwloc=&output=embed";
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=10.7382557,77.0196255";
  const phoneNumber = "+91 99442 55210";
  const whatsappUrl = "https://wa.me/919944255210?text=Hi!%20I%20want%20to%20visit%20Metro%20Fitness%20Kavilpalayam.";

  return (
    <section id="contact" className="py-24 bg-[#080808] relative overflow-hidden select-none border-b border-white/5">
      {/* Background spot */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section title */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.35em] text-primary uppercase block mb-3 animate-pulse"
          >
            Locate Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider scan-line-text inline-block"
          >
            CONTACT & LOCATION
          </motion.h2>
          <div className="h-[2px] bg-primary w-24 mx-auto mt-4" />
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column — Google Map with drop-pin animation */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 pl-4 mb-2">
              {/* Custom SVG Location Pin Dropper */}
              <div className="relative w-12 h-12 flex items-center justify-center">
                {/* Red Ripple base */}
                <span className="absolute w-8 h-8 rounded-full bg-primary/20 border border-primary/40 animate-ping" />
                <span className="absolute w-4 h-4 rounded-full bg-primary/40 animate-ping" style={{ animationDelay: "400ms" }} />
                
                {/* Motion Pin */}
                <motion.div
                  initial={{ y: -30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.3 }}
                  className="relative z-10 text-primary"
                >
                  <MapPin className="w-8 h-8 fill-primary/10" />
                </motion.div>
              </div>

              <div>
                <span className="text-[10px] text-primary font-black uppercase tracking-widest block">
                  Find us on the map
                </span>
                <span className="font-body text-xs text-white/50">
                  Cheran Nagar - Pollachi Main Road, Kovilpalayam
                </span>
              </div>
            </div>

            {/* Google Map Box */}
            <div className="relative w-full aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-red-glow/10 hover:border-primary/30 transition-colors">
              <iframe
                title="Metro Fitness Location Map"
                src={mapQueryUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  // Inverts map colors to dark mode to match design theme
                  filter: "invert(90%) hue-rotate(185deg) saturate(160%) brightness(85%) contrast(95%)",
                }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column — Contact Details */}
          <div className="glass-card rounded-2xl border border-white/5 p-8 space-y-8 bg-black/40">
            
            <h3 className="font-display text-3xl tracking-wider text-white border-b border-white/5 pb-2">
              GET IN TOUCH
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <span className="p-2.5 bg-primary/10 border border-primary/20 text-primary rounded-lg mt-0.5">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="font-display text-lg text-white tracking-wider leading-none mb-1.5">
                    ADDRESS
                  </h4>
                  <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed">
                    Cheran Nagar - Pollachi Main Road, Kovilpalayam,<br />
                    Tamil Nadu, India &mdash; 642110 (Coimbatore District)
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className="flex gap-4 items-start">
                <span className="p-2.5 bg-primary/10 border border-primary/20 text-primary rounded-lg mt-0.5">
                  <Clock className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="font-display text-lg text-white tracking-wider leading-none mb-1.5">
                    GYM HOURS
                  </h4>
                  <p className="font-body text-xs md:text-sm text-white/70 leading-relaxed">
                    <span className="font-bold text-white">Mon &ndash; Sat:</span> 5:30 AM &ndash; 10:00 PM <br />
                    <span className="font-bold text-white">Sunday:</span> 6:00 AM &ndash; 8:00 PM
                  </p>
                </div>
              </div>

              {/* Phones & Socials */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone Call */}
                <a
                  href={`tel:${phoneNumber.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-[#080808] hover:border-primary/40 transition-colors cursor-pointer"
                >
                  <span className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider block">Call Phone</span>
                    <span className="font-body text-xs text-white font-semibold">{phoneNumber}</span>
                  </div>
                </a>

                {/* Instagram Direct */}
                <a
                  href="https://instagram.com/metrofitnesskovilpalayam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border border-white/5 bg-[#080808] hover:border-primary/40 transition-colors cursor-pointer"
                >
                  <span className="p-2 bg-primary/10 rounded-lg text-primary">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </span>
                  <div>
                    <span className="text-[9px] text-white/40 font-bold uppercase tracking-wider block">Instagram</span>
                    <span className="font-body text-xs text-white font-semibold">@metrofitness</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-white/5">
              {/* Directions Button */}
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-glass border border-white/10 hover:border-primary text-white font-display text-sm tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4" />
                GET DIRECTIONS
              </a>

              {/* Direct WhatsApp Message */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-[#25D366] hover:bg-[#20ba56] text-white font-display text-sm tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors shadow-lg cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                WHATSAPP CHAT
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
