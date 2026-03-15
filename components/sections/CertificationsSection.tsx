"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { certifications } from "@/data/portfolio";

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  violet: { bg: "bg-accent-violet/10", text: "text-accent-violet", border: "border-accent-violet/20" },
  blue: { bg: "bg-accent-blue/10", text: "text-accent-blue", border: "border-accent-blue/20" },
  cyan: { bg: "bg-accent-cyan/10", text: "text-accent-cyan", border: "border-accent-cyan/20" },
};

const certIcons: Record<string, string> = {
  brain: "🧠",
  sparkles: "✨",
  layers: "📦",
};

export default function CertificationsSection() {
  return (
    <SectionWrapper id="certifications">
      <SectionHeading label="Credentials" title="Certifications" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {certifications.map((cert, index) => {
          const colors = colorMap[cert.color] || colorMap.blue;
          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`glass-panel rounded-2xl p-6 border ${colors.border} transition-all duration-300 flex items-start gap-4 group hover:shadow-lg`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${colors.bg} border ${colors.border}`}>
                <span className="text-2xl">{certIcons[cert.icon]}</span>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-text-primary leading-snug">{cert.name}</h3>
                <p className={`text-xs font-body mt-1 ${colors.text}`}>{cert.issuer}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
