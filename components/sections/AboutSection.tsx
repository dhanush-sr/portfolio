"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { SectionHeading } from "@/components/ui/GradientText";
import { profile } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <SectionWrapper id="about">
      <SectionHeading label="Who I Am" title="About Me" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: Avatar + stats */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center lg:items-start gap-8"
        >
          {/* Profile Photo */}
          <div className="relative group">
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-3xl overflow-hidden glass-panel border border-white/10 relative z-10">
              <img 
                src="/profile.png" 
                alt={profile.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
            </div>
            
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-blue/20 blur-[60px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-violet/20 blur-3xl rounded-full" />

            {/* Floating badge */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-3 -right-3 z-20 px-4 py-2 rounded-xl glass-panel border border-accent-cyan/30 text-xs font-display font-medium text-accent-cyan flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              AI Engineer
            </motion.div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
            {[
              { label: "CGPA", value: "7.81", sub: "PES University" },
              { label: "Projects", value: "3+", sub: "AI Systems Built" },
              { label: "Hackathons", value: "2", sub: "Top Placements" },
              { label: "Batch", value: "2028", sub: "Expected Grad" },
            ].map((stat) => (
              <div key={stat.label} className="glass-panel rounded-xl p-4 border border-border hover:border-accent-blue/20 transition-all duration-300">
                <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="text-text-secondary text-xs font-body mt-0.5">{stat.label}</div>
                <div className="text-text-muted text-xs font-body">{stat.sub}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: Text + interests */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <p className="text-text-secondary font-body text-lg leading-relaxed mb-6">
            {profile.about}
          </p>
          <p className="text-text-muted font-body text-base leading-relaxed mb-8">
            I'm driven by the intersection of machine learning research and product engineering — 
            building systems that <span className="text-text-primary">perceive, reason, and act</span> in the real world. 
            From crop disease diagnostics with 99.5% accuracy to gesture-based HCI systems, 
            I turn ambitious ideas into deployable AI products.
          </p>
          <p className="text-text-muted font-body text-base leading-relaxed mb-8">
            Seeking opportunities to apply ML and software engineering skills to build impactful, 
            AI-first products at the intersection of intelligence and usability.
          </p>

          {/* Interests */}
          <div>
            <p className="text-text-muted text-sm font-body mb-4 uppercase tracking-widest">Focus Areas</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest, i) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ scale: 1.05 }}
                  className="px-3 py-1.5 rounded-lg text-sm font-body border border-border bg-surface hover:border-accent-blue/30 hover:bg-accent-blue/5 hover:text-accent-blue text-text-secondary transition-all duration-200 cursor-default"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
