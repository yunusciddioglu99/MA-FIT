"use server";

import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function createEntry(formData: FormData) {
  const profile = await requireAuth();
  const content = String(formData.get("content") || "").trim();

  if (!content) return;

  const supabase = getSupabaseServerClient();
  await supabase
    .from("journal_entries")
    .insert({ user_id: profile.id, content })
    .throwOnError();

  redirect("/journal");
}

export async function deleteEntry(formData: FormData) {
  const profile = await requireAuth();
  const id = Number(formData.get("id"));

  if (!id) return;

  const supabase = getSupabaseServerClient();
  await supabase
    .from("journal_entries")
    .delete()
    .eq("id", id)
    .eq("user_id", profile.id)
    .throwOnError();

  redirect("/journal");
}
