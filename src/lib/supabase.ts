import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, hasSupabase } from "./env";

let client: SupabaseClient | null = null;

/** 키가 없으면 null 을 돌려줍니다. (방명록·참석 여부가 비활성으로 표시됨) */
export function getSupabase(): SupabaseClient | null {
  if (!hasSupabase) return null;
  client ??= createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  created_at: string;
}
