"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ChevronRight } from "lucide-react";
import { projects } from "@/lib/data";
import type { Project } from "@/types";
import SectionTitle from "@/components/shared/SectionTitle";
import { cn } from "@/lib/utils";

function MetricBadge({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div
      className="flex flex-col items-center px-5 py-4 rounded-xl"
      style={{ background: `${color}12`, border: `1px solid ${color}25` }}
    >
      <span className="font-display font-bold text-2xl text-white">{value}</span>
      <span className="font-mono text-[10px] tracking-widest uppercase text-text-muted mt-1">
        {label}
      </span>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-bg-primary/90 backdrop-blur-xl" />

      <motion.div
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass border border-white/[0.07]"
        initial={{ scale: 0.92, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="h-2 rounded-t-3xl"
          style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}80)` }}
        />
        <div className="p-8 md:p-10">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="font-mono text-xs tracking-[0.15em] uppercase px-3 py-1 rounded-full"
                  style={{ background: `${project.color}18`, color: project.color }}
                >
                  {project.category}
                </span>
                <span className="font-mono text-xs text-text-muted">{project.year}</span>
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white">
                {project.title}
              </h2>
              <p className="text-text-secondary mt-2 text-lg">{project.tagline}</p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            {project.metrics.map((m) => (
              <MetricBadge
                key={m.label}
                label={m.label}
                value={m.value}
                color={project.color}
              />
            ))}
          </div>

          {/* Case Study */}
          <div className="space-y-6">
            {[
              { label: "The Problem", content: project.problem },
              { label: "The Process", content: project.process },
              { label: "The Outcome", content: project.outcome },
            ].map((section) => (
              <div key={section.label}>
                <h4
                  className="font-mono text-xs tracking-[0.2em] uppercase mb-3 font-semibold"
                  style={{ color: project.color }}
                >
                  {section.label}
                </h4>
                <p className="text-text-secondary leading-relaxed">{section.content}</p>
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="mt-8">
            <h4 className="font-mono text-xs tracking-[0.2em] uppercase text-text-muted mb-4">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project;
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      ref={ref}
      className="group relative rounded-2xl overflow-hidden glass border border-white/[0.06] cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={onClick}
      whileHover={{ y: -6 }}
    >
      {/* Color accent bar */}
      <div
        className="h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${project.color}, ${project.color}60)`,
          opacity: hovered ? 1 : 0.5,
          transition: "opacity 0.3s",
        }}
      />

      {/* Glow on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(ellipse at 50% -10%, ${project.color}18 0%, transparent 65%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="p-7 md:p-8">
        {/* Category + year */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 rounded-full"
            style={{
              background: `${project.color}15`,
              color: project.color,
              border: `1px solid ${project.color}30`,
            }}
          >
            {project.category}
          </span>
          <span className="font-mono text-xs text-text-muted">{project.year}</span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-2xl text-white mb-2 group-hover:text-white/95 transition-colors">
          {project.title}
        </h3>
        <p
          className="text-sm font-medium mb-4"
          style={{ color: project.color }}
        >
          {project.tagline}
        </p>

        <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {project.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-display font-bold text-lg text-white">
                {m.value}
              </div>
              <div className="font-mono text-[9px] tracking-wider uppercase text-text-muted">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Stack pills (first 4) */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.stack.slice(0, 4).map((t) => (
            <span key={t} className="tag text-[10px]">{t}</span>
          ))}
          {project.stack.length > 4 && (
            <span className="tag text-[10px]">+{project.stack.length - 4}</span>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-1.5 text-sm font-semibold text-text-secondary group-hover:text-white transition-colors duration-200">
          <span>View Case Study</span>
          <motion.div
            animate={{ x: hovered ? 4 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <ChevronRight size={14} />
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-32 px-6">
      {/* Background radial */}
      <div className="absolute top-20 right-0 w-[500px] h-[400px] bg-indigo-600/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <SectionTitle
            eyebrow="Selected Work"
            title="Things I've"
            highlight="built."
            description="Every project is a case study in thinking, craft, and impact."
          />
          <motion.p
            className="text-text-muted font-mono text-xs tracking-widest uppercase md:text-right"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            {projects.length} projects
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
