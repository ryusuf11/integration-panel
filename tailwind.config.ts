import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "-apple-system", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        background:  "rgb(var(--ds2-bg) / <alpha-value>)",
        foreground:  "rgb(var(--ds2-navy) / <alpha-value>)",
        primary: {
          DEFAULT:     "rgb(var(--ds2-purple) / <alpha-value>)",
          foreground:  "rgb(var(--ds2-white) / <alpha-value>)",
          hover:       "rgb(var(--ds2-purple-hover) / <alpha-value>)",
          light:       "rgb(var(--ds2-purple-light) / 0.06)",
          border:      "rgb(var(--ds2-purple-border) / <alpha-value>)",
        },
        navy:    "rgb(var(--ds2-navy) / <alpha-value>)",
        label:   "rgb(var(--ds2-label) / <alpha-value>)",
        body:    "rgb(var(--ds2-body) / <alpha-value>)",
        muted: {
          DEFAULT:     "rgb(var(--ds2-muted) / <alpha-value>)",
          foreground:  "rgb(var(--ds2-body) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--ds2-border) / <alpha-value>)",
          hover:   "rgb(var(--ds2-border-hover) / <alpha-value>)",
        },
        success: {
          DEFAULT: "rgb(var(--ds2-success) / <alpha-value>)",
          bg:      "rgb(var(--ds2-success) / 0.08)",
          border:  "rgb(var(--ds2-success) / 0.2)",
        },
        error: {
          DEFAULT: "rgb(var(--ds2-error) / <alpha-value>)",
          bg:      "rgb(var(--ds2-error) / 0.06)",
          border:  "rgb(var(--ds2-error) / 0.18)",
        },
        warning: {
          DEFAULT: "rgb(var(--ds2-warning) / <alpha-value>)",
          bg:      "rgb(var(--ds2-warning) / 0.07)",
          border:  "rgb(var(--ds2-warning) / 0.2)",
        },
        syncing: {
          DEFAULT: "rgb(var(--ds2-syncing) / <alpha-value>)",
          bg:      "rgb(var(--ds2-syncing) / 0.07)",
          border:  "rgb(var(--ds2-syncing) / 0.2)",
        },
        // Keep shadcn-compatible aliases
        card: {
          DEFAULT: "rgb(var(--card) / <alpha-value>)",
          foreground: "rgb(var(--card-foreground) / <alpha-value>)",
        },
        popover: {
          DEFAULT: "rgb(var(--popover) / <alpha-value>)",
          foreground: "rgb(var(--popover-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "rgb(var(--secondary) / <alpha-value>)",
          foreground: "rgb(var(--secondary-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          foreground: "rgb(var(--accent-foreground) / <alpha-value>)",
        },
        destructive: "rgb(var(--destructive) / <alpha-value>)",
        input: "rgb(var(--input) / <alpha-value>)",
        ring: "rgb(var(--ring) / <alpha-value>)",
      },
      boxShadow: {
        xs: "var(--ds2-shadow-xs)",
        sm: "var(--ds2-shadow-sm)",
        md: "var(--ds2-shadow-md)",
        lg: "var(--ds2-shadow-lg)",
      },
      borderRadius: {
        sm: "var(--ds2-r-sm)",
        md: "var(--ds2-r-md)",
        lg: "var(--ds2-r-lg)",
        xl: "var(--ds2-r-xl)",
      },
      spacing: {
        "13": "52px",  // nav height
        "22": "88px",  // drawer padding-top
        "26": "104px", // logo width/height
      },
      width: {
        "drawer": "480px",
      },
      height: {
        "nav": "52px",
        "topbar": "56px",
      },
      gridTemplateColumns: {
        'integration-grid': 'repeat(auto-fill, minmax(260px, 1fr))',
      },
      animation: {
        "v2-pulse":   "v2-pulse 1.4s ease-in-out infinite",
        "v2-slideup": "v2-slideup 0.2s ease forwards",
        "v2-fadein":  "v2-fadein 0.18s ease forwards",
        "v2-slidein": "v2-slidein 0.22s ease forwards",
      },
      keyframes: {
        "v2-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%":       { opacity: "0.4" },
        },
        "v2-slideup": {
          from: { opacity: "0", transform: "translateX(-50%) translateY(10px)" },
          to:   { opacity: "1", transform: "translateX(-50%) translateY(0)" },
        },
        "v2-fadein": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
        "v2-slidein": {
          from: { transform: "translateX(40px)", opacity: "0" },
          to:   { transform: "translateX(0)", opacity: "1" },
        },
      },
    }
  },
  plugins: [],
} satisfies Config;
