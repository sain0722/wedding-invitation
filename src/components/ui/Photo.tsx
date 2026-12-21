import Image from "next/image";
import { invitation } from "@/config/invitation";

/**
 * 사진 한 장. next/image 로 크기·포맷을 자동 최적화하고,
 * 설정(photos.grayscale)이 켜져 있으면 컬러 원본도 흑백으로 보여 줍니다.
 * 부모 요소에 크기(예: aspect-[3/4])와 relative 가 있어야 합니다.
 */
export function Photo({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  contain = false,
}: {
  src: string;
  alt: string;
  /** 화면에서 차지하는 너비 힌트. 예: "(max-width: 430px) 100vw, 430px" */
  sizes: string;
  priority?: boolean;
  className?: string;
  contain?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={`${contain ? "object-contain" : "object-cover"} ${invitation.photos.grayscale ? "photo-mono" : ""} ${className}`}
    />
  );
}
