/** 방명록·참석 여부 폼에서 함께 쓰는 조각 */

export const fieldClass =
  "block w-full border border-line bg-white/70 px-3.5 py-3 text-[14.5px] font-normal placeholder:text-ink-faint focus:border-ink focus:outline-none";

/** Supabase 키가 없을 때 보이는 안내 */
export function SetupNotice({ what }: { what: string }) {
  return (
    <p role="note" className="mb-5 border border-dashed border-ink/30 bg-paper-deep/60 px-4 py-3 text-center text-[12.5px] leading-[1.7] text-ink-soft">
      {what} 기능은 아직 준비 중입니다.
      <br />
      (Supabase 키를 설정하면 사용할 수 있습니다)
    </p>
  );
}
