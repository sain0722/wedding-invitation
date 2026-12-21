"use client";

import { useRef, useState } from "react";
import { invitation } from "@/config/invitation";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";

const MAX_ITEMS = 5;

/** 4. 인터뷰: 좌우로 넘기는 질문 카드 */
export function Interview() {
  const { interview, groom, bride } = invitation;
  const items = interview.items.slice(0, MAX_ITEMS);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const go = (next: number) => {
    const el = track.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, next));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <Section id="interview" title={interview.title} className="!px-0">
      <Reveal>
        <div
          ref={track}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
          aria-roledescription="carousel"
        >
          {items.map((item, i) => (
            <article
              key={item.question}
              aria-label={`${i + 1} / ${items.length}`}
              className="w-full shrink-0 snap-center px-8 text-center"
            >
              <h3 className="text-[17px] font-medium">{item.question}</h3>
              <p className="mt-8 text-[13.5px] font-medium">{groom.name}</p>
              <Lines lines={item.groom} className="mt-2.5 text-[14.5px] leading-[1.8] text-ink-soft" />
              <p className="mt-8 text-[13.5px] font-medium">{bride.name}</p>
              <Lines lines={item.bride} className="mt-2.5 text-[14.5px] leading-[1.8] text-ink-soft" />
            </article>
          ))}
        </div>

        {items.length > 1 && (
          <div className="mt-9 flex items-center justify-center gap-7 text-ink-faint">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="이전 질문" className="p-2 disabled:opacity-30">
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M7.8 2 4 6l3.8 4" />
              </svg>
            </button>
            <span className="min-w-12 text-center font-serif text-[15px] tracking-wider" aria-live="polite">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === items.length - 1}
              aria-label="다음 질문"
              className="p-2 disabled:opacity-30"
            >
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.3">
                <path d="M4.2 2 8 6l-3.8 4" />
              </svg>
            </button>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
