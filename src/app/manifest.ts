import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: BUSINESS.name,
    short_name: BUSINESS.shortName,
    description:
      "New Jersey DMV Services, Buy · Sell · Trade · Finance, Auto Body & Paint, Auto Glass & Car Key Making. Select your service and book directly via WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#0B1220",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
