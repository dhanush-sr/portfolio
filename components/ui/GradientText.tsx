"use client";
import { motion } from "framer-motion";

interface Props {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
}

export default function GradientText({ text, className = "", as: Tag = "span" }: Props) {
  return (
    <Tag className={`gradient-text ${className}`}>
      {text}
    </Tag>
  );
}

// Section heading component
export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-16 text-center">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-accent-blue text-sm font-medium tracking-widest uppercase mb-3 font-body"
      >
        {label}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="font-display text-4xl md:text-5xl font-bold text-text-primary"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-4 mx-auto h-px w-20 bg-gradient-to-r from-accent-blue to-accent-violet origin-left"
      />
    </div>
  );
}
