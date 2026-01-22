import { notFound } from "next/navigation";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { getPillarBySlug } from "@/data/pillars";
import { submitCheckIn } from "./actions";

type PillarPageParams = {
  params: { slug: string };
  searchParams: { checked?: string };
};

type CheckIn = {
  id: number;
  mood: string;
  created_at: string;
};

export default async function PillarPage({ params, searchParams }: PillarPageParams) {
  const profile = await requireAuth();
  const pillar = getPillarBySlug(params.slug);

  if (!pillar) {
    notFound();
  }

  const supabase = getSupabaseServerClient();

  const { data: checkIns } = await supabase
    .from("check_ins")
    .select("id, mood, created_at")
    .eq("user_id", profile.id)
    .eq("pillar_slug", pillar.slug)
    .order("created_at", { ascending: false })
    .limit(5);

  const typedCheckIns: CheckIn[] = (checkIns ?? []) as CheckIn[];
  const checked = searchParams?.checked === "1";

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Pijler</p>
          <h2 className="text-2xl font-semibold tracking-tight">{pillar.title}</h2>
          <p className="mt-1 text-sm text-slate-400">{pillar.shortDescription}</p>
        </div>
        <Link
          href="/dashboard"
          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
        >
          Terug naar overzicht
        </Link>
      </div>

      <section className="card space-y-3">
        <h3 className="text-lg font-semibold">Wat houdt deze pijler in?</h3>
        <p className="text-sm leading-relaxed text-slate-200">{pillar.description}</p>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold">Hoe gaat het nu met jou in deze pijler?</h3>
        <div className="card space-y-4">
          <p className="text-sm text-slate-300">
            Kies het gezichtje dat het beste past bij hoe jij je nu voelt. Er is geen goed of fout
            antwoord.
          </p>

          <form action={submitCheckIn} className="flex flex-col items-center gap-4">
            <input type="hidden" name="pillar_slug" value={pillar.slug} />
            <div className="flex items-center justify-center gap-6 text-3xl">
              <button
                type="submit"
                name="mood"
                value="happy"
                className="transition hover:scale-110"
                aria-label="Ik voel me goed"
              >
                😊
              </button>
              <button
                type="submit"
                name="mood"
                value="neutral"
                className="transition hover:scale-110"
                aria-label="Het gaat oké"
              >
                😐
              </button>
              <button
                type="submit"
                name="mood"
                value="sad"
                className="transition hover:scale-110"
                aria-label="Ik voel me niet zo goed"
              >
                😔
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Je check-in wordt alleen aan jouw account gekoppeld. Docenten zien geen individuele
              scores.
            </p>
          </form>

          {checked && (
            <p className="text-sm font-medium text-primary">
              Bedankt voor je check-in. Goed dat je even stilstaat bij hoe het met je gaat.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-300">Je laatste check-ins</h3>
        {typedCheckIns.length > 0 ? (
          <ul className="space-y-2 text-xs text-slate-400">
            {typedCheckIns.map((checkIn) => (
              <li key={checkIn.id} className="flex items-center justify-between">
                <span>
                  {new Date(checkIn.created_at).toLocaleString()} –{" "}
                  {checkIn.mood === "happy" && "😊"}
                  {checkIn.mood === "neutral" && "😐"}
                  {checkIn.mood === "sad" && "😔"}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-500">
            Je hebt nog geen check-ins voor deze pijler. Je eerste check-in verschijnt hier.
          </p>
        )}
      </section>
    </div>
  );
}
