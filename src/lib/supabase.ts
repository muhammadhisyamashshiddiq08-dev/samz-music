import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Null-safe: tetap jalan tanpa env (mode demo)
export const supabase =
  url && anon ? createClient(url, anon) : null;