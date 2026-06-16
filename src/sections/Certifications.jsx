// src/sections/Certifications.jsx
import { useRef, useState, useEffect } from "react";
import CERTIFICATIONS from "../data/certifications";

/* ── Intersection observer hook ── */
function useInView(thresh = 0.1) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: thresh }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Single certification card ── */
function CertCard({ title, issuer, issuerLogo, date, credentialId, color, icon, link, skills, index, visible }) {
  const [copied, setCopied] = useState(false);

  const copyId = () => {
    navigator.clipboard.writeText(credentialId).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="relative rounded-2xl p-6 flex flex-col gap-4 transition-all duration-500 group"
      style={{
        background:      "rgba(255,255,255,0.025)",
        border:          "1px solid rgba(255,255,255,0.07)",
        transitionDelay: `${index * 100}ms`,
        opacity:         visible ? 1 : 0,
        transform:       visible ? "translateY(0)" : "translateY(36px)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background  = "rgba(255,255,255,0.045)";
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.transform   = "translateY(-6px)";
        e.currentTarget.style.boxShadow   = `0 20px 50px ${color}20`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background  = "rgba(255,255,255,0.025)";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
        e.currentTarget.style.transform   = "translateY(0)";
        e.currentTarget.style.boxShadow   = "none";
      }}
    >
      {/* Top color bar */}
      <div
        className="absolute top-0 left-6 right-6 h-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />

      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        {/* Icon badge */}
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{
            background: `${color}15`,
            border:     `1.5px solid ${color}40`,
            boxShadow:  `0 0 20px ${color}20`,
          }}
        >
          {icon}
        </div>

        {/* Date badge */}
        <span
          className="font-fira text-[11px] px-3 py-1 rounded-full flex-shrink-0"
          style={{
            background: `${color}12`,
            border:     `1px solid ${color}35`,
            color,
          }}
        >
          {date}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 className="font-syne font-bold text-white text-[16px] leading-tight mb-1">
          {title}
        </h3>

        {/* Issuer */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm">{issuerLogo}</span>
          <span className="font-fira text-[12px] text-slate-400">{issuer}</span>
        </div>
      </div>

      {/* Skills tags */}
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <span
            key={s}
            className="font-fira text-[11px] px-2.5 py-1 rounded-md"
            style={{
              background: `${color}10`,
              border:     `1px solid ${color}25`,
              color:      color,
            }}
          >
            {s}
          </span>
        ))}
      </div>

      {/* Credential ID row */}
      <div
        className="flex items-center justify-between pt-3 mt-auto"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-fira text-[10px] text-slate-600 uppercase tracking-wider flex-shrink-0">
            ID:
          </span>
          <span className="font-fira text-[11px] text-slate-500 truncate">
            {credentialId}
          </span>
          <button
            onClick={copyId}
            className="flex-shrink-0 text-[11px] transition-colors duration-200"
            style={{ color: copied ? "#22c55e" : "#475569" }}
            title="Copy credential ID"
          >
            {copied ? "✓" : "⎘"}
          </button>
        </div>

        {/* Verify link */}
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="font-fira text-[11px] font-medium flex items-center gap-1 flex-shrink-0 ml-3 transition-all duration-200 hover:opacity-70"
          style={{ color }}
        >
          Verify ↗
        </a>
      </div>
    </div>
  );
}

