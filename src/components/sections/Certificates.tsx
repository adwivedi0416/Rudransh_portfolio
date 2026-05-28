"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Brain, Cloud, Cpu, GraduationCap, Layers, Trophy, Award } from "lucide-react";
import { certificates } from "@/lib/data";
import SectionTitle from "@/components/shared/SectionTitle";

const iconMap: Record<string, React.ElementType> = {
  brain: Brain,
  cloud: Cloud,
  cpu: Cpu,
  "graduation-cap": GraduationCap,
  layers: Layers,
  trophy: Trophy,
};

function CertCard({
  cert,
  index,
}: {
  cert: (typeof certificates)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = iconMap[cert.icon] || Award;

  return (
    <motion.div
      ref={ref}
      className="group relative glass rounded-2xl p-6 border border-white/[0.06] overflow-hidden hover:border-white/[0.1] transition-all duration-300"
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
    >
      {/* Background gradient */}
      <div
        className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `${cert.color}18` }}
      />

      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, transparent, ${cert.color}, transparent)` }}
      />

      <div className="flex items-start gap-4 relative">
        {/* Icon */}
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: `${cert.color}15`,
            border: `1px solid ${cert.color}30`,
          }}
        >
          <Icon size={18} style={{ color: cert.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-white text-sm leading-snug mb-1.5 line-clamp-2">
            {cert.name}
          </h3>
          <p className="text-text-muted text-xs mb-3">{cert.issuer}</p>

          <div className="flex items-center justify-between">
            <span
              className="font-mono text-xs px-2.5 py-0.5 rounded-full"
              style={{
                background: `${cert.color}12`,
                border: `1px solid ${cert.color}25`,
                color: cert.color,
              }}
            >
              {cert.year}
            </span>
            <Award size={12} style={{ color: cert.color, opacity: 0.6 }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[200px] bg-indigo-600/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <SectionTitle
            eyebrow="Credentials"
            title="Proof of"
            highlight="commitment."
            description="Continuous learning is not a checkbox — it's a practice."
          />
          <motion.div
            className="flex items-center gap-2 text-text-muted"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Award size={14} />
            <span className="font-mono text-xs tracking-widest uppercase">
              {certificates.length} credentials
            </span>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>

        {/* Hackathon spotlight */}
        <motion.div
          className="mt-10 p-7 md:p-8 rounded-3xl relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(249,115,22,0.05))",
            border: "1px solid rgba(245,158,11,0.2)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10">
            <Trophy size={80} className="text-amber-400" />
          </div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <Trophy size={18} className="text-amber-400" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-amber-400/80">
                Competition Record
              </span>
            </div>
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { label: "Hackathons Won", value: "3" },
                { label: "Hackathons Entered", value: "7" },
                { label: "Win Rate", value: "43%" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-extrabold text-3xl text-white">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-text-muted mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
