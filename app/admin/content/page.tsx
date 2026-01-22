import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createQuote, deleteQuote, updateQuote } from "../quotes/actions";
import { createChallenge, deleteChallenge, updateChallenge } from "../challenges/actions";
import { QuoteCreateForm } from "./QuoteCreateForm";
import { ChallengeCreateForm } from "./ChallengeCreateForm";

export default async function AdminContentPage() {
  await requireAdmin();
  const supabase = getSupabaseServerClient();

  const { data: quotes } = await supabase
    .from("quotes")
    .select("id, text, created_at")
    .order("created_at", { ascending: false });

  const { data: challenges } = await supabase
    .from("challenges")
    .select("id, title, description, duration_hours, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">Content beheren</h2>
        <p className="text-sm text-slate-400">
          Beheer hier de quotes en challenges die studenten op het dashboard zien.
        </p>
      </div>

      {/* Quotes */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Quotes</h3>
        </div>

        <div className="card space-y-4">
          <h4 className="text-base font-semibold">Nieuwe quote</h4>
          <QuoteCreateForm action={createQuote} />
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-300">Bestaande quotes</h4>
          {quotes && quotes.length > 0 ? (
            <div className="space-y-4">
              {quotes.map((quote) => (
                <div
                  key={quote.id}
                  className="flex flex-col gap-3 rounded-lg border border-slate-800 bg-slate-900/60 p-4 md:flex-row md:items-start"
                >
                  <form action={updateQuote} className="flex-1 space-y-2">
                    <input type="hidden" name="id" value={quote.id} />
                    <textarea
                      name="text"
                      defaultValue={quote.text}
                      rows={2}
                      className="input min-h-[60px] resize-y"
                      required
                    />
                    <button
                      type="submit"
                      className="rounded-md border border-primary/60 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10"
                    >
                      Wijzigingen opslaan
                    </button>
                  </form>
                  <form action={deleteQuote} className="md:mt-1">
                    <input type="hidden" name="id" value={quote.id} />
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
            <p className="text-sm text-slate-400">Nog geen quotes aangemaakt.</p>
          )}
        </div>
      </section>

      {/* Challenges */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Challenges</h3>
        </div>

        <div className="card space-y-4">
          <h4 className="text-base font-semibold">Nieuwe challenge</h4>
          <ChallengeCreateForm action={createChallenge} />
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-slate-300">Bestaande challenges</h4>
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
                    <div className="space-y-1">
                      <label className="text-xs text-slate-400" htmlFor={`duration-${challenge.id}`}>
                        Tijdsduur challenge
                      </label>
                      <select
                        id={`duration-${challenge.id}`}
                        name="duration_hours"
                        defaultValue={challenge.duration_hours ?? 24}
                        className="input"
                      >
                        <option value={8}>8 uur</option>
                        <option value={24}>24 uur</option>
                        <option value={72}>3 dagen</option>
                        <option value={168}>1 week</option>
                      </select>
                    </div>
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
        </div>
      </section>
    </div>
  );
}
