"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { invitation } from "@/config/invitation";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

const photos = invitation.gallery.photos;

function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const touchX = useRef<number | null>(null);
  const prev = useCallback(() => onChange((index - 1 + photos.length) % photos.length), [index, onChange]);
  const next = useCallback(() => onChange((index + 1) % photos.length), [index, onChange]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.documentElement.classList.add("modal-lock");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("modal-lock");
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next]);

  const photo = photos[index];
  const arrow = "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-white/90";

  return createPortal(
    <div
      className="fade-enter fixed inset-0 z-[70] flex items-center justify-center bg-black/95"
      role="dialog"
      aria-modal="true"
      aria-label="사진 크게 보기"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (dx > 45) prev();
        else if (dx < -45) next();
      }}
    >
      <button type="button" className="absolute inset-0" aria-label="닫기" onClick={onClose} />
      <div className="pointer-events-none relative h-full w-full max-w-[430px]">
        <div key={photo.src} className="fade-enter absolute inset-x-0 top-14 bottom-16">
          <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 430px) 100vw, 430px" contain />
        </div>
        <p className="absolute inset-x-0 bottom-6 text-center font-serif text-[15px] tracking-wider text-white/80">
          {index + 1} / {photos.length}
        </p>
        <button type="button" onClick={onClose} aria-label="닫기" className="pointer-events-auto absolute top-2 right-2 flex h-11 w-11 items-center justify-center text-white">
          <svg viewBox="0 0 16 16" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.1">
            <path d="m3 3 10 10M13 3 3 13" />
          </svg>
        </button>
        {photos.length > 1 && (
          <>
            <button type="button" onClick={prev} aria-label="이전 사진" className={`${arrow} pointer-events-auto left-0`}>
              <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M7.8 2 4 6l3.8 4" />
              </svg>
            </button>
            <button type="button" onClick={next} aria-label="다음 사진" className={`${arrow} pointer-events-auto right-0`}>
              <svg viewBox="0 0 12 12" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M4.2 2 8 6l-3.8 4" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

/** 6. 갤러리: 3열 격자, 누르면 크게 보기 */
export function Gallery() {
  const { gallery } = invitation;
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);

  if (photos.length === 0) return null;

  return (
    <Section id="gallery" title={gallery.title} className="!px-[42px]">
      <Reveal>
        <ul className="grid grid-cols-3 gap-1.5">
          {photos.map((photo, i) => (
            <li key={photo.src}>
              <button type="button" onClick={() => setActive(i)} aria-label={`${photo.alt} 크게 보기`} className="relative block aspect-square w-full overflow-hidden">
                <Photo src={photo.src} alt={photo.alt} sizes="(max-width: 430px) 30vw, 128px" />
              </button>
            </li>
          ))}
        </ul>
        {gallery.caption && <p className="mt-9 text-center font-serif text-[17px]">{gallery.caption}</p>}
      </Reveal>
      {active !== null && <Lightbox index={active} onChange={setActive} onClose={close} />}
    </Section>
  );
}
