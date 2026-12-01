import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quantalyt — AI Automation Agency & Technology Studio",
    short_name: "Quantalyt",
    description:
      "Voice agents, intelligent chatbots, lead generation systems, and custom AI tools.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
