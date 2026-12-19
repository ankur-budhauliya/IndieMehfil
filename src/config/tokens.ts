/**
 * IndieMehfil Design System Tokens
 * Single source of truth for brand palette, typography scale, spacing,
 * border radii, shadows, transitions, and responsive breakpoints.
 */

export const brandColors = {
  primary: {
    midnightBlack: "#080808",
    pureWhite: "#FFFFFF",
    indieRed: "#ED1C24",
  },
  secondary: {
    charcoal: "#242424",
    offWhite: "#F5F3F0",
    mutedGrey: "#888888",
    lightRed: "#FF454B",
  },
  semantic: {
    bgPrimary: "#080808",
    bgSecondary: "#242424",
    bgContrast: "#F5F3F0",
    textPrimary: "#FFFFFF",
    textMuted: "#888888",
    textOnLight: "#080808",
    textMutedOnLight: "#525252",
    accent: "#ED1C24",
    accentHover: "#FF454B",
    borderSubtleDark: "rgba(255, 255, 255, 0.12)",
    borderStrongDark: "rgba(255, 255, 255, 0.24)",
    borderSubtleLight: "rgba(8, 8, 8, 0.14)",
    borderStrongLight: "rgba(8, 8, 8, 0.30)",
  },
} as const;

export const typographyTokens = {
  fonts: {
    display: "var(--font-bebas-neue), Impact, sans-serif",
    sans: "var(--font-manrope), ui-sans-serif, system-ui, sans-serif",
    editorial: "var(--font-playfair), Georgia, serif",
    mono: "var(--font-jetbrains), ui-monospace, monospace",
  },
  sizes: {
    hero: "clamp(3.25rem, 8vw, 6.75rem)",
    section: "clamp(2.25rem, 4.5vw, 3.75rem)",
    subsection: "clamp(1.5rem, 2.5vw, 2rem)",
    bodyLg: "1.125rem",
    body: "1rem",
    bodySm: "0.875rem",
    eyebrow: "0.75rem",
    caption: "0.75rem",
  },
  lineHeights: {
    hero: "0.92",
    heading: "1.02",
    snug: "1.25",
    body: "1.6",
  },
  letterSpacing: {
    display: "0.02em",
    eyebrow: "0.2em",
    button: "0.12em",
    body: "0em",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
} as const;

export const radiusTokens = {
  none: "0px",
  sharp: "2px",
  sm: "4px",
  md: "6px",
  lg: "8px",
  pill: "9999px",
} as const;

export const spacingTokens = {
  containerMaxWidth: "1280px",
  wideContainerMaxWidth: "1440px",
  readingMaxWidth: "720px",
  sectionPaddingY: {
    mobile: "4rem",
    tablet: "5.5rem",
    desktop: "7rem",
  },
  containerPaddingX: {
    mobile: "1rem",
    tablet: "1.5rem",
    desktop: "2rem",
  },
  cardPadding: {
    compact: "1.25rem",
    standard: "1.5rem",
    editorial: "2rem",
  },
} as const;

export const shadowTokens = {
  none: "none",
  editorial: "0 1px 0 rgba(255, 255, 255, 0.08)",
  card: "0 12px 32px -12px rgba(0, 0, 0, 0.65)",
  elevated: "0 20px 48px -16px rgba(0, 0, 0, 0.8)",
  redFocus: "0 0 0 2px #080808, 0 0 0 4px #ED1C24",
} as const;

export const transitionTokens = {
  fast: "150ms cubic-bezier(0.22, 1, 0.36, 1)",
  base: "240ms cubic-bezier(0.22, 1, 0.36, 1)",
  slow: "420ms cubic-bezier(0.22, 1, 0.36, 1)",
} as const;

export const breakpointTokens = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1440px",
} as const;

export const designTokens = {
  colors: brandColors,
  typography: typographyTokens,
  radii: radiusTokens,
  spacing: spacingTokens,
  shadows: shadowTokens,
  transitions: transitionTokens,
  breakpoints: breakpointTokens,
} as const;

export type DesignTokens = typeof designTokens;
