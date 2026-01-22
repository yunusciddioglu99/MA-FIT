import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { deleteJournalEntryAsAdmin } from "./actions";

type AdminJournalEntry = {
  id: number;
  user_id: string;
  content: string;
  created_at: string;
  profiles?: {
    email?: string | null;
  } | null;
};

export default async function AdminJournalPage() {
  await requireAdmin();
  const supabase = getSupabaseServerClient();

  const { data } = await supabase
    .from("journal_entries")
    .select("id, user_id, content, created_at, profiles(email)")
    .order("created_at", { ascending: false });

  const entries: AdminJournalEntry[] = (data ?? []) as AdminJournalEntry[];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">Journal entries</h2>
        <p className="text-sm text-slate-400">
          Overzicht van alle journal entries van studenten. Je kunt hier entries verwijderen als
          dat nodig is.
        </p>
      </div>

      <section className="space-y-3">
        {entries.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
            <table className="min-w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Datum</th>
                  <th className="px-4 py-3 font-medium">Student (email)</th>
                  <th className="px-4 py-3 font-medium">Inhoud</th>
                  <th className="px-4 py-3 font-medium text-right">Acties</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t border-slate-800">
                    <td className="px-4 py-3 align-top">
                      {new Date(entry.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-slate-200">
                      {entry.profiles?.email ?? entry.user_id}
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
                      <form action={deleteJournalEntryAsAdmin} className="inline">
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
          <p className="text-sm text-slate-400">Er zijn nog geen journal entries opgeslagen.</p>
        )}
      </section>
    </div>
  );
}
