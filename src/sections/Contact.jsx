// src/sections/Contact.jsx
import { useState, useRef, useEffect } from "react";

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

const INIT = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [ref, visible] = useInView();
  const [form,    setForm]    = useState(INIT);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error,   setError]   = useState("");

  const handle = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/contact`,
        {
          method:  "POST",
          headers: { "Content-Type": "application/json" },
          body:    JSON.stringify(form),
        }
      );
      if (!res.ok) throw new Error("Failed");
      setSuccess(true);
      setForm(INIT);
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      setError("Failed to send. Please email me directly at supipi@nelumika.dev");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width:      "100%",
    padding:    "13px 17px",
    background: "rgba(255,255,255,0.04)",
    border:     "1px solid rgba(255,255,255,0.1)",
    borderRadius: 9,
    color:      "#e2e8f0",
    fontFamily: "'Fira Code', monospace",
    fontSize:   13.5,
    outline:    "none",
    transition: "all 0.3s",
  };

  const focusStyle = (e) => {
    e.currentTarget.style.borderColor = "rgba(34,211,238,0.45)";
    e.currentTarget.style.background  = "rgba(34,211,238,0.03)";
    e.currentTarget.style.boxShadow   = "0 0 0 3px rgba(34,211,238,0.08)";
  };
  const blurStyle = (e) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
    e.currentTarget.style.background  = "rgba(255,255,255,0.04)";
    e.currentTarget.style.boxShadow   = "none";
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div className="mb-12">
          <p className="font-fira text-[11px] tracking-[3px] uppercase mb-3" style={{ color: "#22d3ee" }}>
            // let's work together
          </p>
          <h2 className="font-syne font-extrabold text-white leading-[1.1]"
            style={{ fontSize: "clamp(28px,5vw,46px)" }}>
            Get In <span style={{ color: "#22d3ee" }}>Touch</span>
          </h2>
          <div className="w-14 h-[3px] rounded-full mt-3"
            style={{ background: "linear-gradient(90deg, #22d3ee, transparent)" }} />
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 transition-all duration-700"
          style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)" }}
        >
          {/* Left: info */}
          <div>
            <p className="text-slate-400 leading-relaxed mb-8" style={{ fontSize: 15 }}>
              Have a project in mind or want to collaborate? I'm always open
              to discussing new opportunities and exciting ideas.
            </p>
            <div className="flex flex-col gap-5">
              {[
                ["📧", "Email",    "supipi@nelumika.dev"],
                ["📍", "Location", "Sri Lanka 🌍"],
                ["💼", "LinkedIn", "https://www.linkedin.com/in/your-linkedin"],
                ["💻", "GitHub", "https://github.com/your-github"],
                ["💼", "Status",   "Open to opportunities"],
              ].map(([icon, label, value]) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border:     "1px solid rgba(124,58,237,0.2)",
                    }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="font-fira text-[10px] text-slate-500 uppercase tracking-widest mb-0.5">{label}</p>
                    <p className="text-[13.5px] text-slate-400">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={submit} className="flex flex-col gap-4">
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[["name","Name","Your Name","text"],["email","Email","you@example.com","email"]].map(([name,label,ph,type]) => (
                <div key={name}>
                  <label className="block font-fira text-[10px] text-slate-500 uppercase tracking-widest mb-2">{label}</label>
                  <input
                    name={name} type={type} value={form[name]}
                    onChange={handle} placeholder={ph} required
                    style={inputStyle}
                    onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>
              ))}
            </div>

            {/* Subject */}
            <div>
              <label className="block font-fira text-[10px] text-slate-500 uppercase tracking-widest mb-2">Subject</label>
              <input
                name="subject" value={form.subject}
                onChange={handle} placeholder="Project inquiry" required
                style={inputStyle}
                onFocus={focusStyle} onBlur={blurStyle}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block font-fira text-[10px] text-slate-500 uppercase tracking-widest mb-2">Message</label>
              <textarea
                name="message" value={form.message}
                onChange={handle} placeholder="Tell me about your project..." required rows={5}
                style={{ ...inputStyle, resize: "vertical", minHeight: 130 }}
                onFocus={focusStyle} onBlur={blurStyle}
              />
            </div>

            {/* Status */}
            {success && (
              <p className="font-fira text-sm text-green-400 rounded-lg px-4 py-3"
                style={{ background: "rgba(74,222,128,0.08)", border: "1px solid rgba(74,222,128,0.2)" }}>
                ✓ Message sent! I'll get back to you soon.
              </p>
            )}
            {error && (
              <p className="font-fira text-sm text-red-400 rounded-lg px-4 py-3"
                style={{ background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.2)" }}>
                ✗ {error}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-fira text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "#7c3aed" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#6d28d9";
                e.currentTarget.style.boxShadow  = "0 10px 28px rgba(124,58,237,0.45)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#7c3aed";
                e.currentTarget.style.boxShadow  = "none";
              }}
            >
              {loading ? "Sending..." : "✈ Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
