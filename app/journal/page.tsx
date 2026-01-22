import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { createEntry, deleteEntry } from "./actions";

 type JournalEntry = {
  id: number;
  content: string;
  created_at: string;
};

export default async function JournalPage() {
  const profile = await requireAuth();
  const supabase = getSupabaseServerClient();

  const { data } = await supabase
    .from("journal_entries")
    .select("id, content, created_at")
    .eq("user_id", profile.id)
    .order("created_at", { ascending: false });

  const entries: JournalEntry[] = (data ?? []) as JournalEntry[];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Journal</h2>
          <p className="text-sm text-slate-400">
            Schrijf kort op hoe het met je gaat. Alles wat je hier schrijft is alleen zichtbaar voor
            jou.
          </p>
        </div>
      </div>

      <section className="card space-y-4">
        <h3 className="text-lg font-semibold">Nieuwe entry</h3>
        <form action={createEntry} className="space-y-3">
          <textarea
            name="content"
            rows={4}
            className="input min-h-[120px] resize-y"
            placeholder="Waar wil je vandaag even bij stilstaan?"
            required
          />
          <button type="submit" className="button-primary">
            Opslaan in journal
          </button>
        </form>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Eerdere entries</h3>
        {entries.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
            <table className="min-w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Datum</th>
                  <th className="px-4 py-3 font-medium">Preview</th>
                  <th className="px-4 py-3 font-medium text-right">Acties</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t border-slate-800">
                    <td className="px-4 py-3 align-top">
                      {new Date(entry.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <details className="cursor-pointer text-slate-200">
                        <summary className="text-xs text-slate-300">
                          {entry.content.length > 80
                            ? `${entry.content.slice(0, 80)}...`
                            : entry.content}
                        </summary>
                        <p className="mt-2 whitespace-pre-wrap text-xs text-slate-200">
                          {entry.content}
                        </p>
                      </details>
                    </td>
                    <td className="px-4 py-3 text-right align-top">
                      <form action={deleteEntry} className="inline">
                        <input type="hidden" name="id" value={entry.id} />
                        <button
                          type="submit"
                          className="rounded-md border border-red-500/60 px-3 py-1 text-[11px] font-medium text-red-300 hover:bg-red-900/40"
                        >
                          Verwijderen
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            Je hebt nog geen journal entries. Schrijf je eerste stukje hierboven.
          </p>
        )}
      </section>
    </div>
  );
}
