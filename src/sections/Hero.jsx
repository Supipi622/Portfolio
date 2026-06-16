// src/sections/Hero.jsx
import { useState, useEffect } from "react";
import profileImg from "../assets/profile2.jpeg"

const ROLES = [
  "Full Stack Developer",
  "UI/UX Designer",
  "Backend Architect",
  "Open Source Contributor",
];

function useTyping(words, speed = 110, pause = 1800) {
  const [text,     setText]     = useState("");
  const [wi,       setWi]       = useState(0);
  const [ci,       setCi]       = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wi];
    const t = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, ci + 1));
        if (ci + 1 === word.length) setTimeout(() => setDeleting(true), pause);
        else setCi((c) => c + 1);
      } else {
        setText(word.slice(0, ci - 1));
        if (ci - 1 === 0) {
          setDeleting(false);
          setWi((w) => (w + 1) % words.length);
          setCi(0);
        } else setCi((c) => c - 1);
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [ci, deleting, wi]);

  return text;
}

function Cursor() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setShow((s) => !s), 530);
    return () => clearInterval(t);
  }, []);
  return (
    <span
      style={{
        display:    "inline-block",
        width:      "2px",
        height:     "1em",
        background: "#22d3ee",
        marginLeft: "3px",
        verticalAlign: "middle",
        opacity:    show ? 1 : 0,
        transition: "opacity 0.1s",
      }}
    />
  );
}

function DiamondFrame({ size }) {
  const h = size / 2;
  return (
    <div
      style={{ position: "relative", width: size, height: size, flexShrink: 0 }}
      className="animate-float"
    >
      {/* Outer diamond — gradient border cyan→purple */}
      <div
        style={{
          position:   "absolute",
          inset:      0,
          transform:  "rotate(45deg)",
          borderRadius: 14,
          border:     "2px solid transparent",
          background:
            "linear-gradient(#080c1a, #080c1a) padding-box, " +
            "linear-gradient(135deg, #22d3ee, #7c3aed, #22d3ee) border-box",
          boxShadow:
            "0 0 40px rgba(34,211,238,0.2), 0 0 70px rgba(124,58,237,0.15)",
        }}
      />
      {/* Inner diamond */}
      <div
        style={{
          position:     "absolute",
          inset:        size * 0.09,
          transform:    "rotate(45deg)",
          borderRadius: 8,
          border:       "1px solid rgba(34,211,238,0.2)",
        }}
      />
      {/* Corner glow dots */}
      {[[h-5,-5],[size-3,h-5],[h-5,size-3],[-5,h-5]].map(([l, t], i) => (
        <div
          key={i}
          style={{
            position:   "absolute",
            left:       l,
            top:        t,
            width:      10,
            height:     10,
            borderRadius: "50%",
            background: i % 2 === 0 ? "#22d3ee" : "#7c3aed",
            boxShadow:  i % 2 === 0 ? "0 0 14px #22d3ee" : "0 0 14px #7c3aed",
          }}
        />
      ))}
      {/* Profile photo */}
      <div
        style={{
          position:   "absolute",
          inset:      size * 0.16,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #1e1b4b, #0f172a)",
          border:     "3px solid rgba(34,211,238,0.45)",
          boxShadow:  "0 0 50px rgba(124,58,237,0.4)",
          display:    "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow:   "hidden",
          fontSize:   size * 0.3,
        }}
      > 
          <img src={profileImg} alt="Supipi" style={{width:"100%",height:"100%",objectFit:"cover"}} />
      </div>
    </div>
  );
}

