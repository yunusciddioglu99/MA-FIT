import Link from "next/link";
import { requireAdmin } from "@/lib/auth";

export default async function AdminHomePage() {
  const profile = await requireAdmin();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Admin dashboard</h2>
          <p className="text-sm text-slate-400">
            Ingelogd als <span className="font-medium text-primary">{profile.email}</span>
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Link href="/admin/content" className="card block hover:border-primary/70 hover:shadow-primary/20">
          <h3 className="text-lg font-semibold">Content</h3>
          <p className="mt-1 text-sm text-slate-400">
            Quotes en challenges beheren die zichtbaar zijn op het dashboard.
          </p>
        </Link>

        <Link href="/admin/check-ins" className="card block hover:border-primary/70 hover:shadow-primary/20">
          <h3 className="text-lg font-semibold">Pijler check-ins</h3>
          <p className="mt-1 text-sm text-slate-400">
            Overzicht van alle check-ins per pijler. Verwijder entries indien nodig.
          </p>
        </Link>

        <Link href="/admin/journal" className="card block hover:border-primary/70 hover:shadow-primary/20">
          <h3 className="text-lg font-semibold">Journal entries</h3>
          <p className="mt-1 text-sm text-slate-400">
            Overzicht van alle journal entries. Verwijder entries indien nodig.
          </p>
        </Link>
      </div>
    </div>
  );
}
