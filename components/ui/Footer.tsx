"use client";
import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-border bg-surface/50 py-10 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-lg gradient-text">DSR</span>
          <span className="text-text-muted text-sm font-body">Dhanush Shankar Reddy</span>
        </div>
        <p className="text-text-muted text-sm font-body text-center">
          © {year} — Designed & built with Next.js, TailwindCSS & Framer Motion
        </p>
        <div className="flex items-center gap-4">
          <a href={`mailto:${profile.email}`} className="text-text-muted hover:text-accent-blue text-sm font-body transition-colors">Email</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-blue text-sm font-body transition-colors">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent-blue text-sm font-body transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
