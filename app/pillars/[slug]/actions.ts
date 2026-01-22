"use server";

import { redirect } from "next/navigation";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const ALLOWED_MOODS = ["happy", "neutral", "sad"] as const;
export type Mood = (typeof ALLOWED_MOODS)[number];

export async function submitCheckIn(formData: FormData) {
  const profile = await requireAuth();
  const pillarSlug = String(formData.get("pillar_slug") || "").trim();
  const mood = String(formData.get("mood") || "");

  if (!pillarSlug || !ALLOWED_MOODS.includes(mood as Mood)) {
    return;
  }

  const supabase = getSupabaseServerClient();

  await supabase
    .from("check_ins")
    .insert({
      user_id: profile.id,
      pillar_slug: pillarSlug,
      mood,
    })
    .throwOnError();

  redirect(`/pillars/${pillarSlug}?checked=1`);
}
