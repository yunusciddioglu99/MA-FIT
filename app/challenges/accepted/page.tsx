import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export default async function AcceptedChallengesPage() {
  const profile = await requireAuth();
  const supabase = getSupabaseServerClient();

  const { data } = await supabase
    .from("accepted_challenges")
    .select(
      "id, challenge_id, accepted_at, expires_at, challenges(title, description, duration_hours)"
    )
    .eq("user_id", profile.id)
    .order("accepted_at", { ascending: false });

  const now = new Date();

  const rows = (data ?? []).map((row: any) => {
    const acceptedAt = new Date(row.accepted_at);
    const expiresAt = row.expires_at ? new Date(row.expires_at) : null;
    const isExpired = expiresAt ? expiresAt.getTime() <= now.getTime() : false;

    return {
      ...row,
      acceptedAt,
      expiresAt,
      isExpired,
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight">Mijn challenges</h2>
          <p className="text-sm text-slate-400">
            Overzicht van de challenges die je hebt geaccepteerd. Je ziet hier ook wanneer ze
            verlopen.
          </p>
        </div>
        <Link
          href="/challenges"
          className="rounded-md border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-900"
        >
          Terug naar challenges
        </Link>
      </div>

      {rows.length > 0 ? (
        <div className="space-y-3">
          {rows.map((row) => (
            <article
              key={row.id}
              className="card space-y-2 border border-slate-800 bg-slate-900/70"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-slate-50">
                  {row.challenges?.title ?? "Onbekende challenge"}
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    row.isExpired
                      ? "bg-red-900/40 text-red-300 border border-red-500/50"
                      : "bg-emerald-900/30 text-emerald-300 border border-emerald-500/40"
                  }`}
                >
                  {row.isExpired ? "Verlopen" : "Actief"}
                </span>
              </div>
              <p className="text-xs text-slate-300 whitespace-pre-wrap">
                {row.challenges?.description}
              </p>
              <div className="mt-2 grid gap-1 text-[11px] text-slate-400 sm:grid-cols-2">
                <p>
                  Gestart: {row.acceptedAt.toLocaleString()}
                </p>
                {row.expiresAt && (
                  <p>
                    Verloopt: {row.expiresAt.toLocaleString()}
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="card text-sm text-slate-400">
          Je hebt nog geen challenges geaccepteerd. Ga naar de challenges-pagina om een challenge te
          kiezen.
        </div>
      )}
    </div>
  );
}
