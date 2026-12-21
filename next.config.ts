import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 최신 포맷으로 자동 변환 (원본은 JPG/PNG 그대로 넣으면 됩니다)
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 430, 640, 860, 1080],
    imageSizes: [96, 128, 192, 256],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
