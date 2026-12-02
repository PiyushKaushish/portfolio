import type { NextConfig } from "next";

// Static export: Vercel (or any static host) serves the `out` folder.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
