/**
 * Theme constants for Portfolio Lê Huyền
 * Dark theme with developer-focused color palette
 */

export const colors = {
  // Background colors
  background: {
    DEFAULT: "#0f172a", // slate-900
    surface: "#1e293b", // slate-800
  },

  // Brand colors
  primary: "#06b6d4",   // cyan-500
  accent: "#10b981",    // emerald-500

  // Text colors
  text: {
    primary: "#e2e8f0", // slate-200
    muted: "#64748b",   // slate-500
  },

  // UI colors
  border: "#334155",    // slate-700

  // Semantic colors
  success: "#10b981",   // emerald-500
  warning: "#f59e0b",   // amber-500
  error: "#ef4444",     // red-500
} as const

export const fonts = {
  sans: "var(--font-inter)",
  mono: "var(--font-jetbrains-mono)",
} as const

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  "2xl": "48px",
  "3xl": "64px",
} as const

export const radius = {
  sm: "4px",
  md: "8px",
  lg: "12px",
} as const

/**
 * Color usage guidelines:
 *
 * Background: Use for page backgrounds
 * Surface: Use for cards, modals, elevated surfaces
 * Primary (cyan): Use for links, buttons, interactive elements
 * Accent (emerald): Use for success states, "tests passing" signals
 * Text Primary: Main text color
 * Text Muted: Secondary text, labels, captions
 * Border: Dividers, card borders
 * Success: Positive feedback
 * Warning: Caution states
 * Error: Errors, destructive actions
 */
