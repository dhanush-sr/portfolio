"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { projects } from "@/data/portfolio";

const colorMap: Record<string, { border: string; bg: string; text: string; chip: string }> = {
  green: {
    border: "hover:border-emerald-500/40",
    bg: "group-hover:shadow-emerald-500/10",
    text: "text-emerald-400",
    chip: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  },
  blue: {
    border: "hover:border-accent-blue/40",
    bg: "group-hover:shadow-accent-blue/10",
    text: "text-accent-blue",
    chip: "bg-accent-blue/10 text-accent-blue border-accent-blue/20",
  },
  violet: {
    border: "hover:border-accent-violet/40",
    bg: "group-hover:shadow-accent-violet/10",
    text: "text-accent-violet",
    chip: "bg-accent-violet/10 text-accent-violet border-accent-violet/20",
  },
};

export default function ProjectsSection() {
  return (
    <SectionWrapper id="projects">
      <SectionHeading label="What I've Built" title="Projects" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const colors = colorMap[project.color] || colorMap.blue;
          const isFeatured = project.featured && index === 0;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`group relative glass-panel rounded-2xl p-6 border border-border transition-all duration-300 ${colors.border} hover:shadow-xl ${colors.bg} flex flex-col gap-5 ${isFeatured ? "lg:col-span-2" : ""}`}
            >
              {/* Subtle glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(600px at 50% 0%, rgba(59,130,246,0.04), transparent 80%)" }} />

              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{project.emoji}</span>
                  <div>
                    <h3 className={`font-display text-xl font-bold ${colors.text}`}>{project.title}</h3>
                    <p className="text-text-muted text-sm font-body">{project.subtitle}</p>
                  </div>
                </div>
                {project.featured && (
                  <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-body font-medium bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                    Featured
                  </span>
                )}
              </div>

              {/* Highlights row */}
              <div className="flex flex-wrap gap-2">
                {project.highlights.map((h) => (
                  <span key={h} className={`px-2.5 py-1 rounded-md text-xs font-body border ${colors.chip}`}>
                    {h}
                  </span>
                ))}
              </div>

              {/* Content grid (two cols for featured) */}
              <div className={`grid gap-4 ${isFeatured ? "md:grid-cols-3" : "grid-cols-1"}`}>
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-body mb-1.5">Problem</p>
                  <p className="text-text-secondary text-sm font-body leading-relaxed">{project.problem}</p>
                </div>
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-body mb-1.5">Approach</p>
                  <p className="text-text-secondary text-sm font-body leading-relaxed">{project.approach}</p>
                </div>
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-widest font-body mb-1.5">Outcome</p>
                  <p className="text-text-secondary text-sm font-body leading-relaxed">{project.outcome}</p>
                </div>
              </div>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border">
                {project.tools.map((tool) => (
                  <span key={tool} className="px-2.5 py-1 rounded-md text-xs font-body text-text-muted bg-surface-2 border border-border">
                    {tool}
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
