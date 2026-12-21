"use client";

import widths from "../../image-widths.json";

/**
 * next/image 가 요청하는 너비에 맞춰, 빌드 때 미리 만들어 둔 WebP 파일 주소를 돌려줍니다.
 * (scripts/optimize-images.mjs 가 public/_img 에 생성)
 * 배포 서비스의 이미지 변환 기능을 쓰지 않으므로 무료 한도와 무관합니다.
 */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  const match = src.match(/^\/images\/(.+)\.(?:jpe?g|png|webp)$/i);
  if (!match) return src; // public/images 밖의 사진은 원본 그대로
  const size = widths.find((w) => w >= width) ?? widths[widths.length - 1];
  return `/_img/${match[1]}-${size}.webp`;
}
