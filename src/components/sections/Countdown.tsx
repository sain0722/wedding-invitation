"use client";

import { useSyncExternalStore } from "react";

const DAY = 86400;
const KST_OFFSET = 9 * 3600;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1000);
  return () => clearInterval(timer);
}
const nowSeconds = () => Math.floor(Date.now() / 1000);
const serverSeconds = () => null;

/** 남은 일·시·분·초. 서버에서는 빈 값으로 그리고 브라우저에서 채웁니다. */
export function Countdown({ target, coupleLabel }: { target: number; coupleLabel: string }) {
  const now = useSyncExternalStore<number | null>(subscribe, nowSeconds, serverSeconds);
  const targetSeconds = Math.floor(target / 1000);
  const left = now === null ? null : Math.max(0, targetSeconds - now);

  const units: [string, number | null][] = [
    ["DAYS", left === null ? null : Math.floor(left / DAY)],
    ["HOURS", left === null ? null : Math.floor((left % DAY) / 3600)],
    ["MIN", left === null ? null : Math.floor((left % 3600) / 60)],
    ["SEC", left === null ? null : left % 60],
  ];

  // 날짜 기준(한국 시간)으로 며칠 남았는지
  const dayDiff =
    now === null ? null : Math.floor((targetSeconds + KST_OFFSET) / DAY) - Math.floor((now + KST_OFFSET) / DAY);

  return (
    <div className="mt-12 text-center">
      <div className="flex justify-center gap-7" role="timer" aria-label="예식까지 남은 시간">
        {units.map(([label, value]) => (
          <div key={label} className="w-12">
            <p className="text-[28px] leading-none font-light tabular-nums">
              {value === null ? "–" : label === "DAYS" ? value : String(value).padStart(2, "0")}
            </p>
            <p className="mt-2 font-serif text-[10.5px] tracking-[0.14em] text-ink-soft">{label}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 min-h-[1.5em] text-[14.5px] text-ink-faint">
        {dayDiff === null ? null : dayDiff > 0 ? (
          <>
            {coupleLabel}의 결혼식까지 <span className="font-normal text-ink">{dayDiff}일</span>
          </>
        ) : dayDiff === 0 ? (
          <>
            {coupleLabel}의 결혼식이 <span className="font-normal text-ink">오늘</span>입니다
          </>
        ) : (
          <>
            {coupleLabel}, 결혼한 지 <span className="font-normal text-ink">{-dayDiff}일</span>
          </>
        )}
      </p>
    </div>
  );
}