/* ── Featured / hero cert (first one shown large) ── */
function FeaturedCert({ cert }) {
  return (
    <div
      className="relative rounded-2xl p-7 mb-10 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${cert.color}10, rgba(255,255,255,0.02))`,
        border:     `1px solid ${cert.color}35`,
        boxShadow:  `0 0 60px ${cert.color}12`,
      }}
    >
      {/* BG glow orb */}
      <div
        className="absolute -top-10 -right-10 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${cert.color}20, transparent 70%)` }}
      />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
        {/* Big icon */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0"
          style={{
            background: `${cert.color}18`,
            border:     `2px solid ${cert.color}50`,
            boxShadow:  `0 0 30px ${cert.color}30`,
          }}
        >
          {cert.icon}
        </div>

        <div className="flex-1">
          {/* Label */}
          <div className="flex items-center gap-2 mb-2">
            <span
              className="font-fira text-[10px] uppercase tracking-[2px] px-2.5 py-1 rounded-full"
              style={{ background: `${cert.color}18`, color: cert.color, border: `1px solid ${cert.color}35` }}
            >
              ✦ Featured Certification
            </span>
          </div>

          <h3 className="font-syne font-extrabold text-white text-[22px] leading-tight mb-1">
            {cert.title}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">{cert.issuerLogo}</span>
            <span className="font-fira text-[13px] text-slate-400">{cert.issuer}</span>
            <span className="text-slate-600">·</span>
            <span className="font-fira text-[12px]" style={{ color: cert.color }}>{cert.date}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {cert.skills.map((s) => (
              <span
                key={s}
                className="font-fira text-[11px] px-2.5 py-1 rounded-md"
                style={{ background: `${cert.color}12`, border: `1px solid ${cert.color}28`, color: cert.color }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Verify button */}
        <a
          href={cert.link}
          target="_blank"
          rel="noreferrer"
          className="flex-shrink-0 px-5 py-2.5 rounded-xl font-fira text-[12px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
          style={{ background: cert.color, boxShadow: `0 6px 20px ${cert.color}40` }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
        >
          View Certificate ↗
        </a>
      </div>
    </div>
  );
}

/* ── Main section ── */
export default function Certifications() {
  const [ref, visible] = useInView();
  const [filter, setFilter] = useState("All");

  const issuers = ["All", ...Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer)))];
  const filtered =
    filter === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.issuer === filter);

  const featured  = CERTIFICATIONS[0];
  const rest      = filtered.filter((c) => c.id !== featured.id);
  const showRest  = filter === "All" ? rest : filtered;

  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section title ── */}
        <div className="mb-12">
          <p
            className="font-fira text-[11px] tracking-[3px] uppercase mb-3"
            style={{ color: "#7c3aed" }}
          >
            // achievements & learning
          </p>
          <h2
            className="font-syne font-extrabold text-white leading-[1.1]"
            style={{ fontSize: "clamp(28px, 5vw, 46px)" }}
          >
            My <span style={{ color: "#7c3aed" }}>Certifications</span>
          </h2>
          <div
            className="w-14 h-[3px] rounded-full mt-3"
            style={{ background: "linear-gradient(90deg, #7c3aed, transparent)" }}
          />

          {/* Count badge */}
          <div className="flex items-center gap-3 mt-5">
            <span
              className="font-fira text-[12px] px-4 py-1.5 rounded-full"
              style={{
                background: "rgba(124,58,237,0.1)",
                border:     "1px solid rgba(124,58,237,0.25)",
                color:      "#7c3aed",
              }}
            >
              ✦ {CERTIFICATIONS.length} Certifications Earned
            </span>
          </div>
        </div>

        {/* ── Featured cert ── */}
        {filter === "All" && <FeaturedCert cert={featured} />}

        {/* ── Filter tabs ── */}
        <div className="flex flex-wrap gap-2 mb-8">
          {issuers.map((iss) => (
            <button
              key={iss}
              onClick={() => setFilter(iss)}
              className="font-fira text-[12px] px-4 py-2 rounded-lg transition-all duration-200"
              style={{
                background: filter === iss ? "#7c3aed"                    : "rgba(255,255,255,0.04)",
                border:     filter === iss ? "1px solid #7c3aed"          : "1px solid rgba(255,255,255,0.1)",
                color:      filter === iss ? "#ffffff"                    : "#94a3b8",
                boxShadow:  filter === iss ? "0 4px 15px rgba(124,58,237,0.3)" : "none",
              }}
              onMouseEnter={(e) => {
                if (filter !== iss) e.currentTarget.style.borderColor = "rgba(124,58,237,0.4)";
              }}
              onMouseLeave={(e) => {
                if (filter !== iss) e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
              }}
            >
              {iss}
            </button>
          ))}
        </div>

        {/* ── Cert grid ── */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {showRest.map((cert, i) => (
            <CertCard
              key={cert.id}
              {...cert}
              index={i}
              visible={visible}
            />
          ))}
        </div>

        {/* ── Bottom CTA ── */}
        <div
          className="mt-14 rounded-2xl p-7 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.08), rgba(34,211,238,0.05))",
            border:     "1px solid rgba(124,58,237,0.2)",
          }}
        >
          <div>
            <h4 className="font-syne font-bold text-white text-[18px] mb-1">
              Always Learning 📚
            </h4>
            <p className="font-fira text-[13px] text-slate-400">
              Currently studying for{" "}
              <span style={{ color: "#22d3ee" }}>Google Cloud Professional</span>
            </p>
          </div>
          <a
            href="https://linkedin.com/in/supipi"
            target="_blank"
            rel="noreferrer"
            className="flex-shrink-0 font-fira text-[13px] font-semibold px-5 py-2.5 rounded-xl text-white transition-all duration-300 hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #22d3ee)",
              boxShadow:  "0 6px 20px rgba(124,58,237,0.3)",
            }}
          >
            View LinkedIn Profile ↗
          </a>
        </div>
      </div>
    </section>
  );
}
