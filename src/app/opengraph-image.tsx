import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";
import { renderOgCard } from "@/lib/og-card";

export const alt = `${portfolio.name} — ${portfolio.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(renderOgCard(), { ...size });
}
