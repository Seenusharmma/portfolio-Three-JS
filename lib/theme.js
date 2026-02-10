export const theme = {
  colors: {
    // Base
    background: "#0B0F19",        // deep modern navy (not pure black)
    surface: "#111827",           // cards / sections
    surfaceSoft: "#0F172A",

    // Brand
    primary: "#6366F1",           // indigo (trust + tech)
    secondary: "#22D3EE",         // cyan accent
    accent: "#F97316",            // CTA highlight

    // Text
    textPrimary: "#E5E7EB",
    textSecondary: "#9CA3AF",
    textMuted: "#6B7280",

    // Borders & dividers
    border: "rgba(255,255,255,0.08)",
    divider: "rgba(255,255,255,0.06)",

    // Status
    success: "#22C55E",
    warning: "#FACC15",
    error: "#EF4444",
  },

  fonts: {
    heading: "'Inter', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
    mono: "'JetBrains Mono', monospace",
  },

  fontSizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
    "6xl": "3.75rem",
  },

  spacing: {
    xs: "0.5rem",
    sm: "0.75rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    "2xl": "3rem",
    "3xl": "4rem",
    "4xl": "6rem",
  },

  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    full: "9999px",
  },

  shadows: {
    soft: "0 10px 30px rgba(0,0,0,0.25)",
    medium: "0 20px 40px rgba(0,0,0,0.35)",
    luxury: "0 30px 80px rgba(0,0,0,0.45)",
    glowPrimary: "0 0 40px rgba(99,102,241,0.35)",
  },

  gradients: {
    primary:
      "linear-gradient(135deg, #6366F1 0%, #22D3EE 100%)",
    accent:
      "linear-gradient(135deg, #F97316 0%, #FACC15 100%)",
    glass:
      "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
  },

  animation: {
    duration: {
      fast: 0.3,
      normal: 0.6,
      slow: 1.0,
    },
    easing: {
      smooth: [0.16, 1, 0.3, 1], // premium feel
      easeOut: [0.25, 1, 0.5, 1],
    },
  },

  layout: {
    maxWidth: "1280px",
    navHeight: "80px",
  },
}