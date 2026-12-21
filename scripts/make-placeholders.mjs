// 임시 이미지(플레이스홀더)를 만드는 스크립트입니다.  실행: npm run placeholders
// 실제 사진을 받으면 public/images 의 같은 이름 파일을 덮어쓰면 됩니다.
// 일부러 컬러로 만들어, 화면에서 흑백 처리가 되는지 확인할 수 있게 했습니다.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

const PALETTES = [
  ["#e9d9c8", "#b98f73", "#5b4636"],
  ["#d5dfe6", "#7f9bb0", "#2f4354"],
  ["#e6dcd9", "#b58c92", "#4f3340"],
  ["#dfe5d6", "#8fa37f", "#38472f"],
  ["#ece3cf", "#c2a86b", "#5a4a22"],
  ["#dcd8e8", "#9188b3", "#3a3355"],
];

/** 사람 실루엣 (머리 + 어깨) */
function figure(cx, baseY, scale, color) {
  const head = 46 * scale;
  const shoulder = 120 * scale;
  const headY = baseY - 330 * scale;
  return `
    <circle cx="${cx}" cy="${headY}" r="${head}" fill="${color}"/>
    <path d="M${cx - shoulder} ${baseY} C${cx - shoulder} ${baseY - 250 * scale} ${cx - 50 * scale} ${headY + 62 * scale} ${cx} ${headY + 62 * scale}
             C${cx + 50 * scale} ${headY + 62 * scale} ${cx + shoulder} ${baseY - 250 * scale} ${cx + shoulder} ${baseY} Z" fill="${color}"/>`;
}

function svg({ w, h, palette, label, people }) {
  const [light, mid, dark] = palette;
  const s = Math.min(w, h) / 800;
  const baseY = h + 10;
  let figures = "";
  if (people === 2) {
    figures = figure(w * 0.38, baseY, s * 1.25, dark) + figure(w * 0.63, baseY, s * 1.1, mid);
  } else if (people === 1) {
    figures = figure(w * 0.5, baseY, s * 1.35, dark);
  }
  const font = Math.round(Math.min(w, h) * 0.035);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${light}"/><stop offset="1" stop-color="${mid}"/>
      </linearGradient>
      <radialGradient id="sun" cx="0.72" cy="0.22" r="0.55">
        <stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#bg)"/>
    <rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${figures}
    <text x="${w / 2}" y="${h * 0.09}" text-anchor="middle" font-family="sans-serif" font-size="${font}" letter-spacing="${font * 0.25}" fill="${dark}" fill-opacity="0.7">${label}</text>
  </svg>`;
}

const jobs = [
  { file: "main.jpg", w: 1200, h: 1600, label: "MAIN PHOTO 3:4", people: 2, palette: PALETTES[0] },
  { file: "groom.jpg", w: 800, h: 800, label: "GROOM 1:1", people: 1, palette: PALETTES[1] },
  { file: "bride.jpg", w: 800, h: 800, label: "BRIDE 1:1", people: 1, palette: PALETTES[2] },
  { file: "closing.jpg", w: 1000, h: 1500, label: "CLOSING 2:3", people: 2, palette: PALETTES[3] },
  { file: "guest-photobooth.jpg", w: 1200, h: 900, label: "GUEST INFO 4:3", people: 0, palette: PALETTES[4] },
  { file: "guest-meal.jpg", w: 1200, h: 900, label: "GUEST INFO 4:3", people: 0, palette: PALETTES[5] },
  { file: "og.jpg", w: 1200, h: 630, label: "SHARE PREVIEW 1200x630", people: 2, palette: ["#eeeeec", "#bdbdb9", "#55554f"] },
  ...Array.from({ length: 9 }, (_, i) => {
    const landscape = i % 4 === 3;
    return {
      file: `gallery-${String(i + 1).padStart(2, "0")}.jpg`,
      w: landscape ? 1600 : 1200,
      h: landscape ? 1200 : 1600,
      label: `GALLERY ${String(i + 1).padStart(2, "0")}`,
      people: i % 3 === 2 ? 1 : 2,
      palette: PALETTES[i % PALETTES.length],
    };
  }),
];

await mkdir(OUT, { recursive: true });
for (const job of jobs) {
  await sharp(Buffer.from(svg(job))).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(OUT, job.file));
  console.log("made", job.file);
}
