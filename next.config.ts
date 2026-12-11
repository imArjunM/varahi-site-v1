import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // 85 is used for banner artwork, 75 (the default) everywhere else.
    qualities: [75, 85],
  },
};

export default nextConfig;
