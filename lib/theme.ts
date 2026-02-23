export const theme = {
  colors: {
    /* ========== BRAND ========== */
    primary: {
      50: "#eef2ff",
      100: "#e0e7ff",
      200: "#c7d2fe",
      300: "#a5b4fc",
      400: "#818cf8",
      500: "#6366f1", // main brand
      600: "#4f46e5",
      700: "#4338ca",
      800: "#3730a3",
      900: "#312e81",
    },

    accent: {
      blue: "#3b82f6",
      green: "#22c55e",
      yellow: "#facc15",
      pink: "#ec4899",
      purple: "#a855f7",
    },

    /* ========== BACKGROUNDS ========== */
    background: {
      light: "#f8fafc",
      dark: "#0f172a",
      glass: "rgba(255,255,255,0.05)",
      readerLight: "#fdfcf7",
      readerDark: "#1e293b",
    },

    /* ========== TEXT ========== */
    text: {
      lightPrimary: "#0f172a",
      lightSecondary: "#475569",
      darkPrimary: "#f1f5f9",
      darkSecondary: "#94a3b8",
    },

    /* ========== BORDERS ========== */
    border: {
      light: "#e2e8f0",
      dark: "#1e293b",
      glass: "rgba(255,255,255,0.1)",
    },
  },

  /* ========== TYPOGRAPHY ========== */
  typography: {
    fontSans: "'Inter', sans-serif",
    fontSerif: "'Merriweather', serif",

    sizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
    },

    weights: {
      light: 300,
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },

  /* ========== SHADOWS ========== */
  shadows: {
    soft: "0 4px 20px rgba(0, 0, 0, 0.05)",
    medium: "0 8px 30px rgba(0, 0, 0, 0.1)",
    strong: "0 15px 40px rgba(0, 0, 0, 0.2)",
    glow: "0 0 20px rgba(99,102,241,0.6)",
  },

  /* ========== RADIUS ========== */
  radius: {
    sm: "8px",
    md: "12px",
    lg: "18px",
    xl: "24px",
    full: "9999px",
  },

  /* ========== TRANSITIONS ========== */
  transitions: {
    fast: "all 0.2s ease-in-out",
    normal: "all 0.3s ease-in-out",
    slow: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
  },

  /* ========== HIGHLIGHT COLORS ========== */
  highlightColors: [
    { name: "yellow", value: "#facc15" },
    { name: "blue", value: "#60a5fa" },
    { name: "green", value: "#4ade80" },
    { name: "pink", value: "#f472b6" },
    { name: "purple", value: "#c084fc" },
  ],
};
