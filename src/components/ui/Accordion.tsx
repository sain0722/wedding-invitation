"use client";

import { useId, useState, type ReactNode } from "react";

/** 접이식 항목. variant "line" 은 밑줄형, "box" 는 상자형 */
export function Accordion({
  label,
  children,
  defaultOpen = false,
  variant = "line",
}: {
  label: string;
  children: ReactNode;
  defaultOpen?: boolean;
  variant?: "line" | "box";
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const box = variant === "box";

  return (
    <div className={box ? "border border-line bg-paper-deep/70" : "border-b border-line"}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between text-left text-[15px] font-normal ${box ? "px-4 py-4" : "py-4"}`}
      >
        <span>{label}</span>
        {box ? (
          <span aria-hidden className="relative block h-3 w-3">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-ink" />
            <span
              className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ink transition-transform duration-300 ${open ? "scale-y-0" : ""}`}
            />
          </span>
        ) : (
          <svg
            aria-hidden
            viewBox="0 0 12 12"
            className={`h-3 w-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <path d="M2 4.2 6 8l4-3.8" />
          </svg>
        )}
      </button>
      <div
        id={id}
        role="region"
        aria-label={label}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className={box ? "px-4 pb-4" : "pb-4"}>{children}</div>
        </div>
      </div>
    </div>
  );
}
