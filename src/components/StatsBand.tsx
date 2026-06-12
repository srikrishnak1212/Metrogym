"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function Counter({ target, duration = 1800 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            
            // Easing: easeOutQuad
            const ease = percentage * (2 - percentage);
            setCount(Math.floor(ease * target));

            if (progress < duration) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function StatsBand() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      opacity: number;
    }> = [];

    const createParticles = () => {
      const count = Math.min(Math.floor(width / 30), 40);
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 2 + 1,
          speedY: -(0.2 + Math.random() * 0.4),
          opacity: Math.random() * 0.4 + 0.1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(232, 0, 14, 0.6)";

      particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        p.y += p.speedY;
        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    createParticles();
    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="relative bg-gradient-to-r from-black via-[#1c0406] to-black py-20 px-6 overflow-hidden clip-diagonal select-none my-12 border-y border-primary/10">
      {/* Background drifting particles canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center items-center justify-center">
          {/* Stat 1 */}
          <div className="flex flex-col items-center">
            <h3 className="font-display text-6xl md:text-8xl text-white tracking-wider flex items-center leading-none">
              <Counter target={500} />
              <span className="text-primary font-bold text-4xl md:text-5xl ml-1">+</span>
            </h3>
            <span className="font-body text-xs md:text-sm uppercase tracking-widest text-gold font-bold mt-2">
              Members
            </span>
          </div>

          {/* Divider 1 */}
          <div className="hidden lg:block h-24 w-[1px] bg-primary/20 self-center justify-self-center" />

          {/* Stat 2 */}
          <div className="flex flex-col items-center">
            <h3 className="font-display text-6xl md:text-8xl text-white tracking-wider flex items-center leading-none">
              <Counter target={40} />
              <span className="text-primary font-bold text-4xl md:text-5xl ml-1">+</span>
            </h3>
            <span className="font-body text-xs md:text-sm uppercase tracking-widest text-gold font-bold mt-2">
              Machines
            </span>
          </div>

          {/* Divider 2 */}
          <div className="hidden lg:block h-24 w-[1px] bg-primary/20 self-center justify-self-center" />

          {/* Stat 3 */}
          <div className="flex flex-col items-center">
            <h3 className="font-display text-6xl md:text-8xl text-white tracking-wider flex items-center leading-none">
              <Counter target={8} />
            </h3>
            <span className="font-body text-xs md:text-sm uppercase tracking-widest text-gold font-bold mt-2">
              Expert Trainers
            </span>
          </div>

          {/* Divider 3 */}
          <div className="hidden lg:block h-24 w-[1px] bg-primary/20 self-center justify-self-center" />

          {/* Stat 4 */}
          <div className="flex flex-col items-center">
            <h3 className="font-display text-6xl md:text-8xl text-white tracking-wider flex items-center leading-none">
              <Counter target={200} />
              <span className="text-primary font-bold text-4xl md:text-5xl ml-1">+</span>
            </h3>
            <span className="font-body text-xs md:text-sm uppercase tracking-widest text-gold font-bold mt-2">
              Transformations
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
