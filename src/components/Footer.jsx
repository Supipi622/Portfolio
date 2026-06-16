// src/components/Footer.jsx
export default function Footer() {
    return (
      <footer
        className="py-8 text-center"
        style={{ borderTop: "1px solid rgba(124,58,237,0.1)" }}
      >
        <p className="font-fira text-xs text-slate-600">
          <span style={{ color: "#7c3aed" }}>&lt;</span>
          {" "}Built with React + Tailwind by{" "}
          <span style={{ color: "#22d3ee" }}>Supipi Nelumika</span>
          {" "}
          <span style={{ color: "#7c3aed" }}>/&gt;</span>
          {" · "}
          {new Date().getFullYear()}
        </p>
      </footer>
    );
  }
  