export default function Hero() {
  const typed  = useTyping(ROLES);
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const frameSize =
    typeof window !== "undefined"
      ? window.innerWidth < 640  ? 210
      : window.innerWidth < 1024 ? 255
      : 295
      : 295;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-20 pb-16"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-16">

          {/* ── Left: text ── */}
          <div
            className="flex-1 max-w-xl text-center lg:text-left"
            style={{ animation: "fadeUp 0.8s ease both" }}
          >
            {/* Available badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 font-fira text-[11px] tracking-widest"
              style={{
                color:      "#22d3ee",
                background: "rgba(34,211,238,0.08)",
                border:     "1px solid rgba(34,211,238,0.25)",
              }}
            >
              <span
                style={{
                  width:     7,
                  height:    7,
                  borderRadius: "50%",
                  background: "#22d3ee",
                  boxShadow: "0 0 8px #22d3ee",
                  display:   "inline-block",
                }}
              />
              Available for work
            </div>

            {/* Name — purple */}
            <h1
              className="font-syne font-extrabold leading-[1.05] mb-4"
              style={{
                fontSize:   "clamp(36px, 6vw, 64px)",
                color:      "#7c3aed",
                textShadow: "0 0 60px rgba(124,58,237,0.35)",
                animationDelay: "0.1s",
              }}
            >
              Supipi<br />Nelumika
            </h1>

            {/* Typed role */}
            <h2
              className="font-syne font-bold text-white mb-5"
              style={{ fontSize: "clamp(14px, 2.3vw, 20px)", minHeight: 30 }}
            >
              <span className="font-fira" style={{ color: "#22d3ee" }}>{typed}</span>
              <Cursor />
            </h2>

            {/* Bio */}
            <p
              className="text-slate-400 leading-relaxed mb-9 mx-auto lg:mx-0"
              style={{ fontSize: 15, maxWidth: 460 }}
            >
              I create beautiful, functional web experiences with cutting-edge
              technologies. Passionate about solving complex problems through
              clean code and innovative design.
            </p>

            {/* 3 Buttons — exact match to your design */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {/* View Projects — cyan outline */}
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-fira text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  color:   "#22d3ee",
                  border:  "1.5px solid #22d3ee",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background  = "rgba(34,211,238,0.12)";
                  e.currentTarget.style.boxShadow   = "0 8px 24px rgba(34,211,238,0.25)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background  = "transparent";
                  e.currentTarget.style.boxShadow   = "none";
                }}
              >
                &lt;/&gt; View Projects
              </button>

              {/* Contact Me — white outline */}
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-fira text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  color:      "#e2e8f0",
                  border:     "1.5px solid rgba(255,255,255,0.28)",
                  background: "transparent",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background   = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.borderColor  = "rgba(255,255,255,0.5)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background   = "transparent";
                  e.currentTarget.style.borderColor  = "rgba(255,255,255,0.28)";
                }}
              >
                ✈ Contact Me
              </button>

              {/* Certifications — purple filled */}
              <button
                onClick={() => scrollTo("skills")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-fira text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: "#7c3aed", border: "none" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background  = "#6d28d9";
                  e.currentTarget.style.boxShadow   = "0 10px 28px rgba(124,58,237,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background  = "#7c3aed";
                  e.currentTarget.style.boxShadow   = "none";
                }}
              >
                ✦ Certifications
              </button>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-3 gap-3 mt-10 max-w-xs mx-auto lg:mx-0">
              {[["3+","Years"],["10+","Projects"],["5+","Clients"]].map(([v, l]) => (
                <div
                  key={l}
                  className="rounded-xl p-4 text-center hover:-translate-y-1 transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border:     "1px solid rgba(255,255,255,0.07)",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(34,211,238,0.25)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")
                  }
                >
                  <div className="font-syne text-2xl font-extrabold leading-none" style={{ color: "#22d3ee" }}>{v}</div>
                  <div className="font-fira text-[10px] text-slate-500 uppercase tracking-widest mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: diamond ── */}
          <div className="flex-shrink-0">
            <DiamondFrame size={frameSize} />
          </div>
        </div>
      </div>

      {/* Scroll down chevron */}
      <button
        onClick={() => scrollTo("about")}
        className="absolute bottom-8 right-6 sm:right-10 w-9 h-9 rounded-full flex items-center justify-center hover:scale-110 transition-all animate-float"
        style={{
          background: "rgba(34,211,238,0.1)",
          border:     "1.5px solid rgba(34,211,238,0.35)",
          color:      "#22d3ee",
          fontSize:   14,
        }}
        aria-label="Scroll down"
      >
        ∨
      </button>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
