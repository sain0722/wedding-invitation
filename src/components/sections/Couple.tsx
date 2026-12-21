import { invitation } from "@/config/invitation";
import type { Person } from "@/config/types";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";

function Profile({ person, label, delay }: { person: Person; label: string; delay: number }) {
  return (
    <Reveal delay={delay} className="text-center">
      <p className="font-script text-[28px]">{label}</p>
      {/* 액자: 흰 매트 + 가는 이중 테두리 */}
      <div className="mt-2 border border-line bg-white p-[7px] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.25)]">
        <div className="border border-line p-[9px]">
          <div className="relative aspect-square w-full overflow-hidden">
            <Photo src={person.photo} alt={person.name} sizes="(max-width: 430px) 40vw, 170px" />
          </div>
        </div>
      </div>
      <p className="mt-5 text-[16px] font-normal">{person.name}</p>
      <Lines lines={person.intro} className="mt-5 text-[14px] leading-[1.8] text-ink-soft" />
    </Reveal>
  );
}

/** 3. 두 사람 */
export function Couple() {
  const { couple, groom, bride } = invitation;
  return (
    <Section id="couple" title={couple.title} className="!px-7">
      <div className="grid grid-cols-2 gap-5">
        <Profile person={groom} label={couple.groomLabel} delay={0} />
        <Profile person={bride} label={couple.brideLabel} delay={150} />
      </div>
    </Section>
  );
}
