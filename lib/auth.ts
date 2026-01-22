import { redirect } from "next/navigation";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export type Role = "student" | "admin";

export type Profile = {
  id: string;
  email: string;
  role: Role;
  created_at: string;
};

export async function getCurrentUserProfile(): Promise<Profile | null> {
  const supabase = getSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, role, created_at")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    console.error("Error loading profile", error.message);
    return null;
  }

  return data as Profile | null;
}

export async function requireAuth() {
  const profile = await getCurrentUserProfile();
  if (!profile) redirect("/login");
  return profile;
}

export async function requireAdmin() {
  const profile = await requireAuth();
  if (profile.role !== "admin") redirect("/dashboard");
  return profile;
}
