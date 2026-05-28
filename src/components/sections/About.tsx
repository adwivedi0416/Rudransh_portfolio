"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionTitle from "@/components/shared/SectionTitle";
import GlassCard from "@/components/shared/GlassCard";
import { Cpu, Telescope, Lightbulb, Zap, Code2, Brain } from "lucide-react";

const timeline = [
  {
    year: "2022",
    event: "First Lines of Impact",
    desc: "Started CCE at Manipal University Jaipur. Fell deep into algorithms, built my first real-world tool — a scheduling system used by 200 students.",
    icon: Code2,
    color: "#06b6d4",
  },
  {
    year: "2023",
    event: "The AI Inflection",
    desc: "Discovered the intersection of machine learning and human experience. Won my first hackathon with an LLM-powered research assistant.",
    icon: Brain,
    color: "#6366f1",
  },
  {
    year: "2024",
    event: "Research & Depth",
    desc: "Interned at IIT Jodhpur's AI Lab, co-authored a conference paper on edge AI. Published QuantumBoard, adopted by 3 professors.",
    icon: Telescope,
    color: "#a855f7",
  },
  {
    year: "2025",
    event: "Building the Future",
    desc: "Leading AI product initiatives, targeting NeurIPS with original research on attention mechanisms, consulting for startups. The mission: build systems that matter.",
    icon: Zap,
    color: "#f59e0b",
  },
];

const philosophy = [
  {
    icon: Cpu,
    title: "Systems Over Features",
    body: "I think in architectures, not checkboxes. Great products are coherent systems where every component amplifies the whole.",
    color: "#6366f1",
  },
  {
    icon: Telescope,
    title: "Research-Driven Execution",
    body: "Every line of code I write is grounded in deep understanding. I study the why before touching the how.",
    color: "#06b6d4",
  },
  {
    icon: Lightbulb,
    title: "Aesthetics as Engineering",
    body: "The best interface is one that disappears. Design is not decoration — it's the interface between human intent and machine capability.",
    color: "#a855f7",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6 pb-12 last:pb-0"
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Vertical connector */}
      <div className="flex flex-col items-center">
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 z-10"
          style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}
          whileHover={{ scale: 1.1, boxShadow: `0 0 20px ${item.color}50` }}
        >
          <Icon size={18} style={{ color: item.color }} />
        </motion.div>
        {index < timeline.length - 1 && (
          <motion.div
            className="w-px flex-1 mt-2"
            style={{ background: `linear-gradient(to bottom, ${item.color}40, transparent)` }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          />
        )}
      </div>

      <div className="pt-1 pb-2">
        <div className="flex items-center gap-3 mb-2">
          <span
            className="font-mono text-xs tracking-[0.15em] font-semibold"
            style={{ color: item.color }}
          >
            {item.year}
          </span>
          <h3 className="font-display font-bold text-lg text-white">
            {item.event}
          </h3>
        </div>
        <p className="text-text-secondary leading-relaxed text-sm max-w-sm">
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function About() {
  const titleRef = useRef(null);
  const inView = useInView(titleRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-violet-600/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Left: title + philosophy */}
          <div ref={titleRef}>
            <SectionTitle
              eyebrow="The Story"
              title="Not just a"
              highlight="developer."
              description="I am a builder who happens to be a student — shipping production systems, publishing research, and thinking deeply about the future of intelligence."
            />

            {/* Large quote */}
            <motion.blockquote
              className="mt-10 pl-5 border-l-2 border-indigo-500/40"
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <p className="text-text-secondary text-lg leading-relaxed italic">
                &ldquo;The most powerful technology is the kind that{" "}
                <span className="text-white not-italic font-medium">
                  amplifies human potential
                </span>{" "}
                without asking to be understood.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-xs text-text-muted tracking-widest uppercase">
                — Rudransh Dwivedi
              </footer>
            </motion.blockquote>

            {/* Philosophy cards */}
            <div className="mt-10 space-y-4">
              {philosophy.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.title}
                    className="glass rounded-xl p-5 flex gap-4 items-start hover:border-white/10 transition-all duration-300 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.12, duration: 0.6 }}
                    whileHover={{ x: 4 }}
                  >
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${p.color}18`, border: `1px solid ${p.color}30` }}
                    >
                      <Icon size={16} style={{ color: p.color }} />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-white mb-1 text-sm">
                        {p.title}
                      </h4>
                      <p className="text-text-muted text-sm leading-relaxed">
                        {p.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: timeline */}
          <div className="lg:pl-8">
            <motion.div
              className="inline-flex items-center gap-2 mb-10"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
            >
              <span className="block w-6 h-px bg-violet-400/70" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-violet-400/90">
                Timeline
              </span>
            </motion.div>

            {timeline.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}

            {/* Mission statement card */}
            <motion.div
              className="mt-8 p-6 rounded-2xl relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.08))",
                border: "1px solid rgba(99,102,241,0.2)",
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/10 rounded-full blur-2xl" />
              <p className="font-mono text-xs text-indigo-400/70 tracking-widest uppercase mb-3">
                Current Mission
              </p>
              <p className="text-white font-display font-semibold text-lg leading-snug">
                Build AI systems that make experts more expert — not systems that replace humans, but ones that expand what humans can imagine.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
