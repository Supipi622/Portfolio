// src/components/Navbar.jsx
import { useState, useEffect } from "react";

const LINKS = ["Home", "About", "Skills", "Projects", "Certifications", "Contact"];

export default function Navbar({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background:     scrolled ? "rgba(8,12,26,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)"          : "none",
        borderBottom:   scrolled ? "1px solid rgba(34,211,238,0.08)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          className="font-fira font-semibold hover:opacity-80 transition-opacity"
          style={{
            fontSize:   "clamp(12px,2vw,15px)",
            color:      "#7c3aed",
            textShadow: "0 0 20px rgba(124,58,237,0.5)",
          }}
        >
          &lt;Supipi.dev /&gt;
        </button>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-fira text-[11.5px] tracking-wider px-3 py-2 rounded-md transition-all duration-200"
              style={{
                color:      active === link.toLowerCase() ? "#22d3ee" : "#94a3b8",
                background: active === link.toLowerCase() ? "rgba(34,211,238,0.08)" : "transparent",
              }}
              onMouseEnter={(e) => {
                if (active !== link.toLowerCase()) e.currentTarget.style.color = "#22d3ee";
              }}
              onMouseLeave={(e) => {
                if (active !== link.toLowerCase()) e.currentTarget.style.color = "#94a3b8";
              }}
            >
              {link}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="text-white font-fira text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: "#7c3aed", boxShadow: "0 4px 15px rgba(124,58,237,0.3)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#6d28d9")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#7c3aed")}
          >
            Hire Me
          </button>

          <button
            className="lg:hidden text-lg px-2.5 py-1.5 rounded-lg transition-colors"
            style={{ color: "#22d3ee", border: "1px solid rgba(34,211,238,0.3)" }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="lg:hidden px-5 pb-4 flex flex-col gap-1"
          style={{
            background:     "rgba(8,12,26,0.97)",
            backdropFilter: "blur(20px)",
            borderBottom:   "1px solid rgba(34,211,238,0.1)",
          }}
        >
          {LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-fira text-sm py-3 px-4 rounded-lg text-left transition-all"
              style={{
                color:      active === link.toLowerCase() ? "#22d3ee" : "#94a3b8",
                background: active === link.toLowerCase() ? "rgba(34,211,238,0.08)" : "transparent",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
