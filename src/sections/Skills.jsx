// src/sections/Skills.jsx
import { useRef, useState, useEffect } from "react";
import { frontendSkills, backendSkills, otherSkills, stats } from "../data/skills";

function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function SkillBar({ name, pct, col, animate }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between mb-1.5">
        <span className="font-fira text-[13px] text-slate-300">{name}</span>
        <span className="font-fira text-[12px]" style={{ color: col }}>{pct}%</span>
      </div>
      <div className="h-[5px] rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
        <div
          className="h-full rounded-full transition-all duration-[1300ms] ease-out"
          style={{
            width:      animate ? `${pct}%` : "0%",
            background: `linear-gradient(90deg, ${col}88, ${col})`,
            boxShadow:  `0 0 10px ${col}55`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, visible] = useInView();

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="mb-12">
          <p className="font-fira text-[11px] tracking-[3px] uppercase mb-3" style={{ color: "#7c3aed" }}>
            // what i use
          </p>
          <h2 className="font-syne font-extrabold text-white leading-[1.1]"
            style={{ fontSize: "clamp(28px,5vw,46px)" }}>
            Tech <span style={{ color: "#7c3aed" }}>Stack</span>
          </h2>
          <div className="w-14 h-[3px] rounded-full mt-3"
            style={{ background: "linear-gradient(90deg, #7c3aed, transparent)" }} />
        </div>

        {/* Skill bars */}
        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)" }}
        >
          <div>
            <p className="font-fira text-[11px] uppercase tracking-[2px] mb-5" style={{ color: "#7c3aed" }}>
              // frontend & design
            </p>
            {frontendSkills.map((s) => <SkillBar key={s.name} {...s} animate={visible} />)}
          </div>
          <div>
            <p className="font-fira text-[11px] uppercase tracking-[2px] mb-5" style={{ color: "#22d3ee" }}>
              // backend & tools
            </p>
            {backendSkills.map((s) => <SkillBar key={s.name} {...s} animate={visible} />)}
          </div>
        </div>

        {/* Other skills */}
        <div className="mb-12">
          <p className="font-fira text-[10px] text-slate-600 uppercase tracking-[2px] mb-4">
            // also familiar with
          </p>
          <div className="flex flex-wrap gap-2.5">
            {otherSkills.map((t) => (
              <span
                key={t}
                className="px-3 py-1.5 rounded font-fira text-[11px] cursor-default transition-all duration-200"
                style={{
                  background: "rgba(124,58,237,0.08)",
                  border:     "1px solid rgba(124,58,237,0.2)",
                  color:      "#a78bfa",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(124,58,237,0.2)";
                  e.currentTarget.style.boxShadow  = "0 0 12px rgba(124,58,237,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(124,58,237,0.08)";
                  e.currentTarget.style.boxShadow  = "none";
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map(({ value, label }, i) => {
            const col = i % 2 === 0 ? "#22d3ee" : "#7c3aed";
            return (
              <div
                key={label}
                className="rounded-2xl p-5 text-center cursor-default transition-all duration-300 hover:-translate-y-2"
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border:     `1px solid ${col}18`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = `${col}55`)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = `${col}18`)}
              >
                <div className="font-syne text-3xl font-extrabold leading-none mb-1" style={{ color: col }}>
                  {value}
                </div>
                <div className="font-fira text-[10px] text-slate-500 uppercase tracking-widest">
                  {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
