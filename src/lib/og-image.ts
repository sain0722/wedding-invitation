import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";

/**
 * 미리보기 이미지 주소 뒤에 파일 내용으로 만든 꼬리표(?v=...)를 붙입니다.
 * 카카오톡 등은 같은 주소의 그림을 오래 저장해 두므로, 사진을 바꾸면 주소도 달라지게 해서
 * 예전 그림이 계속 보이는 일을 막습니다. (서버·빌드에서만 사용)
 */
export function versionedImage(publicPath: string): string {
  try {
    const file = readFileSync(path.join(process.cwd(), "public", publicPath));
    return `${publicPath}?v=${createHash("sha1").update(file).digest("hex").slice(0, 10)}`;
  } catch {
    return publicPath;
  }
}
