"use client";

import { useState } from "react";
import { invitation } from "@/config/invitation";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";

/** 8. 하객 안내: 탭 */
export function GuestInfo() {
  const { guestInfo } = invitation;
  const [active, setActive] = useState(0);
  const tabs = guestInfo.tabs;
  if (tabs.length === 0) return null;
  const tab = tabs[Math.min(active, tabs.length - 1)];

  return (
    <Section id="guest-info" title={guestInfo.title} divider className="!px-6">
      <Reveal>
        <div role="tablist" className="flex border-b border-line">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`guest-tab-${i}`}
              aria-selected={i === active}
              aria-controls="guest-tab-panel"
              onClick={() => setActive(i)}
              className={`-mb-px flex-1 border-b px-1 pt-2 pb-3.5 text-[13.5px] transition-colors ${
                i === active ? "border-ink font-medium text-ink" : "border-transparent text-ink-faint"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div id="guest-tab-panel" role="tabpanel" aria-labelledby={`guest-tab-${active}`} key={active} className="fade-enter pt-6 text-center">
          {tab.image && (
            <div className="relative mb-8 aspect-[4/3] w-full overflow-hidden">
              <Photo src={tab.image} alt={tab.title} sizes="(max-width: 430px) 90vw, 382px" />
            </div>
          )}
          <h3 className={`text-[15px] font-medium ${tab.image ? "" : "mt-4"}`}>{tab.title}</h3>
          <Lines lines={tab.text} className="mt-4 text-[14.5px] leading-[1.8]" />
        </div>
      </Reveal>
    </Section>
  );
}
