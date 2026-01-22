import { requireAdmin } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { deleteCheckIn } from "./actions";

type AdminCheckIn = {
  id: number;
  user_id: string;
  pillar_slug: string;
  mood: string;
  created_at: string;
  profiles?: {
    email?: string | null;
  } | null;
};

export default async function AdminCheckInsPage() {
  await requireAdmin();
  const supabase = getSupabaseServerClient();

  const { data } = await supabase
    .from("check_ins")
    .select("id, user_id, pillar_slug, mood, created_at, profiles(email)")
    .order("created_at", { ascending: false });

  const checkIns: AdminCheckIn[] = (data ?? []) as AdminCheckIn[];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">Pijler check-ins</h2>
        <p className="text-sm text-slate-400">
          Overzicht van alle check-ins van studenten per pijler. Je kunt hier entries verwijderen
          als dat nodig is.
        </p>
      </div>

      <section className="space-y-3">
        {checkIns.length > 0 ? (
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/60">
            <table className="min-w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/80 text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">Datum</th>
                  <th className="px-4 py-3 font-medium">Student (email)</th>
                  <th className="px-4 py-3 font-medium">Pijler</th>
                  <th className="px-4 py-3 font-medium">Mood</th>
                  <th className="px-4 py-3 font-medium text-right">Acties</th>
                </tr>
              </thead>
              <tbody>
                {checkIns.map((checkIn) => (
                  <tr key={checkIn.id} className="border-t border-slate-800">
                    <td className="px-4 py-3 align-top">
                      {new Date(checkIn.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 align-top text-xs text-slate-200">
                      {checkIn.profiles?.email ?? checkIn.user_id}
                    </td>
                    <td className="px-4 py-3 align-top">{checkIn.pillar_slug}</td>
                    <td className="px-4 py-3 align-top">
                      {checkIn.mood === "happy" && "😊"}
                      {checkIn.mood === "neutral" && "😐"}
                      {checkIn.mood === "sad" && "😔"}
                    </td>
                    <td className="px-4 py-3 text-right align-top">
                      <form action={deleteCheckIn} className="inline">
                        <input type="hidden" name="id" value={checkIn.id} />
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
          <p className="text-sm text-slate-400">Er zijn nog geen check-ins opgeslagen.</p>
        )}
      </section>
    </div>
  );
}
