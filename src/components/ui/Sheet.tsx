"use client";

import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** 화면 아래에서 올라오는 창 (연락하기, 방명록 등) */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.documentElement.classList.add("modal-lock");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("modal-lock");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  // 스크롤 등장 효과(transform) 안에서도 화면 전체를 덮도록 body 에 직접 그립니다.
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="닫기" className="fade-enter absolute inset-0 bg-black/45" onClick={onClose} />
      <div className="sheet-enter paper relative flex max-h-[86dvh] w-full max-w-[430px] flex-col rounded-t-2xl shadow-2xl">
        <div className="flex shrink-0 items-center justify-between border-b border-line px-6 py-4">
          <h3 className="text-[15px] font-medium">{title}</h3>
          <button type="button" onClick={onClose} aria-label="닫기" className="-m-2 p-2">
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="m3 3 10 10M13 3 3 13" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-6 pt-5 pb-8">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
