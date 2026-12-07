import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Quantalyt — Top Web Development & AI Automation Agency",
    short_name: "Quantalyt",
    description:
      "Custom Next.js web development, AI voice agents, grounded chatbots, and workflow automation for Pakistan and global markets.",
    start_url: "/",
    display: "standalone",
    background_color: "#050505",
    theme_color: "#050505",
    icons: [
      {
        src: "/brand/quantalyt-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
