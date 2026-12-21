import { invitation } from "@/config/invitation";
import { Garland } from "../ui/Ornament";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";
import { ShareButtons } from "./ShareButtons";

/** 13. 마무리 */
export function Closing() {
  const { closing, groom, bride } = invitation;
  return (
    <>
      <Section id="closing" title={closing.title} divider className="!pb-0">
        <Reveal>
          <div className="relative mx-auto aspect-[2/3] w-[58%] overflow-hidden">
            <Photo src={closing.photo} alt="" sizes="(max-width: 430px) 58vw, 250px" />
          </div>
        </Reveal>
        <Reveal className="mt-10 text-center">
          <Lines lines={closing.message} className="text-[14.5px] leading-[1.85]" />
          <p className="mt-7 font-serif text-[17px] tracking-wide">
            {groom.englishName} &amp; {bride.englishName}
          </p>
        </Reveal>
        <Reveal className="mt-16">
          <ShareButtons />
        </Reveal>
      </Section>
      <footer className="-mt-8 pb-6">
        <Garland flip className="px-3" />
      </footer>
    </>
  );
}
