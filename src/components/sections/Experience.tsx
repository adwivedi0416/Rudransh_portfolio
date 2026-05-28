"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, FlaskConical, Users, Star } from "lucide-react";
import { experiences } from "@/lib/data";
import SectionTitle from "@/components/shared/SectionTitle";
import type { ExperienceItem } from "@/types";

const typeConfig = {
  work: { icon: Briefcase, color: "#06b6d4", label: "Work" },
  leadership: { icon: Users, color: "#f59e0b", label: "Leadership" },
  research: { icon: FlaskConical, color: "#a855f7", label: "Research" },
};

function ExperienceCard({
  item,
  index,
}: {
  item: ExperienceItem;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const config = typeConfig[item.type];
  const Icon = config.icon;
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      className="group relative flex gap-6 md:gap-10"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Timeline spine */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Icon node */}
        <motion.div
          className="w-12 h-12 rounded-2xl flex items-center justify-center z-10 relative"
          style={{
            background: `${config.color}15`,
            border: `1px solid ${config.color}30`,
          }}
          whileHover={{
            scale: 1.1,
            boxShadow: `0 0 24px ${config.color}40`,
          }}
        >
          <Icon size={18} style={{ color: config.color }} />
        </motion.div>

        {/* Connector line */}
        {index < experiences.length - 1 && (
          <motion.div
            className="w-px flex-1 my-2"
            style={{ background: `linear-gradient(to bottom, ${config.color}35, transparent)` }}
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1, delay: index * 0.1 + 0.4 }}
          />
        )}
      </div>

      {/* Card */}
      <div className="pb-12 flex-1 group">
        <motion.div
          className="glass rounded-2xl p-6 md:p-7 border border-white/[0.06] group-hover:border-white/[0.1] transition-all duration-300 relative overflow-hidden"
          whileHover={{ y: -3, x: 3 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {/* Hover glow */}
          <div
            className="absolute top-0 right-0 w-48 h-48 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse at top right, ${config.color}10 0%, transparent 70%)`,
            }}
          />

          {/* Type badge + period */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono tracking-wider"
              style={{
                background: `${config.color}12`,
                border: `1px solid ${config.color}25`,
                color: config.color,
              }}
            >
              <Icon size={10} />
              {config.label}
            </div>
            <span className="font-mono text-xs text-text-muted">{item.period}</span>
          </div>

          {/* Role + org */}
          <h3 className="font-display font-bold text-xl text-white mb-1">{item.role}</h3>
          <p
            className="font-semibold text-sm mb-4"
            style={{ color: config.color }}
          >
            {item.org}
          </p>

          <p className="text-text-secondary text-sm leading-relaxed mb-5">
            {item.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="tag text-[10px]">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute left-0 top-1/3 w-[400px] h-[400px] bg-amber-500/4 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionTitle
          eyebrow="Experience"
          title="Where I've"
          highlight="grown."
          description="Research labs, startups, and communities — building real things with real stakes."
          className="mb-16"
        />

        <div>
          {experiences.map((item, i) => (
            <ExperienceCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Currently seeking */}
        <motion.div
          className="mt-6 p-6 rounded-2xl flex items-center gap-4 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.1), rgba(168,85,247,0.07))",
            border: "1px solid rgba(99,102,241,0.2)",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <div className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-40" />
          </div>
          <div>
            <p className="font-display font-semibold text-white text-sm">
              Open to opportunities
            </p>
            <p className="text-text-muted text-xs mt-0.5">
              Research internships · Full-time roles · Startup advising · Interesting problems
            </p>
          </div>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="ml-auto flex-shrink-0 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-indigo-600/70 hover:bg-indigo-600 border border-indigo-500/40 transition-all duration-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Get in touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
