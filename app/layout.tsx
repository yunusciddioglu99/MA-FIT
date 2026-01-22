import "./globals.css";
import type { ReactNode } from "react";
import Link from "next/link";
import { getCurrentUserProfile } from "@/lib/auth";
import { FooterNav } from "@/components/FooterNav";

export const metadata = {
  title: "MA Fit MVP",
  description: "Minimal MA Fit dashboard met Supabase auth",
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const profile = await getCurrentUserProfile();

  return (
    <html lang="nl">
      <body className="min-h-screen bg-slate-950 text-white">
        <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 pb-24 pt-4">
          <header className="sticky top-0 z-20 mb-6 flex items-center justify-between border-b border-slate-900 bg-slate-950/95 pb-3 backdrop-blur">
            <div>
              {profile ? (
                <Link
                  href={profile.role === "admin" ? "/admin" : "/dashboard"}
                  className="inline-block"
                >
                  <h1 className="text-2xl font-bold tracking-tight">
                    <span className="text-primary">MA</span> Fit
                  </h1>
                </Link>
              ) : (
                <h1 className="text-2xl font-bold tracking-tight">
                  <span className="text-primary">MA</span> Fit
                </h1>
              )}
              <p className="text-sm text-slate-400">Student wellbeing dashboard</p>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </div>
        {profile && (
          <footer className="fixed inset-x-0 bottom-0 border-t border-slate-800 bg-slate-950/95 text-xs text-slate-300 backdrop-blur">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-2">
              <FooterNav role={profile.role} />
              <span className="ml-3 hidden text-[10px] text-slate-500 sm:inline">
                &copy; {new Date().getFullYear()} MA Fit
              </span>
            </div>
          </footer>
        )}
      </body>
    </html>
  );
}
