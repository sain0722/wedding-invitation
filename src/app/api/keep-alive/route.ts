import { getSupabase } from "@/lib/supabase";

/**
 * Supabase 무료 프로젝트는 7일 동안 사용이 없으면 일시정지됩니다.
 * Vercel 이 하루 한 번 이 주소를 불러(vercel.json 의 crons) 데이터베이스를 실제로 조회해,
 * 방문자가 없는 기간에도 프로젝트가 멈추지 않게 합니다.
 */
export async function GET() {
  const supabase = getSupabase();
  if (!supabase) return Response.json({ ok: true, supabase: "not configured" });

  const { error } = await supabase.from("guestbook").select("id").limit(1);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 503 });
  return Response.json({ ok: true, checkedAt: new Date().toISOString() });
}
