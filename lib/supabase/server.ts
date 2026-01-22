import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseServerClient(): SupabaseClient {
  const cookieStore = cookies();
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  }

  // Pattern from Supabase SSR docs
  return createServerClient(url, anonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
      set(name: string, value: string, options: any) {
        // In Next.js 14 mogen cookies alleen in Server Actions / Route Handlers
        // aangepast worden. Als deze helper per ongeluk in een context wordt
        // gebruikt waar dat niet mag, vangen we de fout af zodat de app niet crasht.
        try {
          cookieStore.set({ name, value, ...options });
        } catch {
          // ignore if cookies cannot be modified in this context
        }
      },
      remove(name: string, options: any) {
        try {
          cookieStore.set({ name, value: "", ...options, maxAge: 0 });
        } catch {
          // ignore if cookies cannot be modified in this context
        }
      },
    },
  });
}
