/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)"],
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        background: "rgb(var(--background))",
        foreground: "rgb(var(--foreground))",
        muted: "rgb(var(--muted))",
        accent: "rgb(var(--accent))",
        /* MHP DOOMSDAY — Protocol palette (additive) */
        protocol: {
          obsidian: "rgb(var(--protocol-obsidian) / <alpha-value>)",
          "deep-emerald": "rgb(var(--protocol-deep-emerald) / <alpha-value>)",
          emerald: "rgb(var(--protocol-emerald) / <alpha-value>)",
          "muted-green": "rgb(var(--protocol-muted-green) / <alpha-value>)",
          silver: "rgb(var(--protocol-silver) / <alpha-value>)",
          "dark-red": "rgb(var(--protocol-dark-red) / <alpha-value>)",
          "antique-gold": "rgb(var(--protocol-antique-gold) / <alpha-value>)",
        },
      },
      backgroundImage: {
        "firefly-radial":
          "radial-gradient(50% 50% at 50% 50%, rgba(253, 255, 80, 0.5) 0%, rgba(217,217,217, 0) 100%)",
        "protocol-haze":
          "radial-gradient(80% 60% at 50% 0%, rgb(var(--protocol-deep-emerald) / 0.45) 0%, transparent 70%)",
      },
      boxShadow: {
        "glass-inset": "inset 0 17px 5px -9px rgba(254,254,91, 0.05)",
        "glass-sm": "5px 5px 20px 0px rgba(254,254,91, 0.3)",
        "protocol-inset":
          "inset 0 1px 0 0 rgb(var(--protocol-emerald) / 0.12)",
        "protocol-glow":
          "0 0 24px 0 rgb(var(--protocol-emerald) / 0.18)",
      },
      keyframes: {
        "spin-reverse": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
      },
      animation: {
        "spin-slow": "spin 40s linear infinite",
        "spin-slow-reverse": "spin-reverse 40s linear infinite",
      },
      screens: {
        xs: "480px",
      },
    },
  },
  plugins: [],
};
