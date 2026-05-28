"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/lib/data";
import SectionTitle from "@/components/shared/SectionTitle";

function SkillBar({
  name,
  level,
  color,
  index,
  inView,
}: {
  name: string;
  level: number;
  color: string;
  index: number;
  inView: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">
          {name}
        </span>
        <motion.span
          className="font-mono text-xs font-semibold"
          style={{ color }}
          animate={{ opacity: hovered ? 1 : 0.5 }}
        >
          {level}%
        </motion.span>
      </div>

      {/* Track */}
      <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
        <motion.div
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${color}aa, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1.2,
            delay: index * 0.07 + 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.25) 50%, transparent 100%)",
              backgroundSize: "60% 100%",
            }}
            animate={{ backgroundPosition: ["−60% 0", "160% 0"] }}
            transition={{
              duration: 2,
              delay: index * 0.07 + 1.2,
              ease: "linear",
            }}
          />
          {/* Tip dot */}
          <motion.div
            className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full translate-x-1/2"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
            animate={{ opacity: hovered ? 1 : 0.7 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function CategoryCard({
  category,
  index,
}: {
  category: (typeof skillCategories)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="glass rounded-2xl p-7 border border-white/[0.06] hover:border-white/[0.1] transition-colors duration-300"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-7">
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: category.color, boxShadow: `0 0 10px ${category.color}` }}
        />
        <h3
          className="font-display font-bold text-lg"
          style={{ color: category.color }}
        >
          {category.name}
        </h3>
        <span className="ml-auto font-mono text-xs text-text-muted">
          {category.skills.length} skills
        </span>
      </div>

      {/* Skills */}
      <div className="space-y-4">
        {category.skills.map((skill, i) => (
          <SkillBar
            key={skill.name}
            name={skill.name}
            level={skill.level}
            color={category.color}
            index={i}
            inView={inView}
          />
        ))}
      </div>
    </motion.div>
  );
}

function ConstellationNode({
  x,
  y,
  size,
  color,
  label,
  delay,
}: {
  x: number;
  y: number;
  size: number;
  color: string;
  label: string;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
    >
      {/* Glow ring */}
      <motion.circle
        cx={x}
        cy={y}
        r={size + 8}
        fill="none"
        stroke={color}
        strokeWidth={1}
        opacity={0.15}
        animate={{ r: hovered ? size + 14 : size + 8 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
      {/* Main node */}
      <motion.circle
        cx={x}
        cy={y}
        r={size}
        fill={`${color}30`}
        stroke={color}
        strokeWidth={1.5}
        opacity={0.8}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={{
          r: hovered ? size * 1.3 : size,
          opacity: hovered ? 1 : 0.8,
        }}
        style={{ cursor: "pointer" }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />
      {/* Label */}
      <motion.text
        x={x}
        y={y + size + 16}
        textAnchor="middle"
        fontSize={10}
        fill={hovered ? "#f8fafc" : "#64748b"}
        fontFamily="JetBrains Mono, monospace"
        animate={{ opacity: hovered ? 1 : 0.6 }}
      >
        {label}
      </motion.text>
    </motion.g>
  );
}

function SkillConstellation() {
  const nodes = [
    // AI/ML cluster
    { x: 180, y: 120, size: 18, color: "#6366f1", label: "PyTorch", delay: 0.1 },
    { x: 130, y: 80, size: 14, color: "#6366f1", label: "TensorFlow", delay: 0.15 },
    { x: 230, y: 75, size: 16, color: "#6366f1", label: "CV", delay: 0.2 },
    { x: 160, y: 170, size: 14, color: "#6366f1", label: "NLP", delay: 0.25 },
    // Engineering cluster
    { x: 420, y: 140, size: 20, color: "#06b6d4", label: "TypeScript", delay: 0.1 },
    { x: 470, y: 90, size: 16, color: "#06b6d4", label: "React", delay: 0.15 },
    { x: 480, y: 180, size: 15, color: "#06b6d4", label: "Python", delay: 0.2 },
    { x: 370, y: 100, size: 13, color: "#06b6d4", label: "Next.js", delay: 0.25 },
    // Infrastructure cluster
    { x: 310, y: 280, size: 14, color: "#a855f7", label: "Docker", delay: 0.1 },
    { x: 370, y: 310, size: 12, color: "#a855f7", label: "AWS", delay: 0.15 },
    { x: 250, y: 310, size: 13, color: "#a855f7", label: "PostgreSQL", delay: 0.2 },
    // Central
    { x: 305, y: 180, size: 22, color: "#f59e0b", label: "Systems", delay: 0.05 },
  ];

  const lines = [
    [0, 11], [1, 11], [2, 11], [3, 11],
    [4, 11], [5, 11], [6, 11], [7, 11],
    [8, 11], [9, 11], [10, 11],
    [0, 1], [0, 2], [0, 3],
    [4, 5], [4, 6], [4, 7],
    [8, 9], [8, 10],
  ];

  return (
    <svg
      viewBox="0 0 600 400"
      className="w-full opacity-90"
      style={{ maxHeight: 360 }}
    >
      {/* Lines */}
      {lines.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={`${nodes[a].color}25`}
          strokeWidth={1}
          strokeDasharray="4 4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.04 + 0.3, duration: 0.8 }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((node, i) => (
        <ConstellationNode key={i} {...node} />
      ))}
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      {/* Ambient */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-cyan-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionTitle
          eyebrow="Capabilities"
          title="The tools of my"
          highlight="craft."
          description="Technical fluency across the full stack — from GPU-level ML training to production-grade web systems."
          className="mb-16"
        />

        {/* Constellation visualization */}
        <motion.div
          className="mb-16 glass rounded-3xl p-6 md:p-10 border border-white/[0.06] overflow-hidden relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute top-4 left-6">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-indigo-400/60">
              Skill Constellation
            </span>
          </div>
          {/* Color legend */}
          <div className="absolute top-4 right-6 flex items-center gap-4">
            {[
              { color: "#6366f1", label: "AI / ML" },
              { color: "#06b6d4", label: "Engineering" },
              { color: "#a855f7", label: "Infra" },
              { color: "#f59e0b", label: "Core" },
            ].map((l) => (
              <div key={l.label} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                <span className="font-mono text-[9px] text-text-muted tracking-wider hidden sm:block">
                  {l.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <SkillConstellation />
          </div>
        </motion.div>

        {/* Detailed category cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
