"use server";

import { revalidatePath } from "next/cache";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";

export async function createQuote(formData: FormData) {
  await requireAdmin();
  const text = String(formData.get("text") || "").trim();

  if (!text) return;

  const supabase = getSupabaseServerClient();
  await supabase.from("quotes").insert({ text }).throwOnError();
  revalidatePath("/admin/content");
}

export async function updateQuote(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));
  const text = String(formData.get("text") || "").trim();

  if (!id || !text) return;

  const supabase = getSupabaseServerClient();
  await supabase.from("quotes").update({ text }).eq("id", id).throwOnError();

  revalidatePath("/admin/quotes");
}

export async function deleteQuote(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));

  if (!id) return;

  const supabase = getSupabaseServerClient();
  await supabase.from("quotes").delete().eq("id", id).throwOnError();

  revalidatePath("/admin/quotes");
}
