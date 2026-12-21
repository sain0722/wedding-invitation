"use client";

import { useEffect, useState } from "react";

const EVENT = "invitation:toast";

/** 화면 아래에 짧은 안내를 띄웁니다. 예: toast("복사되었습니다") */
export function toast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: message }));
}

export function Toaster() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onToast = (e: Event) => {
      setMessage((e as CustomEvent<string>).detail);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 2200);
    };
    window.addEventListener(EVENT, onToast);
    return () => {
      window.removeEventListener(EVENT, onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-8 z-[80] flex justify-center px-6"
    >
      {message && (
        <div className="fade-enter rounded-full bg-ink/90 px-5 py-2.5 text-[13px] font-normal text-white shadow-lg">
          {message}
        </div>
      )}
    </div>
  );
}
