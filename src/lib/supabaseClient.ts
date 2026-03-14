import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type SupabaseClientResult = {
  supabase: SupabaseClient | null;
  error: string | null;
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const result: SupabaseClientResult =
  supabaseUrl && supabaseKey
    ? { supabase: createClient(supabaseUrl, supabaseKey), error: null }
    : {
        supabase: null,
        error:
          "Supabase environment variables are missing. Using mock database fallback.",
      };

export const supabase = result.supabase;
export const supabaseConfigError = result.error;
