import type { InvitationConfig } from "./types";

/**
 * ─────────────────────────────────────────────────────────────
 *  청첩장의 모든 내용은 이 파일 하나에 있습니다.
 *  글자·날짜·사진 경로를 바꾸고 저장(커밋)하면 Vercel 이 자동으로 다시 배포합니다.
 *
 *  · 따옴표(" ") 안의 글자만 바꾸세요. 쉼표(,)와 괄호는 지우지 마세요.
 *  · 줄바꿈은 ["첫 줄", "둘째 줄"] 처럼 항목을 나눠서 표현합니다.
 *  · 사진은 public/images 폴더에 넣고 "/images/파일이름.jpg" 로 적습니다.
 *  · 지금 들어 있는 이름·날짜·장소·계좌는 모두 가상의 예시입니다.
 * ─────────────────────────────────────────────────────────────
 */
export const invitation: InvitationConfig = {
  // 섹션 켜기/끄기: 숨기고 싶은 섹션을 false 로 바꾸세요.
  sections: {
    intro: true, // 1. 인트로 (봉투 + 메인 사진)
    greeting: true, // 2. 인사말
    couple: true, // 3. 두 사람
    interview: true, // 4. 인터뷰
    calendar: true, // 5. 달력과 카운트다운
    gallery: true, // 6. 갤러리
    video: true, // 7. 영상 (아래 youtubeUrl 이 비어 있으면 자동으로 숨김)
    guestInfo: true, // 8. 하객 안내
    location: true, // 9. 오시는 길
    accounts: true, // 10. 마음 전하실 곳
    guestbook: true, // 11. 방명록
    rsvp: true, // 12. 참석 여부
    closing: true, // 13. 마무리
  },

  photos: {
    grayscale: true, // 컬러 사진을 넣어도 흑백으로 보입니다. 컬러로 보이려면 false
  },

  // 카카오톡·문자 미리보기
  meta: {
    title: "한상후 ♥ 윤지은 결혼합니다",
    description: "2027년 5월 22일 토요일 오후 1시 · 더 화이트 가든 3층 그랜드홀",
    image: "/images/og.jpg",
  },

  wedding: {
    date: "2027-05-22",
    time: "13:00",
    venue: "더 화이트 가든",
    hall: "3층 그랜드홀",
    address: "서울특별시 중구 세종대로 110",
    lat: 37.5663,
    lng: 126.9779,
  },

  groom: {
    name: "한상후",
    englishName: "Sanghu",
    relation: "아들",
    phone: "010-0000-0001",
    father: { name: "OOO", phone: "010-0000-0002" },
    mother: { name: "OOO", phone: "010-0000-0003" },
    photo: "/images/groom.jpg",
    intro: ["늘 같은 자리에서", "함께 웃는 사람"],
  },

  bride: {
    name: "윤지은",
    englishName: "Jieun",
    relation: "딸",
    phone: "010-0000-0004",
    father: { name: "OOO", phone: "010-0000-0005" },
    mother: { name: "OOO", phone: "010-0000-0006" },
    photo: "/images/bride.jpg",
    intro: ["작은 순간도", "소중히 담는 사람"],
  },

  intro: {
    envelopeTop: "A LETTER FOR YOU",
    envelopeBottom: "With love, always",
    autoOpenMs: 2400,
    headline: "Our forever begins",
    lines: ["WE ARE GETTING MARRIED", "JOIN US IN CELEBRATION"],
    photo: "/images/main.jpg",
  },

  greeting: {
    title: "Dear you,",
    // 문단 사이는 한 줄 띄워집니다.
    paragraphs: [
      ["서로 다른 계절을 지나온 두 사람이", "이제 같은 봄을 맞이하려 합니다."],
      [
        "기쁜 날, 소중한 분들을 모시고",
        "저희의 첫걸음을 함께하고 싶습니다.",
        "오셔서 따뜻한 마음으로 축복해 주세요.",
      ],
    ],
    signature: "With love, always",
    contactLabel: "연락하기",
  },

  couple: {
    title: "The two of us",
    groomLabel: "Groom",
    brideLabel: "Bride",
  },

  interview: {
    title: "Our story",
    items: [
      {
        question: "결혼을 결심하게 된 순간은?",
        groom: ["평범한 하루도 이 사람과 함께라면", "오래 기억하고 싶어졌어요."],
        bride: ["가장 나다운 모습으로 웃게 해 주는 사람.", "그 곁에서 매일을 함께하고 싶었어요."],
      },
      {
        question: "서로의 첫인상은 어땠나요?",
        groom: ["말수가 적은데 웃음이 많은 사람.", "자꾸 눈길이 갔어요."],
        bride: ["조금 서툴지만 다정한 사람.", "이야기를 끝까지 들어 주는 게 좋았어요."],
      },
      {
        question: "가장 기억에 남는 데이트는?",
        groom: ["비 오는 날 우산 하나로 걸었던 밤.", "아무것도 안 했는데 제일 좋았어요."],
        bride: ["처음 같이 떠난 바다 여행.", "해 지는 걸 말없이 오래 봤어요."],
      },
      {
        question: "서로에게 바라는 한 가지는?",
        groom: ["지금처럼 많이 웃어 주기.", "나머지는 제가 노력할게요."],
        bride: ["아프면 꼭 말해 주기.", "혼자 참지 않았으면 해요."],
      },
      {
        question: "어떤 부부가 되고 싶나요?",
        groom: ["서로의 하루를 궁금해하는 부부.", "오래도록 가장 친한 친구로."],
        bride: ["고맙다는 말을 아끼지 않는 부부.", "매일 조금씩 더 다정하게."],
      },
    ],
  },

  calendar: {
    coupleLabel: "상후 · 지은",
  },

  gallery: {
    title: "Our moments",
    caption: "With love",
    // 3의 배수(9장, 12장, 15장…)로 넣으면 격자가 깔끔합니다.
    photos: [
      { src: "/images/gallery-01.jpg", alt: "갤러리 사진 1" },
      { src: "/images/gallery-02.jpg", alt: "갤러리 사진 2" },
      { src: "/images/gallery-03.jpg", alt: "갤러리 사진 3" },
      { src: "/images/gallery-04.jpg", alt: "갤러리 사진 4" },
      { src: "/images/gallery-05.jpg", alt: "갤러리 사진 5" },
      { src: "/images/gallery-06.jpg", alt: "갤러리 사진 6" },
      { src: "/images/gallery-07.jpg", alt: "갤러리 사진 7" },
      { src: "/images/gallery-08.jpg", alt: "갤러리 사진 8" },
      { src: "/images/gallery-09.jpg", alt: "갤러리 사진 9" },
    ],
  },

  video: {
    title: "Our wedding film",
    youtubeUrl: "", // 예: "https://youtu.be/영상ID" — 비워 두면 영상 섹션이 숨겨집니다.
  },

  guestInfo: {
    title: "For our guests",
    // 탭은 자유롭게 추가·삭제할 수 있습니다. image 는 생략 가능합니다.
    tabs: [
      {
        label: "포토부스",
        title: "포토부스",
        image: "/images/guest-photobooth.jpg",
        text: ["로비에 포토부스가 준비되어 있습니다.", "두 사람에게 따뜻한 한 장을 남겨 주세요."],
      },
      {
        label: "식사 안내",
        title: "식사 안내",
        image: "/images/guest-meal.jpg",
        text: ["예식 후 2층 연회장에서 식사가 준비됩니다.", "식사 시간: 오후 1시 30분 ~ 3시 30분"],
      },
      {
        label: "주차 안내",
        title: "주차 안내",
        text: ["지하 주차장을 2시간 무료로 이용하실 수 있습니다.", "안내 데스크에서 주차 등록을 해 주세요."],
      },
    ],
  },

  location: {
    title: "Location",
    guides: [
      { label: "주차", text: ["건물 지하 1~3층 주차장 (2시간 무료)", "만차 시 인근 공영주차장을 이용해 주세요."] },
      { label: "지하철", text: ["1·2호선 시청역 5번 출구에서 도보 3분"] },
      { label: "버스", text: ["시청앞 정류장 하차", "간선 101, 150, 402 / 지선 7019, 7022"] },
    ],
  },

  accounts: {
    title: "With gratitude",
    message: ["함께해 주시는 마음에 감사드립니다."],
    groups: [
      {
        label: "신랑 측 계좌번호",
        accounts: [
          { role: "신랑", bank: "가나은행", number: "000-0000-0000-01", holder: "한상후" },
          { role: "신랑 아버지", bank: "가나은행", number: "000-0000-0000-02", holder: "OOO" },
          { role: "신랑 어머니", bank: "다라은행", number: "000-0000-0000-03", holder: "OOO" },
        ],
      },
      {
        label: "신부 측 계좌번호",
        accounts: [
          { role: "신부", bank: "다라은행", number: "000-0000-0000-04", holder: "윤지은" },
          { role: "신부 아버지", bank: "가나은행", number: "000-0000-0000-05", holder: "OOO" },
          { role: "신부 어머니", bank: "다라은행", number: "000-0000-0000-06", holder: "OOO" },
        ],
      },
    ],
  },

  guestbook: {
    title: "Love notes",
    hint: "봉투를 눌러 축하 편지를 확인해 주세요",
    envelopeTitle: "WEDDING LETTERS",
    envelopeSubtitle: "A little note, a lifetime of love.",
    envelopeFooter: "FOR THE NEWLYWEDS",
  },

  rsvp: {
    title: "Be our guest",
    message: ["더 좋은 준비를 위해 참석 여부를 전해 주세요.", "기쁜 마음으로 기다리고 있겠습니다."],
    buttonLabel: "참석 여부 전달",
    maxGuests: 6,
  },

  closing: {
    title: "With all our love",
    photo: "/images/closing.jpg",
    message: [
      "오늘의 마음을 오래 기억하며",
      "서로의 가장 좋은 편이 되어 살아가겠습니다.",
      "함께해 주셔서 감사합니다.",
    ],
    shareButtonLabel: "청첩장 보기",
  },
};
