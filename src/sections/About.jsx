// src/sections/About.jsx
import { useRef, useState, useEffect } from "react";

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

export default function About() {
  const [ref, visible] = useInView();

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="mb-12">
          <p className="font-fira text-[11px] tracking-[3px] uppercase mb-3" style={{ color: "#22d3ee" }}>
            // who i am
          </p>
          <h2 className="font-syne font-extrabold text-white leading-[1.1]"
            style={{ fontSize: "clamp(28px,5vw,46px)" }}>
            About <span style={{ color: "#22d3ee" }}>Me</span>
          </h2>
          <div className="w-14 h-[3px] rounded-full mt-3"
            style={{ background: "linear-gradient(90deg, #22d3ee, transparent)" }} />
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start transition-all duration-700"
          style={{
            opacity:   visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
          }}
        >
          {/* Left: bio */}
          <div>
            <p className="text-slate-400 leading-relaxed mb-5" style={{ fontSize: 15 }}>
              I'm a{" "}
              <span style={{ color: "#22d3ee", fontWeight: 500 }}>
                Full Stack Developer & UI/UX Designer
              </span>{" "}
              I'm a Full Stack Developer. I build digital experiences where clean design meets powerful functionality. 
              I enjoy turning ideas into interactive, scalable, and user-focused products.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8" style={{ fontSize: 15 }}>
            I’m passionate about solving real-world problems through code, creating smooth user experiences, 
            and constantly exploring new technologies to build better, smarter solutions.
            </p>

            {/* Links */}
            <div className="flex flex-wrap gap-3">
              {/* {["GitHub", "LinkedIn", "Twitter", "Resume ↓"].map((s) => ( */}
                              {["Resume ↓"].map((s) => (

                <a
                  key={s}
                  href="#"
                  className="px-4 py-2 rounded-lg font-fira text-xs text-slate-400 transition-all duration-300"
                  style={{ border: "1px solid rgba(34,211,238,0.2)" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color       = "#22d3ee";
                    e.currentTarget.style.borderColor = "rgba(34,211,238,0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color       = "#94a3b8";
                    e.currentTarget.style.borderColor = "rgba(34,211,238,0.2)";
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right: terminal card */}
          <div
            className="rounded-xl p-5 font-fira text-[13px] leading-[2]"
            style={{
              background: "rgba(0,0,0,0.4)",
              border:     "1px solid rgba(34,211,238,0.1)",
            }}
          >
            {/* Mac dots */}
            <div className="flex gap-2 mb-4">
              {["#ec4899", "#facc15", "#22c55e"].map((c) => (
                <span key={c} className="w-3 h-3 rounded-full inline-block" style={{ background: c }} />
              ))}
            </div>
            <div style={{ color: "#475569" }} className="mb-1">$ cat profile.json</div>
            <div style={{ color: "#7c3aed" }}>{"{"}</div>
            {[
              ["name",     '"Supipi Nelumika"',    "#ffffff"],
              ["role",     '"Full Stack Dev"',     "#22d3ee"],
              ["location", '"Sri Lanka 🌍"',        "#facc15"],
              ["passion",  '"Clean Code & Design"',"#7c3aed"],
              ["coffee",   '"☕ Always"',            "#f97316"],
            ].map(([k, v, c]) => (
              <div key={k} style={{ paddingLeft: 16 }}>
                <span style={{ color: "#64748b" }}>"{k}"</span>
                <span style={{ color: "#475569" }}>: </span>
                <span style={{ color: c }}>{v}</span>
                <span style={{ color: "#475569" }}>,</span>
              </div>
            ))}
            <div style={{ color: "#7c3aed" }}>{"}"}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
