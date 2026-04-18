import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--purple-hover)",
          deep: "var(--purple-deep)",
          light: "var(--purple-light)",
          mid: "var(--purple-mid)",
        },
        navy: "var(--navy)",
        "dark-navy": "var(--dark-navy)",
        "brand-dark": "var(--brand-dark)",
        label: "var(--label)",
        body: "var(--body)",
        border: {
          DEFAULT: "var(--border)",
          purple: "var(--border-purple)",
          "soft-purple": "var(--border-soft-purple)",
          magenta: "var(--border-magenta)",
          dashed: "var(--border-dashed)",
        },
        ruby: "var(--ruby)",
        magenta: {
          DEFAULT: "var(--magenta)",
          light: "var(--magenta-light)",
        },
        success: {
          DEFAULT: "var(--success)",
          text: "var(--success-text)",
        },
        lemon: "var(--lemon)",
      },
      boxShadow: {
        'stripe-standard': 'rgba(50,50,93,0.25) 0px 30px 45px -30px, rgba(0,0,0,0.1) 0px 18px 36px -18px',
        'stripe-ambient': 'rgba(23,23,23,0.08) 0px 15px 35px 0px',
      },
      borderRadius: {
        'stripe': '4px',
      }
    }
  },
  plugins: [],
} satisfies Config;
