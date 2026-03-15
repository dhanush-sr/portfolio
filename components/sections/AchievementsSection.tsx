"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { achievements } from "@/data/portfolio";

const colorStyles: Record<string, { border: string; badgeBg: string; glow: string }> = {
  gold: { border: "border-yellow-500/20 hover:border-yellow-500/40", badgeBg: "bg-yellow-500/10 text-yellow-400", glow: "group-hover:shadow-yellow-500/10" },
  blue: { border: "border-accent-blue/20 hover:border-accent-blue/40", badgeBg: "bg-accent-blue/10 text-accent-blue", glow: "group-hover:shadow-accent-blue/10" },
};

export default function AchievementsSection() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeading label="Recognition" title="Achievements" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {achievements.map((achievement, index) => {
          const colors = colorStyles[achievement.color] || colorStyles.blue;
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className={`group relative glass-panel rounded-2xl p-7 border transition-all duration-300 ${colors.border} hover:shadow-xl ${colors.glow}`}
            >
              {/* Badge */}
              <div className="flex items-center gap-4 mb-5">
                <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center font-display font-bold ${colors.badgeBg}`}>
                  <span className="text-3xl leading-none">{achievement.badge}</span>
                  <span className="text-xs mt-0.5">{achievement.place}</span>
                </div>
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-body mb-1">{achievement.event}</p>
                  <h3 className="font-display text-lg font-semibold text-text-primary leading-tight">{achievement.title}</h3>
                </div>
              </div>

              <p className="text-text-secondary font-body text-sm leading-relaxed mb-5">
                {achievement.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {achievement.tags.map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-md text-xs font-body text-text-muted bg-surface-2 border border-border">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
