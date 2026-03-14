import { createClient } from "@supabase/supabase-js";

type SupabaseServerResult =
  | { supabase: ReturnType<typeof createClient>; error: null }
  | { supabase: null; error: string };

export const getSupabaseServer = (): SupabaseServerResult => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseKey = supabaseServiceRoleKey ?? supabaseAnonKey;

  if (!supabaseUrl || !supabaseKey) {
    return {
      supabase: null,
      error:
        "Supabase environment variables missing. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (or SUPABASE_SERVICE_ROLE_KEY for server-only access).",
    };
  }

  return {
    supabase: createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: false },
    }),
    error: null,
  };
};

const supabaseResult = getSupabaseServer();

export const supabase =
  supabaseResult.supabase ??
  createClient("https://invalid.supabase.co", "invalid", {
    auth: { persistSession: false },
  });

export const supabaseConfigError = supabaseResult.error;
