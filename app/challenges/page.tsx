import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { acceptChallenge } from "./actions";

export default async function ChallengesPage() {
  const profile = await requireAuth();
  const supabase = getSupabaseServerClient();

  const { data: challenges } = await supabase
    .from("challenges")
    .select("id, title, description, duration_hours, created_at")
    .order("created_at", { ascending: false });

  const { data: accepted } = await supabase
    .from("accepted_challenges")
    .select("challenge_id")
    .eq("user_id", profile.id);

  const acceptedIds = new Set((accepted ?? []).map((row: any) => row.challenge_id));
  const visibleChallenges = (challenges ?? []).filter((ch: any) => !acceptedIds.has(ch.id));

  function getDurationLabel(hours: number | null): string {
    if (!hours) return "Onbekende duur";
    if (hours === 8) return "8 uur";
    if (hours === 24) return "24 uur";
    if (hours === 72) return "3 dagen";
    if (hours === 168) return "1 week";
    if (hours % 24 === 0) {
      const days = hours / 24;
      return `${days} dagen`;
    }
    return `${hours} uur`;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">Challenges</h2>
          <p className="text-sm text-slate-400">
            Hier zie je alle challenges die door de opleiding zijn aangemaakt. Kies er een paar uit om
            deze periode aan te werken.
          </p>
        </div>
        <Link
          href="/challenges/accepted"
          className="rounded-md border border-primary/60 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
        >
          Mijn challenges
        </Link>
      </div>

      {visibleChallenges && visibleChallenges.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleChallenges.map((challenge: any) => (
            <article key={challenge.id} className="card space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-semibold">{challenge.title}</h3>
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-wrap">
                {challenge.description}
              </p>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                <span>Tijdsduur: {getDurationLabel(challenge.duration_hours ?? null)}</span>
              </div>
              <form action={acceptChallenge} className="mt-1">
                <input type="hidden" name="challenge_id" value={challenge.id} />
                <button
                  type="submit"
                  className="w-full rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-slate-950 hover:bg-primary/90"
                >
                  Challenge accepteren
                </button>
              </form>
            </article>
          ))}
        </div>
      ) : (
        <div className="card text-sm text-slate-400">
          Er zijn nog geen challenges aangemaakt. Neem contact op met een docent of mentor als je dit
          niet verwacht.
        </div>
      )}
    </div>
  );
}
