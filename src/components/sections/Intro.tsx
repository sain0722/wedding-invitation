import { invitation } from "@/config/invitation";
import { parseWeddingDate } from "@/lib/date";
import { EnvelopeFlap, Garland } from "../ui/Ornament";
import { Photo } from "../ui/Photo";
import { EnvelopeIntro } from "./EnvelopeIntro";

/** 1. 인트로: 봉투가 열리며 메인 사진이 나타납니다. */
export function Intro() {
  const { intro, groom, bride, wedding } = invitation;
  const date = parseWeddingDate(wedding.date, wedding.time);
  const initials = `${groom.englishName.charAt(0)} & ${bride.englishName.charAt(0)}`.toUpperCase();

  return (
    <>
      <EnvelopeIntro
        flap={<EnvelopeFlap initials={initials} />}
        bottomText={intro.envelopeBottom}
        autoOpenMs={intro.autoOpenMs}
      >
        <span className="block font-serif text-[12px] tracking-[0.28em]">{intro.envelopeTop}</span>
        <span className="mt-6 block font-script text-[38px] leading-tight">
          {groom.englishName} <span className="text-[30px]">&amp;</span> {bride.englishName}
        </span>
        <span className="mt-6 block font-serif text-[12px] tracking-[0.28em] uppercase">{date.englishDate}</span>
      </EnvelopeIntro>

      <header id="intro" className="flex h-svh max-h-[900px] min-h-[620px] flex-col pb-10">
        <Garland className="mt-3 px-3" />
        <p className="mt-3 text-center font-script text-[32px] leading-tight">{intro.headline}</p>

        <div
          className="relative mt-3 min-h-0 w-full flex-1"
          style={{
            maskImage: "linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%)",
          }}
        >
          <Photo src={intro.photo} alt={`${groom.name} · ${bride.name}`} sizes="(max-width: 430px) 100vw, 430px" priority className="object-[50%_22%]" />
        </div>

        <h1 className="mt-3 flex items-center justify-center gap-3 font-script text-[36px] leading-tight">
          <span>{groom.englishName}</span>
          <svg aria-hidden viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="currentColor">
            <path d="M6 0c.5 3.4 2.6 5.5 6 6-3.4.5-5.5 2.6-6 6-.5-3.4-2.6-5.5-6-6 3.4-.5 5.5-2.6 6-6Z" />
          </svg>
          <span>{bride.englishName}</span>
        </h1>

        <div className="mt-5 space-y-1.5 text-center font-serif text-[12px] tracking-[0.2em]">
          {intro.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <div className="mt-5 space-y-1 text-center font-serif text-[15px] tracking-[0.06em] text-ink-soft uppercase italic">
          <p>{date.englishDate}</p>
          <p>
            {date.weekdayName} · {date.englishTime}
          </p>
        </div>
      </header>
    </>
  );
}
