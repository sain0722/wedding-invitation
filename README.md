# 모바일 청첩장

흰 종이 질감 · 흑백 사진 · 영문 필기체 제목으로 구성한 모바일 청첩장입니다.
Next.js(App Router) + TypeScript + Tailwind CSS, Vercel 배포 기준입니다.

> 지금 들어 있는 이름·날짜·장소·계좌·사진은 모두 **가상의 예시**입니다.

## 내용 고치기 (코드를 몰라도 됩니다)

모든 내용은 **`src/config/invitation.ts` 파일 하나**에 있습니다.

1. GitHub 에서 `src/config/invitation.ts` 를 열고 연필(✏️) 버튼을 누릅니다.
2. 따옴표 `" "` 안의 글자만 바꿉니다. 쉼표 `,` 와 괄호는 지우지 마세요.
3. **Commit changes** 를 누르면 Vercel 이 1~2분 안에 자동으로 다시 배포합니다.

| 하고 싶은 일 | 고칠 곳 (`invitation.ts`) |
| --- | --- |
| 섹션 숨기기 / 다시 보이기 | `sections` 의 `true` ↔ `false` |
| 이름 · 부모님 · 연락처 | `groom`, `bride` |
| 날짜 · 시간 · 장소 · 지도 위치 | `wedding` (달력 · 카운트다운 · 영문 날짜는 자동 계산) |
| 인사말 | `greeting.paragraphs` |
| 인터뷰 질문과 답 (최대 5개) | `interview.items` |
| 갤러리 사진 추가 / 삭제 | `gallery.photos` |
| 영상 넣기 | `video.youtubeUrl` (비우면 숨김) |
| 하객 안내 탭 | `guestInfo.tabs` |
| 교통 안내 | `location.guides` |
| 계좌 | `accounts.groups` |
| 카카오톡 · 문자 미리보기 | `meta` |
| 사진을 컬러로 | `photos.grayscale: false` |

줄바꿈은 `["첫 줄", "둘째 줄"]` 처럼 항목을 나눠 표현합니다.
故 표기는 `father: { name: "홍길동", deceased: true }` 처럼 적습니다.

### 사진 바꾸기

`public/images` 폴더에 **같은 파일 이름으로 덮어쓰면** 설정을 고칠 필요가 없습니다.
(GitHub: 폴더 열기 → Add file → Upload files)

| 파일 | 용도 | 권장 규격 | 장수 |
| --- | --- | --- | --- |
| `main.jpg` | 인트로 메인 사진 | 세로 3:4, 1200×1600 이상 | 1 |
| `groom.jpg`, `bride.jpg` | 프로필(액자) | 정사각 1:1, 800×800 이상 | 각 1 |
| `gallery-01.jpg` … | 갤러리 | 긴 변 1600px 안팎, 세로·가로 모두 가능 (목록에서는 정사각으로 잘려 보임) | 9장 (3의 배수 권장, 9~18장) |
| `guest-photobooth.jpg`, `guest-meal.jpg` | 하객 안내 탭 | 가로 4:3, 1200×900 | 탭마다 0~1 |
| `closing.jpg` | 마무리 사진 | 세로 2:3, 1000×1500 이상 | 1 |
| `og.jpg` | 카카오톡 · 문자 미리보기 | 가로 1200×630 | 1 |

- JPG 권장, 한 장당 1MB 이하면 충분합니다. 배포할 때 화면 크기별 WebP 로 자동 변환됩니다.
- 컬러 사진을 넣어도 화면에서는 흑백으로 보입니다. 단, **`og.jpg` 는 메신저가 직접 읽으므로 흑백 처리가 되지 않습니다.** 흑백으로 보이고 싶으면 흑백으로 저장해서 넣어 주세요.
- 인물이 가운데에 오도록 찍힌 사진이 잘림에 유리합니다.

### Claude 에게 부탁하기

이 저장소를 연 Claude Code 세션에서 평소 말투로 요청하면 됩니다. 예:

- "예식 시간을 오후 2시로 바꿔 줘"
- "인터뷰 세 번째 질문을 ○○로 바꾸고 답도 고쳐 줘"
- "영상 섹션 숨기고, 버스 안내에 셔틀버스 문단 추가해 줘"
- "방금 올린 사진 12장으로 갤러리 바꿔 줘"

Claude 가 알아야 할 구조와 규칙은 `CLAUDE.md` 에 정리되어 있습니다.

## 준비해야 할 키

모두 **브라우저에 공개되는 키**입니다. 배포에 쓰이는 값은 저장소의 **`.env.production`** 에 적혀 있어 Vercel 에서 따로 설정할 필요가 없습니다
(Vercel 의 Environment Variables 에 같은 이름을 넣으면 그 값이 우선합니다). 내 컴퓨터에서만 다른 값을 쓰려면 `.env.local` 을 만드세요.
`.env.production` 에는 공개용 값만 적습니다. Supabase 의 secret / service_role 키와 DB 비밀번호는 절대 넣지 마세요.
키가 없어도 사이트는 동작하며, 해당 기능만 안내 문구와 함께 꺼진 상태로 보입니다.

