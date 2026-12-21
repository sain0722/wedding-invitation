import { invitation } from "@/config/invitation";
import { parseWeddingDate } from "@/lib/date";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { Countdown } from "./Countdown";

/** 5. 달력과 카운트다운 */
export function CalendarSection() {
  const { wedding, calendar } = invitation;
  const date = parseWeddingDate(wedding.date, wedding.time);

  return (
    <Section id="calendar">
      <Reveal>
        <h2 className="text-center font-serif text-[30px] tracking-[0.06em] uppercase">{date.monthName}</h2>
        <div className="mx-auto mt-4 w-[214px]">
          <div className="grid grid-cols-7 border-b border-ink/60 pb-2 text-center font-serif text-[12px] text-ink-soft">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="mt-2 grid grid-cols-7 text-center text-[15px]" role="img" aria-label={date.korean}>
            {date.cells.map((day, i) => (
              <span key={i} className="flex h-[29px] items-center justify-center">
                {day !== null && (
                  <span
                    className={
                      day === date.day ? "flex h-[26px] w-[26px] items-center justify-center rounded-full border border-ink font-normal" : ""
                    }
                  >
                    {day}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10 text-center">
        <p className="font-serif text-[18px]">
          {date.weekdayName}, {date.englishDate}
        </p>
        <p className="mt-3 text-[14.5px] text-ink-soft">{date.korean}</p>
        <p className="mt-1 text-[14.5px] text-ink-soft">
          {wedding.venue} {wedding.hall}
        </p>
      </Reveal>

      <Reveal>
        <Countdown target={date.timestamp} coupleLabel={calendar.coupleLabel} />
      </Reveal>
    </Section>
  );
}
