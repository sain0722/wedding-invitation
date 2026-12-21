/** 예식 날짜 계산. 보는 사람의 시간대와 상관없이 한국 시간 기준으로 표시합니다. */

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WEEKDAYS_KR = ["일", "월", "화", "수", "목", "금", "토"];

export interface WeddingDate {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
  /** 예식 시각 (UTC 밀리초) */
  timestamp: number;
  monthName: string;
  weekdayName: string;
  /** May 22, 2027 */
  englishDate: string;
  /** 1:00 PM */
  englishTime: string;
  /** 2027년 5월 22일 토요일 오후 1시 */
  korean: string;
  /** 달력 칸. 빈 칸은 null */
  cells: (number | null)[];
}

export function parseWeddingDate(date: string, time: string): WeddingDate {
  const [year, month, day] = date.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  if (![year, month, day, hour, minute].every(Number.isFinite)) {
    throw new Error(`설정 파일의 날짜/시간 형식이 잘못되었습니다: "${date}" "${time}" (예: "2027-05-22", "13:00")`);
  }

  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  const timestamp = Date.UTC(year, month - 1, day, hour - 9, minute);
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  const ampm = hour < 12 ? "AM" : "PM";
  const ampmKr = hour < 12 ? "오전" : "오후";
  const minuteKr = minute ? ` ${minute}분` : "";

  return {
    year,
    month,
    day,
    hour,
    minute,
    weekday,
    timestamp,
    monthName: MONTHS[month - 1],
    weekdayName: WEEKDAYS[weekday],
    englishDate: `${MONTHS[month - 1]} ${day}, ${year}`,
    englishTime: `${hour12}:${String(minute).padStart(2, "0")} ${ampm}`,
    korean: `${year}년 ${month}월 ${day}일 ${WEEKDAYS_KR[weekday]}요일 ${ampmKr} ${hour12}시${minuteKr}`,
    cells,
  };
}
