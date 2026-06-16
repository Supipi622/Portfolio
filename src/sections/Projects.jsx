// src/sections/Projects.jsx
import { useRef, useState, useEffect } from "react";
import PROJECTS from "../data/projects";

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function ProjectCard({ title, desc, tags, color, icon, github, live, index, visible }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2"
      style={{
        background:      "rgba(255,255,255,0.025)",
        border:          "1px solid rgba(255,255,255,0.07)",
        transitionDelay: `${index * 120}ms`,
        opacity:         visible ? 1 : 0,
        transform:       visible ? "translateY(0)" : "translateY(36px)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.boxShadow   = `0 16px 40px ${color}20`;
        e.currentTarget.style.background  = "rgba(255,255,255,0.04)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.boxShadow   = "none";
        e.currentTarget.style.background  = "rgba(255,255,255,0.025)";
      }}
    >
      {/* Top color accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-0 transition-opacity duration-300"
        style={{ background: color }}
        ref={(el) => {
          if (el) {
            el.closest(".group-hover\\:opacity-100") && (el.style.opacity = "1");
          }
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl">{icon}</span>
        <div className="flex gap-4">
          <a href={github} target="_blank" rel="noreferrer"
            className="font-fira text-[12px] text-slate-500 hover:text-slate-300 transition-colors">
            GitHub
          </a>
          <a href={live} target="_blank" rel="noreferrer"
            className="font-fira text-[12px] transition-colors hover:opacity-80"
            style={{ color }}>
            Live →
          </a>
        </div>
      </div>

      {/* Title */}
      <h3 className="font-syne text-[18px] font-bold text-white mb-2">{title}</h3>

      {/* Description */}
      <p className="text-slate-500 text-[13.5px] leading-relaxed mb-5">{desc}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="px-2.5 py-1 rounded font-fira text-[11px]"
            style={{
              background: `${color}14`,
              border:     `1px solid ${color}33`,
              color,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [ref, visible] = useInView();

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="mb-12">
          <p className="font-fira text-[11px] tracking-[3px] uppercase mb-3" style={{ color: "#22d3ee" }}>
            // what i've built
          </p>
          <h2 className="font-syne font-extrabold text-white leading-[1.1]"
            style={{ fontSize: "clamp(28px,5vw,46px)" }}>
            Featured <span style={{ color: "#22d3ee" }}>Projects</span>
          </h2>
          <div className="w-14 h-[3px] rounded-full mt-3"
            style={{ background: "linear-gradient(90deg, #22d3ee, transparent)" }} />
        </div>

        {/* Project cards grid */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} {...p} index={i} visible={visible} />
          ))}
        </div>

        {/* GitHub link */}
        <div className="text-center mt-10">
          <a
            href="https://github.com/Supipi622"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-fira text-[13px] font-medium text-slate-300 transition-all duration-300 hover:-translate-y-0.5"
            style={{ border: "1.5px solid rgba(255,255,255,0.2)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor  = "rgba(255,255,255,0.5)";
              e.currentTarget.style.background   = "rgba(255,255,255,0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor  = "rgba(255,255,255,0.2)";
              e.currentTarget.style.background   = "transparent";
            }}
          >
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
