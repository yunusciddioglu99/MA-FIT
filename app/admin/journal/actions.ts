"use server";

import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function deleteJournalEntryAsAdmin(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("id"));

  if (!id) return;

  const supabase = getSupabaseServerClient();
  await supabase.from("journal_entries").delete().eq("id", id).throwOnError();

  revalidatePath("/admin/journal");
}
