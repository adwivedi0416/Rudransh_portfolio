"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FlaskConical, BookOpen, Lightbulb, ArrowUpRight, Clock } from "lucide-react";
import { researchItems } from "@/lib/data";
import SectionTitle from "@/components/shared/SectionTitle";
import type { ResearchItem } from "@/types";

const statusConfig = {
  Published: {
    color: "#10b981",
    bg: "rgba(16,185,129,0.1)",
    border: "rgba(16,185,129,0.25)",
    icon: BookOpen,
  },
  "In Progress": {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.25)",
    icon: FlaskConical,
  },
  Concept: {
    color: "#a855f7",
    bg: "rgba(168,85,247,0.1)",
    border: "rgba(168,85,247,0.25)",
    icon: Lightbulb,
  },
};

function ResearchCard({
  item,
  index,
}: {
  item: ResearchItem;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const config = statusConfig[item.status];
  const Icon = config.icon;

  return (
    <motion.article
      ref={ref}
      className="group relative glass rounded-2xl overflow-hidden border border-white/[0.06] p-7 md:p-8 hover:border-white/[0.1] transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
    >
      {/* Hover glow */}
      <div className="absolute top-0 left-0 right-0 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% -20%, ${config.color}12 0%, transparent 70%)`,
        }}
      />

      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-2">
          {/* Status badge */}
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wider"
            style={{ background: config.bg, border: `1px solid ${config.border}`, color: config.color }}
          >
            <Icon size={10} />
            {item.status}
          </div>
          <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">
            {item.year}
          </span>
        </div>

        {item.venue && (
          <div className="flex items-center gap-1 text-text-muted hover:text-white transition-colors">
            <span className="font-mono text-[10px] tracking-wider">{item.venue}</span>
          </div>
        )}
      </div>

      <h3 className="font-display font-bold text-lg md:text-xl text-white mb-3 leading-snug group-hover:text-white/95 transition-colors">
        {item.title}
      </h3>

      <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
        {item.abstract}
      </p>

      <div className="flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <span key={tag} className="tag text-[10px]">{tag}</span>
        ))}
      </div>
    </motion.article>
  );
}

export default function Research() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="research" className="relative py-32 px-6 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] -translate-y-1/2 bg-violet-600/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <SectionTitle
            eyebrow="Research"
            title="Ideas worth"
            highlight="exploring."
            description="Original research at the frontier of AI — from neural attention to edge inference to cognitive science."
          />

          {/* Research pulse animation */}
          <motion.div
            className="hidden md:flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-50" />
            </div>
            <span className="font-mono text-xs text-text-muted tracking-wider">
              Active research in progress
            </span>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {researchItems.map((item, i) => (
            <ResearchCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Research philosophy */}
        <motion.div
          className="mt-16 p-8 md:p-10 rounded-3xl relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.08), rgba(168,85,247,0.06))",
            border: "1px solid rgba(99,102,241,0.15)",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-violet-600/8 blur-3xl rounded-full" />
          <div className="grid md:grid-cols-3 gap-8 relative">
            {[
              {
                icon: "01",
                title: "First-Principles Thinking",
                body: "I don't research to confirm — I research to discover. Every paper I write challenges an assumption I held the week before.",
              },
              {
                icon: "02",
                title: "Bridge Building",
                body: "My best work happens at intersections: where CS meets cognitive science, where systems meet design, where academia meets product.",
              },
              {
                icon: "03",
                title: "Reproducibility First",
                body: "Every experiment has clean code, documented methodology, and honest results — including the failures.",
              },
            ].map((item) => (
              <div key={item.icon}>
                <span className="font-mono text-xs text-indigo-400/60 tracking-widest">{item.icon}</span>
                <h4 className="font-display font-bold text-white mt-2 mb-3">{item.title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
