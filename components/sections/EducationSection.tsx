"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { education } from "@/data/portfolio";

export default function EducationSection() {
  return (
    <SectionWrapper id="education">
      <SectionHeading label="Academic Background" title="Education" />

      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((edu, index) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            className={`glass-panel rounded-2xl p-6 border transition-all duration-300 ${edu.highlight ? "border-accent-blue/30 hover:border-accent-blue/50" : "border-border hover:border-accent-violet/30"}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${edu.highlight ? "bg-accent-blue/10 border border-accent-blue/20" : "bg-accent-violet/10 border border-accent-violet/20"}`}>
                  <span className="text-xl">{edu.highlight ? "🎓" : "📚"}</span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-text-primary">{edu.institution}</h3>
                  <p className="text-text-secondary font-body text-sm mt-0.5">{edu.degree}</p>
                  <p className="text-text-muted font-body text-xs mt-1">{edu.location}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className={`px-3 py-1 rounded-full text-sm font-display font-bold ${edu.highlight ? "gradient-text" : "text-accent-violet"}`}>
                  {edu.gpa}
                </span>
                <span className="text-text-muted text-xs font-body">{edu.period}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
