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
        background:  "var(--ds2-bg)",
        foreground:  "var(--ds2-navy)",
        primary: {
          DEFAULT:     "var(--ds2-purple)",
          foreground:  "var(--ds2-white)",
          hover:       "var(--ds2-purple-hover)",
          light:       "var(--ds2-purple-light)",
          border:      "var(--ds2-purple-border)",
        },
        navy:    "var(--ds2-navy)",
        label:   "var(--ds2-label)",
        body:    "var(--ds2-body)",
        muted: {
          DEFAULT:     "var(--ds2-muted)",
          foreground:  "var(--ds2-body)",
        },
        border: {
          DEFAULT: "var(--ds2-border)",
          hover:   "var(--ds2-border-hover)",
        },
        success: {
          DEFAULT: "var(--ds2-success)",
          bg:      "var(--ds2-success-bg)",
          border:  "var(--ds2-success-border)",
        },
        error: {
          DEFAULT: "var(--ds2-error)",
          bg:      "var(--ds2-error-bg)",
          border:  "var(--ds2-error-border)",
        },
        warning: {
          DEFAULT: "var(--ds2-warning)",
          bg:      "var(--ds2-warning-bg)",
          border:  "var(--ds2-warning-border)",
        },
        syncing: {
          DEFAULT: "var(--ds2-syncing)",
          bg:      "var(--ds2-syncing-bg)",
          border:  "var(--ds2-syncing-border)",
        },
        // Keep shadcn-compatible aliases
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: "var(--destructive)",
        input: "var(--input)",
        ring: "var(--ring)",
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
