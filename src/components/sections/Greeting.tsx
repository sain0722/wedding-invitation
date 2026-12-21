import { invitation } from "@/config/invitation";
import type { Person } from "@/config/types";
import { Sprig } from "../ui/Ornament";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";
import { ContactButton } from "./ContactButton";

function ParentsRow({ person }: { person: Person }) {
  const parents = [person.father, person.mother].filter((p) => p !== undefined);
  return (
    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-3">
      <span className="text-right tracking-[0.12em] text-ink-faint">
        {parents.map((p, i) => (
          <span key={p.name}>
            {i > 0 && " · "}
            {p.deceased && <span className="mr-0.5 text-[12px]">故</span>}
            {p.name}
          </span>
        ))}
        <span className="ml-1 tracking-normal">의 {person.relation}</span>
      </span>
      <span className="min-w-[3.2em] text-left font-medium">{person.name}</span>
    </div>
  );
}

/** 2. 인사말 */
export function Greeting() {
  const { greeting, groom, bride } = invitation;
  return (
    <Section id="greeting" title={greeting.title}>
      <Reveal>
        <Sprig className="-mt-4 mb-9 w-20" />
      </Reveal>
      <Reveal className="space-y-6 text-center text-[15px] leading-[1.75]">
        {greeting.paragraphs.map((lines, i) => (
          <Lines key={i} lines={lines} />
        ))}
      </Reveal>
      <Reveal className="mx-auto mt-12 w-fit space-y-2.5 text-[14.5px]">
        <ParentsRow person={groom} />
        <ParentsRow person={bride} />
      </Reveal>
      <Reveal>
        <p className="mt-10 text-center font-script text-[32px]">{greeting.signature}</p>
        <ContactButton />
      </Reveal>
    </Section>
  );
}
