"use client";

import { invitation } from "@/config/invitation";
import { copyText } from "@/lib/clipboard";
import { hasKakao } from "@/lib/env";
import { loadKakaoShare } from "@/lib/kakao";
import { toast } from "../ui/Toaster";

/** 링크 복사 · 카카오톡 공유 (카카오 키가 없으면 휴대폰 기본 공유 창을 엽니다) */
export function ShareButtons() {
  const { meta, closing } = invitation;

  const pageUrl = () => window.location.origin + window.location.pathname;

  // 페이지에 적힌 미리보기 주소(버전 꼬리표 포함)를 그대로 씁니다.
  const previewImageUrl = () =>
    document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content ??
    new URL(meta.image, window.location.origin).toString();

  const copyLink = async () => {
    toast((await copyText(pageUrl())) ? "청첩장 주소가 복사되었습니다" : "복사하지 못했습니다");
  };

  const shareNative = async () => {
    if (typeof navigator.share !== "function") {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title: meta.title, text: meta.description, url: pageUrl() });
    } catch {
      // 사용자가 공유 창을 닫은 경우
    }
  };

  const shareKakao = async () => {
    try {
      const kakao = await loadKakaoShare();
      const url = pageUrl();
      kakao.Share.sendDefault({
        objectType: "feed",
        content: {
          title: meta.title,
          description: meta.description,
          imageUrl: previewImageUrl(),
          link: { mobileWebUrl: url, webUrl: url },
        },
        buttons: [{ title: closing.shareButtonLabel, link: { mobileWebUrl: url, webUrl: url } }],
      });
    } catch {
      await shareNative();
    }
  };

  const buttonClass = "flex items-center gap-2 text-[13px] font-normal";

  return (
    <div className="flex items-center justify-center gap-9">
      <button type="button" onClick={copyLink} className={buttonClass}>
        <svg aria-hidden viewBox="0 0 18 18" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          <path d="M7.6 10.4a3.2 3.2 0 0 0 4.5 0l2.5-2.5a3.2 3.2 0 0 0-4.5-4.5l-.800.8" />
          <path d="M10.4 7.6a3.2 3.2 0 0 0-4.5 0l-2.5 2.5a3.2 3.2 0 0 0 4.5 4.5l.800-.800" />
        </svg>
        링크 복사
      </button>
      {hasKakao ? (
        <button type="button" onClick={shareKakao} className={buttonClass}>
          <svg aria-hidden viewBox="0 0 18 18" className="h-[18px] w-[18px]" fill="currentColor">
            <path d="M9 2.5c-4 0-7.2 2.5-7.2 5.6 0 2 1.3 3.7 3.3 4.7l-.700 2.7c-.100.3.200.5.500.3l3.2-2.1H9c4 0 7.2-2.5 7.2-5.6S13 2.5 9 2.5Z" />
          </svg>
          카카오톡
        </button>
      ) : (
        <button type="button" onClick={shareNative} className={buttonClass}>
          <svg aria-hidden viewBox="0 0 18 18" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11.5v-9M5.8 5.3 9 2.2l3.2 3.1M3.5 9v5.5h11V9" />
          </svg>
          공유하기
        </button>
      )}
    </div>
  );
}
