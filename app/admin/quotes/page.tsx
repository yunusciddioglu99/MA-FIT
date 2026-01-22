import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createQuote, deleteQuote, updateQuote } from "./actions";

export default async function AdminQuotesPage() {
  await requireAdmin();
  const supabase = getSupabaseServerClient();

  const { data: quotes } = await supabase
    .from("quotes")
    .select("id, text, created_at")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">Quotes beheren</h2>
        <a
          href="/admin"
          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs hover:bg-slate-800"
        >
          Terug naar admin
        </a>
      </div>

      <section className="card space-y-4">
        <h3 className="text-lg font-semibold">Nieuwe quote</h3>
        <form action={createQuote} className="space-y-3">
          <textarea
            name="text"
            rows={3}
            className="input min-h-[80px] resize-y"
            placeholder="Schrijf een motiverende quote voor studenten..."
            required
          />
          <button type="submit" className="button-primary">
            Quote opslaan
          </button>
        </form>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Bestaande quotes</h3>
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
      </section>
    </div>
  );
}
