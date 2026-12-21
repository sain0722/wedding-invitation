import { invitation } from "@/config/invitation";
import { hasKakao } from "@/lib/env";
import { Accordion } from "../ui/Accordion";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";
import { CopyButton } from "./CopyButton";
import { KakaoMap } from "./KakaoMap";

/** 9. 오시는 길 */
export function Location() {
  const { location, wedding } = invitation;
  const kakaoLink = `https://map.kakao.com/link/map/${encodeURIComponent(wedding.venue)},${wedding.lat},${wedding.lng}`;
  const naverLink = `https://map.naver.com/p/search/${encodeURIComponent(wedding.address)}`;
  const linkClass = "border-b border-ink pb-0.5 text-[14px] font-normal";

  return (
    <Section id="location" title={location.title} divider className="!px-6">
      <Reveal className="text-center">
        <h3 className="text-[16.5px] font-normal">
          {wedding.venue} {wedding.hall}
        </h3>
        <p className="mt-2.5 text-[14px] text-ink-soft">{wedding.address}</p>
      </Reveal>

      <Reveal className="mt-7">
        {hasKakao ? (
          <KakaoMap lat={wedding.lat} lng={wedding.lng} fallback={<MapFallback />} />
        ) : (
          <MapFallback />
        )}
        <div className="mt-5 flex justify-around">
          <a href={kakaoLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
            카카오맵
          </a>
          <a href={naverLink} target="_blank" rel="noopener noreferrer" className={linkClass}>
            네이버 지도
          </a>
          <CopyButton text={wedding.address} message="주소가 복사되었습니다" className={linkClass}>
            주소 복사
          </CopyButton>
        </div>
      </Reveal>

      {location.guides.length > 0 && (
        <Reveal className="mt-8 border-t border-line px-2">
          {location.guides.map((guide, i) => (
            <Accordion key={guide.label} label={guide.label} defaultOpen={i === 0}>
              <Lines lines={guide.text} className="text-[14px] leading-[1.8] text-ink-soft" />
            </Accordion>
          ))}
        </Reveal>
      )}
    </Section>
  );
}

/** 지도 키가 없거나 지도를 불러오지 못했을 때: 주소만 보여 줍니다. */
function MapFallback() {
  const { wedding } = invitation;
  return (
    <div className="flex aspect-[5/3] w-full flex-col items-center justify-center gap-2 bg-paper-deep px-6 text-center">
      <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5 text-ink-faint" fill="none" stroke="currentColor" strokeWidth="1.1">
        <path d="M10 18s5.5-5.2 5.5-9.5a5.5 5.5 0 1 0-11 0C4.5 12.8 10 18 10 18Z" />
        <circle cx="10" cy="8.5" r="2" />
      </svg>
      <p className="text-[14px] font-normal">{wedding.venue}</p>
      <p className="text-[13px] text-ink-soft">{wedding.address}</p>
      <p className="mt-1 text-[12px] text-ink-faint">아래 버튼으로 지도 앱에서 열어 보세요.</p>
    </div>
  );
}
