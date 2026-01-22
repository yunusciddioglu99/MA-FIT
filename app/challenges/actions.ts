"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export async function acceptChallenge(formData: FormData) {
  const profile = await requireAuth();
  const challengeId = Number(formData.get("challenge_id"));

  if (!challengeId) return;

  const supabase = getSupabaseServerClient();

  const { data: challenge } = await supabase
    .from("challenges")
    .select("id, duration_hours")
    .eq("id", challengeId)
    .maybeSingle();

  if (!challenge || !challenge.duration_hours) return;

  const now = new Date();
  const expiresAt = new Date(now.getTime() + challenge.duration_hours * 60 * 60 * 1000);

  // Verwijder eventuele oude acceptatie en maak een nieuwe met verse eindtijd
  await supabase
    .from("accepted_challenges")
    .delete()
    .eq("user_id", profile.id)
    .eq("challenge_id", challenge.id);

  await supabase
    .from("accepted_challenges")
    .insert({
      user_id: profile.id,
      challenge_id: challenge.id,
      accepted_at: now.toISOString(),
      expires_at: expiresAt.toISOString(),
    })
    .throwOnError();

  revalidatePath("/challenges");
  revalidatePath("/challenges/accepted");
}