| 환경 변수 | 용도 | 없을 때 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 배포 주소 (미리보기 이미지 절대 경로) | Vercel 기본 주소 사용 |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` | 방명록 · 참석 여부 | 두 기능이 "준비 중"으로 비활성 |
| `NEXT_PUBLIC_KAKAO_JS_KEY` | 카카오 지도 · 카카오톡 공유 | 지도 대신 주소 + 지도 앱 버튼, 공유는 휴대폰 기본 공유 창 |

### Supabase (방명록 · 참석 여부)

1. <https://supabase.com> 에서 프로젝트를 만듭니다 (무료 요금제로 충분, 지역은 Seoul 권장).
2. SQL Editor 에 [`supabase/schema.sql`](supabase/schema.sql) 전체를 붙여 넣고 **Run**.
3. Project Settings → API 에서 **Project URL** 과 **anon(public) 키**를 복사해 환경 변수에 넣습니다.
   `service_role` 키는 절대 넣지 마세요.
4. 답변은 대시보드 Table Editor 의 `rsvp`, `guestbook` 에서 봅니다. 집계 쿼리와 방명록 글 숨기는 방법은 SQL 파일 끝에 있습니다.

보안 규칙(RLS): 방문자는 방명록을 읽고 쓸 수만 있고(수정 · 삭제 불가), 참석 여부는 보내기만 할 수 있어 다른 사람의 답변을 볼 수 없습니다.

### 카카오 (지도 · 카카오톡 공유)

1. <https://developers.kakao.com> → 내 애플리케이션 → 애플리케이션 추가.
2. 앱 키의 **JavaScript 키**를 `NEXT_PUBLIC_KAKAO_JS_KEY` 에 넣습니다.
3. 앱 설정의 플랫폼(Web)에 **배포 주소**(예: `https://내주소.vercel.app`)를 등록합니다. 로컬에서 보려면 `http://localhost:3000` 도 추가합니다.
4. 제품 설정에서 **카카오맵** 사용을 켭니다. (꺼져 있으면 지도가 뜨지 않고 주소 화면으로 대체됩니다)

지도 위치는 `invitation.ts` 의 `wedding.lat`, `wedding.lng` 입니다. 카카오맵에서 장소를 찾아 좌표를 확인해 넣으세요.

## 무료 요금제로 계속 유지하기

Vercel(Hobby)과 Supabase(Free) 무료 요금제만으로 운영하도록 맞춰 두었습니다.

| 걱정되는 점 | 실제 정책 | 이 저장소의 대비 |
| --- | --- | --- |
| Vercel 이 기간이 지나면 만료되나? | 아니요. 무료 프로젝트와 `*.vercel.app` 주소는 기간 제한이 없습니다. | 따로 할 일 없음 |
| Vercel 이미지 변환 무료 한도(월 5,000건)를 넘으면 사진이 깨진다 | 한도를 넘으면 새 변환이 실패합니다. | 사진을 **배포할 때 미리 변환**해 일반 파일로 제공하므로 이 한도를 전혀 쓰지 않습니다 (`scripts/optimize-images.mjs`). |
| Supabase 무료 프로젝트는 7일간 사용이 없으면 일시정지된다 | 맞습니다. 정지되면 방명록 · 참석 여부가 멈춥니다. | Vercel 이 **하루 한 번** `/api/keep-alive` 를 불러 DB 를 조회합니다 (`vercel.json`). 방문자가 없어도 사용 기록이 남습니다. |

알아 둘 점:

- 자동 조회는 **Vercel 에 Supabase 환경 변수를 넣고 배포한 뒤부터** 동작합니다. 그 전에 Supabase 프로젝트만 만들어 두고 7일 넘게 방치하면 정지될 수 있습니다.
- 그래도 정지되었다면(Supabase 가 메일로 알려 줍니다) 대시보드에서 **Restore project** 를 누르면 데이터 그대로 복구됩니다. 청첩장 자체는 정지 중에도 정상적으로 보이고 방명록 · 참석 여부만 잠시 멈춥니다.
- Supabase 무료 계정은 동시에 켜 둘 수 있는 프로젝트가 2개입니다.
- Vercel 무료 요금제는 개인 · 비상업 용도 전용이며 월 전송량 100GB 입니다. 청첩장 용도로는 충분합니다.
- 자동 조회가 잘 되는지는 Vercel 프로젝트의 Settings → Cron Jobs 또는 `https://내주소/api/keep-alive` 를 열어 `"ok":true` 가 나오는지로 확인합니다.

## 개발

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm run placeholders # 임시 이미지 다시 만들기
npm run images       # 크기별 사진 다시 만들기 (dev · build 때 자동 실행)
```

## Vercel 배포

1. <https://vercel.com> 에서 이 GitHub 저장소를 Import (설정은 기본값 그대로).
2. 위 환경 변수를 넣고 Deploy.
3. 이후에는 기본 브랜치에 커밋될 때마다 자동으로 다시 배포됩니다.

카카오톡은 미리보기를 한동안 저장해 둡니다. `meta` 나 `og.jpg` 를 바꿨는데 예전 미리보기가 보이면
카카오 개발자 사이트의 **공유 디버거(캐시 초기화)** 를 사용하세요.

## 구조

```
src/config/invitation.ts   모든 내용 (여기만 고치면 됩니다)
src/config/types.ts        설정 항목 설명
src/app/                   페이지 · 메타데이터 · 전역 스타일(색, 종이 질감, 봉투 애니메이션)
src/components/sections/   섹션별 화면
src/components/ui/         공통 부품 (사진, 접이식, 아래에서 올라오는 창, 장식)
public/images/             사진 (원본)
scripts/optimize-images.mjs  배포할 때 크기별 사진 생성 → public/_img (커밋하지 않음)
src/app/api/keep-alive/    Supabase 일시정지 방지용 주소 (vercel.json 이 하루 한 번 호출)
supabase/schema.sql        테이블 · RLS 정책
```

폰트는 Pinyon Script(영문 필기체) · Cormorant Garamond(영문) · Noto Sans KR(한글)이며 모두 SIL Open Font License 입니다.
장식(잎사귀 가지, 봉투)과 임시 이미지는 이 저장소에서 코드로 직접 그린 것입니다.
