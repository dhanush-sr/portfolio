"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { experience } from "@/data/portfolio";

const colorStyles: Record<string, { dot: string; badge: string; border: string }> = {
  blue: {
    dot: "bg-accent-blue shadow-glow-blue",
    badge: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
    border: "hover:border-accent-blue/30",
  },
  violet: {
    dot: "bg-accent-violet shadow-glow-violet",
    badge: "bg-accent-violet/10 text-accent-violet border-accent-violet/20",
    border: "hover:border-accent-violet/30",
  },
};

export default function ExperienceSection() {
  return (
    <SectionWrapper id="experience">
      <SectionHeading label="My Journey" title="Experience" />

      <div className="relative max-w-3xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent-blue/40 via-accent-violet/20 to-transparent" />

        <div className="flex flex-col gap-10">
          {experience.map((exp, index) => {
            const colors = colorStyles[exp.color] || colorStyles.blue;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative pl-12 md:pl-20"
              >
                {/* Timeline dot */}
                <div className={`absolute left-2 md:left-6 w-5 h-5 rounded-full border-2 border-background ${colors.dot} top-2 -translate-x-1/2 flex items-center justify-center`}>
                  <div className="w-2 h-2 rounded-full bg-white/80" />
                </div>

                <div className={`glass-panel rounded-2xl p-6 border border-border transition-all duration-300 ${colors.border}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-text-primary">{exp.role}</h3>
                      <p className="text-text-secondary font-body text-sm mt-0.5">{exp.org}</p>
                    </div>
                    <div className="flex flex-col gap-2 items-end">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-body border ${colors.badge}`}>
                        {exp.type}
                      </span>
                      <span className="text-text-muted text-xs font-body">{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex gap-2.5 text-text-secondary text-sm font-body">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-blue/50 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
