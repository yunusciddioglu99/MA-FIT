import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createChallenge, deleteChallenge, updateChallenge } from "./actions";

export default async function AdminChallengesPage() {
  await requireAdmin();
  const supabase = getSupabaseServerClient();

  const { data: challenges } = await supabase
    .from("challenges")
    .select("id, title, description, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Challenges beheren</h2>
        <a
          href="/admin"
          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
        >
          Terug naar admin
        </a>
      </div>

      <section className="card space-y-4">
        <h3 className="text-lg font-semibold">Nieuwe challenge</h3>
        <form action={createChallenge} className="space-y-3">
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="title">
              Titel
            </label>
            <input id="title" name="title" className="input" required />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="description">
              Beschrijving
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              className="input min-h-[80px] resize-y"
              required
            />
          </div>
          <button type="submit" className="button-primary">
            Challenge opslaan
          </button>
        </form>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Bestaande challenges</h3>
        {challenges && challenges.length > 0 ? (
          <div className="space-y-4">
            {challenges.map((challenge) => (
              <div
                key={challenge.id}
                className="flex flex-col gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 md:flex-row md:items-start"
              >
                <form action={updateChallenge} className="flex-1 space-y-2">
                  <input type="hidden" name="id" value={challenge.id} />
                  <input
                    name="title"
                    defaultValue={challenge.title}
                    className="input"
                    required
                  />
                  <textarea
                    name="description"
                    defaultValue={challenge.description}
                    rows={3}
                    className="input min-h-[80px] resize-y"
                    required
                  />
                  <button
                    type="submit"
                    className="rounded-md border border-primary/60 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                  >
                    Wijzigingen opslaan
                  </button>
                </form>
                <form action={deleteChallenge} className="md:mt-1">
                  <input type="hidden" name="id" value={challenge.id} />
                  <button
                    type="submit"
                    className="rounded-md border border-red-500/60 px-3 py-1.5 text-xs font-medium text-red-300 hover:bg-red-900/40"
                  >
                    Verwijderen
                  </button>
                </form>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">Nog geen challenges aangemaakt.</p>
        )}
      </section>
    </div>
  );
}
