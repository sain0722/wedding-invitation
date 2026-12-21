"use client";

import type { ReactNode } from "react";
import { copyText } from "@/lib/clipboard";
import { toast } from "../ui/Toaster";

/** 누르면 글자를 복사하고 안내를 띄우는 버튼 */
export function CopyButton({
  text,
  message,
  className = "",
  children,
}: {
  text: string;
  message: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={async () => toast((await copyText(text)) ? message : "복사하지 못했습니다. 길게 눌러 복사해 주세요.")}
    >
      {children}
    </button>
  );
}
