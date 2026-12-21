import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85, 90] },
  poweredByHeader: false,
};
export default nextConfig;
