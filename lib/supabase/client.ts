import { createClient as createSupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

let _client: ReturnType<typeof createSupabaseClient> | null = null;

export function createClient() {
  if (!supabaseUrl || !supabaseAnonKey) {
    // Return a dummy client during SSR without env vars
    return createSupabaseClient("https://placeholder.supabase.co", "placeholder");
  }
  if (typeof window !== "undefined") {
    if (!_client) _client = createSupabaseClient(supabaseUrl, supabaseAnonKey);
    return _client;
  }
  return createSupabaseClient(supabaseUrl, supabaseAnonKey);
}

export function createServiceClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  if (!supabaseUrl || !serviceKey) {
    return createSupabaseClient("https://placeholder.supabase.co", "placeholder");
  }
  return createSupabaseClient(supabaseUrl, serviceKey);
}
