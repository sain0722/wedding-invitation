import { KAKAO_JS_KEY } from "./env";

/* 카카오 SDK 가 window 에 붙이는 객체 중 사용하는 부분만 선언합니다. */
interface KakaoLatLng {
  readonly __brand?: "LatLng";
}
interface KakaoMaps {
  load(callback: () => void): void;
  LatLng: new (lat: number, lng: number) => KakaoLatLng;
  Map: new (el: HTMLElement, options: { center: KakaoLatLng; level: number }) => unknown;
  Marker: new (options: { position: KakaoLatLng; map: unknown }) => unknown;
}
interface KakaoShareSdk {
  isInitialized(): boolean;
  init(key: string): void;
  Share: { sendDefault(options: Record<string, unknown>): void };
}

declare global {
  interface Window {
    kakao?: { maps: KakaoMaps };
    Kakao?: KakaoShareSdk;
  }
}

const loading = new Map<string, Promise<void>>();

function loadScript(src: string): Promise<void> {
  let promise = loading.get(src);
  if (!promise) {
    promise = new Promise<void>((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => {
        loading.delete(src);
        reject(new Error(`스크립트를 불러오지 못했습니다: ${src}`));
      };
      document.head.appendChild(el);
    });
    loading.set(src, promise);
  }
  return promise;
}

/** 카카오 지도 SDK */
export async function loadKakaoMaps(): Promise<KakaoMaps> {
  await loadScript(`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_JS_KEY}&autoload=false`);
  const maps = window.kakao?.maps;
  if (!maps) throw new Error("카카오 지도 SDK 를 사용할 수 없습니다.");
  await new Promise<void>((resolve) => maps.load(resolve));
  return maps;
}

/** 카카오톡 공유 SDK */
export async function loadKakaoShare(): Promise<KakaoShareSdk> {
  await loadScript("https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js");
  const sdk = window.Kakao;
  if (!sdk) throw new Error("카카오 SDK 를 사용할 수 없습니다.");
  if (!sdk.isInitialized()) sdk.init(KAKAO_JS_KEY);
  return sdk;
}
