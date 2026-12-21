import type { NextConfig } from "next";
import widths from "./image-widths.json";

const nextConfig: NextConfig = {
  images: {
    // 사진은 빌드할 때 크기별 WebP 로 미리 만들어 정적 파일로 제공합니다.
    // (Vercel 의 이미지 변환 무료 한도를 쓰지 않으므로 한도 초과로 사진이 깨질 일이 없습니다)
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: widths.slice(1),
    imageSizes: widths.slice(0, 1),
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
