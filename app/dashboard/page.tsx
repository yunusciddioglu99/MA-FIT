import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { PILLARS } from "@/data/pillars";
import Link from "next/link";

export default async function DashboardPage() {
  const profile = await requireAuth();
  const supabase = getSupabaseServerClient();

  const { data: quote } = await supabase
    .from("quotes")
    .select("id, text, created_at")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Welkom terug,</p>
          <h2 className="text-xl font-semibold">{profile.email}</h2>
        </div>
        {profile.role === "admin" && (
          <div className="flex gap-2 text-xs md:text-sm">
            <Link href="/admin" className="button-primary">
              Admin
            </Link>
          </div>
        )}
      </div>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Quote van de dag</h3>
        <div className="card">
          {quote ? (
            <p className="text-lg italic text-slate-100">“{quote.text}”</p>
          ) : (
            <p className="text-sm text-slate-400">Er is nog geen quote aangemaakt.</p>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Pijlers</h3>
          <p className="text-xs text-slate-500">Kies een pijler om verder te verkennen.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {PILLARS.map((pillar) => (
            <Link
              key={pillar.slug}
              href={`/pillars/${pillar.slug}`}
              className="card flex flex-col justify-between hover:border-primary/60 hover:shadow-primary/20"
            >
              <div className="space-y-2">
                <h4 className="text-base font-semibold">{pillar.title}</h4>
                <p className="text-xs text-slate-400">{pillar.shortDescription}</p>
              </div>
              <span className="mt-4 text-xs font-medium text-primary">Pijler bekijken →</span>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
