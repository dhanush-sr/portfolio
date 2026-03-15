"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { skills } from "@/data/portfolio";

const colorMap: Record<string, { pill: string; icon: string }> = {
  blue: { pill: "bg-accent-blue/8 text-accent-blue border-accent-blue/15 hover:bg-accent-blue/15 hover:border-accent-blue/30", icon: "text-accent-blue" },
  violet: { pill: "bg-accent-violet/8 text-accent-violet border-accent-violet/15 hover:bg-accent-violet/15 hover:border-accent-violet/30", icon: "text-accent-violet" },
  cyan: { pill: "bg-accent-cyan/8 text-accent-cyan border-accent-cyan/15 hover:bg-accent-cyan/15 hover:border-accent-cyan/30", icon: "text-accent-cyan" },
};

const categoryIcons: Record<string, string> = {
  code: "< />",
  tool: "⚙️",
  database: "🗄️",
  brain: "🧠",
  lightbulb: "💡",
};

export default function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading label="My Arsenal" title="Skills & Technologies" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group, gIndex) => {
          const colors = colorMap[group.color] || colorMap.blue;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gIndex * 0.08, duration: 0.5 }}
              className="glass-panel rounded-2xl p-6 border border-border hover:border-accent-blue/20 transition-all duration-300 group"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className={`font-mono text-lg ${colors.icon}`}>
                  {categoryIcons[group.icon]}
                </span>
                <h3 className="font-display text-base font-semibold text-text-primary">{group.category}</h3>
              </div>

              {/* Skill tags */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill, sIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gIndex * 0.06 + sIndex * 0.04 }}
                    whileHover={{ scale: 1.06, y: -1 }}
                    className={`px-3 py-1 rounded-lg text-sm font-body font-medium border transition-all duration-200 cursor-default ${colors.pill}`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
