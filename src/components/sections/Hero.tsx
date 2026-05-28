"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import MagneticButton from "@/components/shared/MagneticButton";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full" />,
});

const roles = [
  "AI Researcher",
  "Systems Engineer",
  "Product Thinker",
  "Creative Technologist",
  "Startup Builder",
];

function RotatingRole() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-10 overflow-hidden relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          className="block gradient-text font-display font-bold text-2xl md:text-3xl"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 3.2 }}
    >
      <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
        Scroll
      </span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <ArrowDown size={14} className="text-indigo-400/60" />
      </motion.div>
    </motion.div>
  );
}

const heroLetters = "RUDRANSH".split("");

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />

      {/* 3D Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <HeroScene />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Eyebrow badge */}
        <motion.div
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass border border-indigo-500/20 text-indigo-300/90"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Sparkles size={12} className="text-indigo-400" />
          <span className="font-mono text-xs tracking-[0.2em] uppercase">
            CS Engineer · Manipal University Jaipur
          </span>
          <Sparkles size={12} className="text-indigo-400" />
        </motion.div>

        {/* Name — staggered letter entrance */}
        <div className="flex items-center justify-center gap-0 mb-2 overflow-hidden">
          {heroLetters.map((letter, i) => (
            <motion.span
              key={i}
              className="font-display font-extrabold text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8rem] xl:text-[9rem] leading-none text-white tracking-[-0.03em] block"
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 0.6 + i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="flex items-center justify-center gap-0 mb-8 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          {"DWIVEDI".split("").map((letter, i) => (
            <motion.span
              key={i}
              className="font-display font-extrabold text-[13vw] sm:text-[11vw] md:text-[9vw] lg:text-[8rem] xl:text-[9rem] leading-none tracking-[-0.03em] block"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(99,102,241,0.5)",
              }}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.75,
                delay: 1.0 + i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {letter}
            </motion.span>
          ))}
        </motion.div>

        {/* Rotating role */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          <span className="text-text-secondary text-xl">
            Building at the edge of
          </span>
          <RotatingRole />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-text-muted text-base max-w-lg mx-auto leading-relaxed mb-10"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
        >
          I design systems that think, products that scale, and experiences
          that remember you.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.6 }}
        >
          <MagneticButton
            variant="primary"
            onClick={() =>
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-base px-8 py-4"
          >
            View My Work
          </MagneticButton>
          <MagneticButton
            variant="secondary"
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-base px-8 py-4"
          >
            Let&apos;s Collaborate
          </MagneticButton>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          className="mt-16 flex items-center justify-center gap-8 sm:gap-16 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.7 }}
        >
          {[
            { label: "Projects Shipped", value: "15+" },
            { label: "Research Papers", value: "4" },
            { label: "Hackathon Wins", value: "3" },
            { label: "Users Reached", value: "10K+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-bold text-2xl text-white">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-muted mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
