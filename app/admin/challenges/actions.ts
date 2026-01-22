"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";

export async function createChallenge(formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const durationHours = Number(formData.get("duration_hours"));

  if (!title || !description || !durationHours) return;

  const supabase = getSupabaseServerClient();
  await supabase
    .from("challenges")
    .insert({ title, description, duration_hours: durationHours })
    .throwOnError();

  revalidatePath("/admin/content");
}

export async function updateChallenge(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const durationHours = Number(formData.get("duration_hours"));

  if (!id || !title || !description || !durationHours) return;

  const supabase = getSupabaseServerClient();
  await supabase
    .from("challenges")
    .update({ title, description, duration_hours: durationHours })
    .eq("id", id)
    .throwOnError();

  revalidatePath("/admin/content");
}

export async function deleteChallenge(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));

  if (!id) return;

  const supabase = getSupabaseServerClient();
  await supabase.from("challenges").delete().eq("id", id).throwOnError();

  revalidatePath("/admin/challenges");
}
