import { invitation } from "@/config/invitation";
import { youtubeId } from "@/lib/youtube";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

/** 7. 영상: 유튜브 주소가 없으면 아무것도 그리지 않습니다. */
export function Video() {
  const { video } = invitation;
  const id = youtubeId(video.youtubeUrl);
  if (!id) return null;

  return (
    <Section id="video" title={video.title} className="!px-0">
      <Reveal>
        <div className="aspect-video w-full bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`}
            title={video.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-full w-full border-0"
          />
        </div>
      </Reveal>
    </Section>
  );
}
