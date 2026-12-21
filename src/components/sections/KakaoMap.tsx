"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { loadKakaoMaps } from "@/lib/kakao";

/** 카카오 지도. 불러오지 못하면 fallback 을 대신 보여 줍니다. */
export function KakaoMap({ lat, lng, fallback }: { lat: number; lng: number; fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadKakaoMaps()
      .then((maps) => {
        if (cancelled || !ref.current) return;
        const center = new maps.LatLng(lat, lng);
        const map = new maps.Map(ref.current, { center, level: 4 });
        new maps.Marker({ position: center, map });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [lat, lng]);

  if (failed) return <>{fallback}</>;
  return <div ref={ref} className="aspect-[5/3] w-full bg-paper-deep" role="application" aria-label="예식장 지도" />;
}
