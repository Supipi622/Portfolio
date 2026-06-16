/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:   "#080c1a",
        purple: "#7c3aed",
        cyan:   "#22d3ee",
      },
      fontFamily: {
        syne: ["Syne",       "sans-serif"],
        fira: ["Fira Code",  "monospace"],
        dm:   ["DM Sans",    "sans-serif"],
      },
      animation: {
        float:     "float 4s ease-in-out infinite",
        "float-slow": "float 6s ease-in-out infinite",
        glow:      "glow 2s ease-in-out infinite",
        fadeUp:    "fadeUp 0.7s ease both",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)"   },
          "50%":      { transform: "translateY(-14px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 6px #22d3ee"  },
          "50%":      { boxShadow: "0 0 18px #22d3ee" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to:   { opacity: "1", transform: "translateY(0)"    },
        },
      },
      backgroundImage: {
        "grid-navy":
          "linear-gradient(rgba(34,211,238,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.025) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-55": "55px 55px",
      },
    },
  },
  plugins: [],
};