// src/App.jsx
import { useState, useEffect } from "react";

// ── Layout
import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";

// ── Sections
import Hero             from "./sections/Hero";
import About            from "./sections/About";
import Skills           from "./sections/Skills";
import Projects         from "./sections/Projects";
import Certifications   from "./sections/Certifications";
import Contact          from "./sections/Contact";

export default function App() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = ["home","about","skills","projects","certifications","contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { threshold: 0.3 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-navy overflow-x-hidden">

      {/* BG grid */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.025) 1px, transparent 1px)," +
            "linear-gradient(90deg,rgba(34,211,238,0.025) 1px, transparent 1px)",
          backgroundSize: "55px 55px",
        }}
      />

      {/* Glow orbs */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(124,58,237,0.13) 0%, transparent 60%)," +
            "radial-gradient(ellipse 60% 50% at 20% 80%, rgba(34,211,238,0.09) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10">
        <Navbar active={active} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* WhatsApp FAB */}
      <a
        href="https://wa.me/94XXXXXXXXX"
        target="_blank"
        rel="noreferrer"
        title="WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center text-xl hover:scale-110 transition-transform duration-300"
        style={{ background: "#25d366", boxShadow: "0 6px 24px rgba(37,211,102,0.45)" }}
      >
        💬
      </a>
    </div>
  );
}
