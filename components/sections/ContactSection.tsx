"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { profile } from "@/data/portfolio";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate send (replace with actual endpoint / formspree / email.js)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  const socials = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "✉️" },
    { label: "GitHub", value: "github.com/dhanush", href: profile.github, icon: "🐙" },
    { label: "LinkedIn", value: "linkedin.com/in/dhanush", href: profile.linkedin, icon: "💼" },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionHeading label="Get In Touch" title="Contact Me" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left: Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-text-secondary font-body text-lg leading-relaxed mb-8">
            Open to exciting roles, collaborations, and ideas at the intersection of AI and product. 
            If you&apos;re building something interesting — let&apos;s talk.
          </p>

          <div className="space-y-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-panel rounded-xl border border-border hover:border-accent-blue/30 transition-all duration-300 group"
              >
                <span className="text-xl w-10 text-center">{s.icon}</span>
                <div>
                  <p className="text-text-muted text-xs font-body uppercase tracking-widest">{s.label}</p>
                  <p className="text-text-primary text-sm font-body group-hover:text-accent-blue transition-colors">{s.value}</p>
                </div>
                <svg className="w-4 h-4 text-text-muted group-hover:text-accent-blue ml-auto transition-all group-hover:translate-x-1 duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right: Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-7 border border-border space-y-5">
            <div>
              <label className="block text-text-muted text-xs uppercase tracking-widest font-body mb-2">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary text-sm font-body placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-accent-blue/3 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-text-muted text-xs uppercase tracking-widest font-body mb-2">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary text-sm font-body placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-accent-blue/3 transition-all duration-200"
              />
            </div>
            <div>
              <label className="block text-text-muted text-xs uppercase tracking-widest font-body mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className="w-full bg-surface-2 border border-border rounded-xl px-4 py-3 text-text-primary text-sm font-body placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50 focus:bg-accent-blue/3 transition-all duration-200 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "sent"}
              className="w-full py-3.5 rounded-xl font-medium text-sm text-white transition-all duration-300 disabled:opacity-60 relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)" }}
            >
              {status === "idle" && "Send Message"}
              {status === "sending" && (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Sending...
                </span>
              )}
              {status === "sent" && "✓ Message Sent!"}
              {status === "error" && "Something went wrong"}
            </button>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
