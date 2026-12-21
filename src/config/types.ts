/** 청첩장 설정 파일(invitation.ts)의 형태. 내용은 invitation.ts 에서만 고치면 됩니다. */

export type SectionId =
  | "intro"
  | "greeting"
  | "couple"
  | "interview"
  | "calendar"
  | "gallery"
  | "video"
  | "guestInfo"
  | "location"
  | "accounts"
  | "guestbook"
  | "rsvp"
  | "closing";

export interface Parent {
  name: string;
  /** 전화번호. 비우면 연락하기 목록에 나오지 않습니다. */
  phone?: string;
  /** true 면 이름 앞에 故 를 붙입니다. */
  deceased?: boolean;
}

export interface Person {
  /** 한글 이름 (성 포함) */
  name: string;
  /** 영문 이름 (인트로·마무리의 필기체 표기) */
  englishName: string;
  /** 부모님 이름 뒤에 붙는 호칭. 예: 아들, 장남, 딸, 차녀 */
  relation: string;
  phone?: string;
  father?: Parent;
  mother?: Parent;
  /** 프로필 사진 경로 (public 폴더 기준) */
  photo: string;
  /** 한 줄 소개. 줄바꿈은 배열 항목으로 나눕니다. */
  intro: string[];
}

export interface Account {
  /** 관계 표기. 예: 신랑, 신랑 아버지 */
  role: string;
  bank: string;
  number: string;
  holder: string;
}

export interface InvitationConfig {
  /** 섹션 켜기(true) / 끄기(false) */
  sections: Record<SectionId, boolean>;

  photos: {
    /** true 면 컬러 사진도 흑백으로 보여 줍니다. */
    grayscale: boolean;
  };

  /** 카카오톡·문자로 링크를 보낼 때 보이는 미리보기 */
  meta: {
    title: string;
    description: string;
    /** 1200x630 권장 (public 폴더 기준 경로) */
    image: string;
  };

  wedding: {
    /** 예식 날짜 YYYY-MM-DD (한국 시간) */
    date: string;
    /** 예식 시각 HH:mm (24시간제, 한국 시간) */
    time: string;
    venue: string;
    hall: string;
    address: string;
    /** 지도 좌표 (위도, 경도) */
    lat: number;
    lng: number;
  };

  groom: Person;
  bride: Person;

  intro: {
    /** 봉투 겉면 */
    envelopeTop: string;
    envelopeBottom: string;
    /** 봉투가 자동으로 열리기까지 걸리는 시간(ms). 0 이면 눌러야 열립니다. */
    autoOpenMs: number;
    /** 사진 위 필기체 문구 */
    headline: string;
    /** 이름 아래 영문 문구 */
    lines: string[];
    photo: string;
  };

  greeting: {
    title: string;
    paragraphs: string[][];
    signature: string;
    contactLabel: string;
  };

  couple: {
    title: string;
    groomLabel: string;
    brideLabel: string;
  };

  interview: {
    title: string;
    /** 최대 5개까지 표시됩니다. */
    items: { question: string; groom: string[]; bride: string[] }[];
  };

  calendar: {
    /** 카운트다운 아래 문구에 쓰는 호칭. 예: "상후 · 지은" */
    coupleLabel: string;
  };

  gallery: {
    title: string;
    caption: string;
    photos: { src: string; alt: string }[];
  };

  video: {
    title: string;
    /** 유튜브 주소. 비워 두면 섹션이 숨겨집니다. */
    youtubeUrl: string;
  };

  guestInfo: {
    title: string;
    tabs: { label: string; title: string; image?: string; text: string[] }[];
  };

  location: {
    title: string;
    /** 접이식 교통 안내 */
    guides: { label: string; text: string[] }[];
  };

  accounts: {
    title: string;
    message: string[];
    groups: { label: string; accounts: Account[] }[];
  };

  guestbook: {
    title: string;
    hint: string;
    envelopeTitle: string;
    envelopeSubtitle: string;
    envelopeFooter: string;
  };

  rsvp: {
    title: string;
    message: string[];
    buttonLabel: string;
    /** 선택할 수 있는 최대 인원 */
    maxGuests: number;
  };

  closing: {
    title: string;
    photo: string;
    message: string[];
    /** 카카오톡 공유 카드의 버튼 글자 */
    shareButtonLabel: string;
  };
}
