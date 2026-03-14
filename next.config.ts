import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true, // disable all optimizations, allows any src
  },
};

export default nextConfig;
