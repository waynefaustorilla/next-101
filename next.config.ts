import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: 10_000,
      allowedOrigins: ["http://localhost:3000"],
    }
  }
};

export default nextConfig;
