// public/images 의 사진을 화면 크기별 WebP 로 미리 만들어 public/_img 에 넣습니다.
// 빌드할 때 자동으로 실행됩니다 (npm run build / npm run dev).
// 배포 서비스의 "이미지 변환" 무료 한도를 전혀 쓰지 않기 위해, 변환을 빌드 시점에 끝내 둡니다.
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "public", "images");
const OUT = path.join(ROOT, "public", "_img");
const WIDTHS = JSON.parse(await readFile(path.join(ROOT, "image-widths.json"), "utf8"));

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(jpe?g|png|webp)$/i.test(entry.name)) yield full;
  }
}

const mtime = async (file) => (await stat(file).catch(() => null))?.mtimeMs ?? 0;

let made = 0;
let kept = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(/\.[^.]+$/, "");
  const sourceTime = await mtime(file);
  for (const width of WIDTHS) {
    const target = path.join(OUT, `${rel}-${width}.webp`);
    if ((await mtime(target)) > sourceTime) {
      kept++;
      continue;
    }
    await mkdir(path.dirname(target), { recursive: true });
    // rotate(): 휴대폰 사진의 회전 정보를 반영. 원본보다 크게 늘리지는 않습니다.
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
    made++;
  }
}
console.log(`images: ${made} made, ${kept} up to date`);
