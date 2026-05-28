"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/shared/MagneticButton";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/", handle: "@rudranshdwivedi" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/", handle: "in/rudransh-dwivedi" },
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com/", handle: "@rudranshdwivedi" },
];

function TypewriterText({ text }: { text: string }) {
  const letters = text.split("");

  return (
    <span>
      {letters.map((l, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.025, duration: 0.4 }}
          className="inline-block"
        >
          {l === " " ? " " : l}
        </motion.span>
      ))}
    </span>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-32 md:py-40 px-6 overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 bg-section-glow pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/8 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Giant heading */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-2 mb-6"
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="block w-6 h-px bg-indigo-400/70" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-indigo-400/90">
              Contact
            </span>
          </motion.div>

          <h2 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] tracking-tight mb-6">
            <TypewriterText text="Let's build" />
            <br />
            <span className="gradient-text">
              <TypewriterText text="the future." />
            </span>
          </h2>

          <motion.p
            className="text-text-secondary text-lg max-w-lg mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Whether it&apos;s a research collaboration, a product idea, a job opportunity,
            or just a fascinating problem — I want to hear about it.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          {/* Left: contact card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            {/* Email */}
            <div className="glass rounded-2xl p-6 border border-white/[0.06] mb-6 group hover:border-indigo-500/30 transition-all duration-300">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-text-muted mb-2">
                Primary
              </p>
              <a
                href="mailto:rudranshdwivedi@example.com"
                className="flex items-center gap-3 group"
              >
                <Mail size={18} className="text-indigo-400 flex-shrink-0" />
                <span className="font-display font-bold text-xl text-white group-hover:text-indigo-300 transition-colors">
                  rudranshdwivedi
                  <span className="text-indigo-400">@example.com</span>
                </span>
                <ArrowUpRight
                  size={14}
                  className="text-text-muted group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-200 ml-auto flex-shrink-0"
                />
              </a>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {socialLinks.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl glass border border-white/[0.06] hover:border-white/[0.12] group transition-all duration-200"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-9 h-9 rounded-lg glass flex items-center justify-center group-hover:bg-indigo-600/20 transition-colors">
                      <Icon size={16} className="text-text-secondary group-hover:text-indigo-300 transition-colors" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-white">{s.label}</div>
                      <div className="font-mono text-xs text-text-muted">{s.handle}</div>
                    </div>
                    <ArrowUpRight
                      size={12}
                      className="ml-auto text-text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {sent ? (
              <motion.div
                className="glass rounded-2xl p-10 border border-emerald-500/30 text-center"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <motion.div
                  className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: 2, duration: 0.5 }}
                >
                  <Send size={24} className="text-emerald-400" />
                </motion.div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  Message received!
                </h3>
                <p className="text-text-secondary text-sm">
                  I&apos;ll get back to you within 24 hours. Let&apos;s build something great.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block font-mono text-xs tracking-[0.15em] uppercase text-text-muted mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-text-muted focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-600/[0.05] transition-all duration-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-[0.15em] uppercase text-text-muted mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder="Tell me about your project, idea, or just say hi..."
                    className="w-full px-4 py-3.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-text-muted focus:outline-none focus:border-indigo-500/50 focus:bg-indigo-600/[0.05] transition-all duration-200 text-sm resize-none"
                  />
                </div>
                <MagneticButton
                  variant="primary"
                  className="w-full justify-center py-4 text-base"
                >
                  <Send size={15} />
                  Send Message
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
