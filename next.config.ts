import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Lets a mission patch morph from the home into the case page header (React <ViewTransition>).
    viewTransition: true,
  },
};

export default nextConfig;
