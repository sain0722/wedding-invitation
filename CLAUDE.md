# 모바일 청첩장 — 작업 안내

@AGENTS.md

저장소 주인은 개발자가 아닐 수 있습니다. 요청은 대개 "문구 바꿔 줘", "사진 교체해 줘", "섹션 숨겨 줘" 같은 작은 수정입니다. 한국어로 답하고, 무엇을 바꿨는지 짧게 알려 주세요.

## 가장 중요한 규칙

- **내용은 `src/config/invitation.ts` 에만** 둡니다. 이름·날짜·문구·계좌·사진 경로를 컴포넌트에 하드코딩하지 마세요. 새 항목이 필요하면 `src/config/types.ts` 에 타입을 추가하고 설정에서 읽습니다.
- 섹션 켜기/끄기는 `invitation.sections`, 순서는 `src/app/page.tsx` 의 `SECTIONS` 배열입니다.
- 날짜 관련 표시(달력, 카운트다운, 영문·한글 날짜)는 `wedding.date` / `wedding.time` 에서 `src/lib/date.ts` 가 계산합니다. 따로 적지 마세요.
- 비밀값을 커밋하지 않습니다. 배포용 공개 값(사이트 주소, Supabase URL·publishable 키, 카카오 JavaScript 키)은 커밋되는 `.env.production` 에 있습니다. 여기에 secret / service_role 키나 DB 비밀번호를 넣지 마세요. 새 환경 변수는 `.env.example` 에도 이름을 추가합니다.
- 참고한 상용 템플릿의 이미지·폰트·장식·캡처를 저장소에 넣지 않습니다. 장식은 `src/components/ui/Ornament.tsx` 에서 코드로 그립니다.

## 자주 오는 요청과 고칠 곳

| 요청 | 위치 |
| --- | --- |
| 문구·이름·날짜·장소·계좌·탭 내용 | `src/config/invitation.ts` |
| 사진 교체 | `public/images/` 같은 이름으로 덮어쓰기. 새 이름이면 설정의 경로도 수정 |
| 색·종이 질감·등장 효과·봉투 애니메이션 | `src/app/globals.css` (`@theme` 의 색 변수, `.paper`, `.reveal`, `.envelope*`) |
| 폰트 | `src/app/layout.tsx` (next/font/google) + `globals.css` 의 `--font-*` |
| 섹션 모양 | `src/components/sections/<섹션>.tsx` |
| 방명록·참석 여부 항목 | 해당 섹션 + `supabase/schema.sql` (열 권한 `grant` 도 함께 수정) |

## 구조 메모

- 화면 폭은 `max-w-[430px]` 가운데 정렬. 360~430px 에서 가로 스크롤이 생기면 안 됩니다.
- 사진은 반드시 `components/ui/Photo.tsx` 로 그립니다 (next/image + `photos.grayscale` 흑백 처리).
- 이미지 최적화는 Vercel 변환 기능이 아니라 **빌드 시 사전 생성**입니다: `scripts/optimize-images.mjs` 가 `public/images` → `public/_img/<이름>-<너비>.webp` 를 만들고 `src/lib/image-loader.ts` 가 그 주소를 돌려줍니다. 너비 목록은 `image-widths.json` 한 곳. 무료 한도 초과로 사진이 깨지지 않게 하려는 것이니 기본 로더로 되돌리지 마세요.
- `vercel.json` 의 cron 이 하루 한 번 `/api/keep-alive` 를 불러 Supabase 무료 프로젝트의 7일 미사용 일시정지를 막습니다. 지우지 마세요. Hobby 요금제는 cron 을 하루 1회까지만 허용합니다.
- 화면을 덮는 창(`Sheet`, 갤러리 크게 보기)은 `createPortal` 로 body 에 그립니다. `Reveal` 안쪽은 transform 때문에 `position: fixed` 가 어긋납니다.
- 현재 시각을 쓰는 화면(`Countdown`)은 서버에서 빈 값으로 그리고 브라우저에서 채웁니다 (`useSyncExternalStore`).
- Supabase 키가 없으면 `hasSupabase` 가 false → 방명록·참석 폼이 안내와 함께 비활성. 카카오 키가 없으면 `hasKakao` 가 false → 지도 대신 주소, 공유는 기본 공유 창.

## 수정 후 확인

```bash
npm run lint && npm run typecheck && npm run build
```

화면이 바뀌는 수정이면 `npm run build && npm start` 후 Playwright 로 360px·390px 폭에서 스크린샷을 찍어
해당 섹션과 가로 스크롤 여부(`document.documentElement.scrollWidth === clientWidth`)를 확인합니다.
인트로 봉투가 화면을 덮고 있으므로 3초쯤 기다린 뒤 스크롤하세요.
