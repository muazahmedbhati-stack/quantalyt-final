import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/services/ai-voice-agents",
        destination: "/services#ai-voice-agents",
        permanent: true,
      },
      {
        source: "/services/ai-chatbots",
        destination: "/services#ai-chatbots",
        permanent: true,
      },
      {
        source: "/services/lead-generation",
        destination: "/services#lead-generation",
        permanent: true,
      },
      {
        source: "/services/custom-ai-tools",
        destination: "/services#custom-ai-tools",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
