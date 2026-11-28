/**
 * Brand colours for the technologies shown in the hero "Core stack" ticker.
 * `light` is tuned for the light theme, `dark` for the dark theme so every
 * colour stays readable on its background. Monochrome brands (Next.js,
 * Vercel…) follow the current foreground colour.
 */
export type TechColor = { light: string; dark: string };

const mono: TechColor = { light: "var(--foreground)", dark: "var(--foreground)" };

export const techColors: Record<string, TechColor> = {
  "Next.js": mono,
  React: { light: "#0a9cc4", dark: "#61dafb" },
  TypeScript: { light: "#3178c6", dark: "#5a9cec" },
  "Node.js": { light: "#4f8c3f", dark: "#6cc24a" },
  "Express.js": mono,
  ".NET": { light: "#512bd4", dark: "#9b80ff" },
  PostgreSQL: { light: "#336791", dark: "#6b9bd8" },
  MongoDB: { light: "#13aa52", dark: "#00ed64" },
  "Tailwind CSS": { light: "#0891b2", dark: "#38bdf8" },
  Stripe: { light: "#635bff", dark: "#8b85ff" },
  BetterAuth: mono,
  JWT: { light: "#c026d3", dark: "#d63aff" },
  Git: { light: "#e8441f", dark: "#f05032" },
  Vercel: mono,
};

export function getTechColor(name: string): TechColor {
  return techColors[name] ?? { light: "var(--brand)", dark: "var(--brand)" };
}
