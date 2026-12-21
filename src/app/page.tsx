import type { ReactNode } from "react";
import { Accounts } from "@/components/sections/Accounts";
import { CalendarSection } from "@/components/sections/CalendarSection";
import { Closing } from "@/components/sections/Closing";
import { Couple } from "@/components/sections/Couple";
import { Gallery } from "@/components/sections/Gallery";
import { Greeting } from "@/components/sections/Greeting";
import { GuestInfo } from "@/components/sections/GuestInfo";
import { Guestbook } from "@/components/sections/Guestbook";
import { Interview } from "@/components/sections/Interview";
import { Intro } from "@/components/sections/Intro";
import { Location } from "@/components/sections/Location";
import { Rsvp } from "@/components/sections/Rsvp";
import { Video } from "@/components/sections/Video";
import { Toaster } from "@/components/ui/Toaster";
import { invitation } from "@/config/invitation";
import type { SectionId } from "@/config/types";

/** 섹션 순서. 순서를 바꾸려면 이 목록의 줄 순서를 바꾸면 됩니다. */
const SECTIONS: [SectionId, () => ReactNode][] = [
  ["intro", Intro],
  ["greeting", Greeting],
  ["couple", Couple],
  ["interview", Interview],
  ["calendar", CalendarSection],
  ["gallery", Gallery],
  ["video", Video],
  ["guestInfo", GuestInfo],
  ["location", Location],
  ["accounts", Accounts],
  ["guestbook", Guestbook],
  ["rsvp", Rsvp],
  ["closing", Closing],
];

export default function Page() {
  return (
    <main className="paper relative mx-auto min-h-svh w-full max-w-[430px] overflow-x-clip shadow-[0_0_40px_rgba(0,0,0,0.08)]">
      {SECTIONS.filter(([id]) => invitation.sections[id]).map(([id, Component]) => (
        <Component key={id} />
      ))}
      <Toaster />
    </main>
  );
}
