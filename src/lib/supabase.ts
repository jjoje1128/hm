import { createClient } from "@supabase/supabase-js";

// 브라우저에 노출돼도 되는 Publishable(anon) 키만 씁니다. 데이터 보호는 RLS가 맡아요.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = url && key ? createClient(url, key) : null;
