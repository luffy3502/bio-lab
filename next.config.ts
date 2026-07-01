import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "biolablaboratorioclinico.com.br" },
      { protocol: "http", hostname: "biolablaboratorioclinico.com.br" }
    ]
  }
};

export default nextConfig;
