"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

/**
 * 인트로 봉투. 첫 화면을 덮고 있다가 눌렀을 때(또는 잠시 뒤 자동으로)
 * 덮개가 열리고 봉투가 아래로 내려가며 메인 사진이 드러납니다.
 */
export function EnvelopeIntro({
  flap,
  children,
  bottomText,
  autoOpenMs,
}: {
  /** 덮개 그림 */
  flap: ReactNode;
  /** 덮개 위 글자 */
  children: ReactNode;
  bottomText: string;
  autoOpenMs: number;
}) {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  const openEnvelope = useCallback(() => setOpen(true), []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.classList.add("intro-lock");
    return () => document.documentElement.classList.remove("intro-lock");
  }, []);

  useEffect(() => {
    if (open || autoOpenMs <= 0) return;
    const timer = setTimeout(openEnvelope, autoOpenMs);
    return () => clearTimeout(timer);
  }, [open, autoOpenMs, openEnvelope]);

  useEffect(() => {
    if (!open) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const unlock = setTimeout(() => document.documentElement.classList.remove("intro-lock"), reduced ? 0 : 1700);
    const remove = setTimeout(() => setGone(true), reduced ? 100 : 2700);
    return () => {
      clearTimeout(unlock);
      clearTimeout(remove);
    };
  }, [open]);

  if (gone) return null;

  return (
    <div
      className="envelope fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 overflow-hidden"
      data-open={open}
      aria-hidden={open}
    >
      <button
        type="button"
        onClick={openEnvelope}
        aria-label="청첩장 열기"
        className="absolute inset-0 block h-full w-full text-ink"
        tabIndex={open ? -1 : 0}
      >
        {/* 봉투 몸통 */}
        <span className="envelope-body paper absolute inset-0 block">
          <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 78 50 44 100 78" fill="none" stroke="#fff" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
            <path d="M0 78.3 50 44.3 100 78.3" fill="none" stroke="#000" strokeOpacity="0.07" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute inset-x-0 bottom-[12%] block text-center font-script text-[26px]">{bottomText}</span>
        </span>

        {/* 덮개 */}
        <span className="envelope-flap absolute inset-x-0 top-0 block">
          {flap}
          <span className="absolute inset-x-0 top-0 flex aspect-[390/250] flex-col items-center justify-center px-6 pt-[8%]">
            {children}
          </span>
        </span>
      </button>
    </div>
  );
}
