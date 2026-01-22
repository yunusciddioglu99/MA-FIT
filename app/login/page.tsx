import Link from "next/link";
import { login, signup } from "./actions";
import { getCurrentUserProfile } from "@/lib/auth";

type LoginSearchParams = {
  error?: string;
  mode?: "login" | "signup" | string;
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: LoginSearchParams;
}) {
  const profile = await getCurrentUserProfile();
  if (profile) {
    return null;
  }

  const error = searchParams?.error;
   const mode: "login" | "signup" =
    searchParams?.mode === "signup" ? "signup" : "login";

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="space-y-1 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">
          {mode === "login" ? "Inloggen bij MA Fit" : "Account aanmaken"}
        </h2>
        {mode === "login" ? (
          <p className="text-sm text-slate-400">
            Log in als student of admin om het dashboard te gebruiken.
          </p>
        ) : (
          <p className="text-sm text-slate-400">
            Maak een studentaccount aan om toegang te krijgen tot het dashboard.
          </p>
        )}
      </div>

      {error ? (
        <div className="rounded-md border border-red-500/40 bg-red-950/40 p-3 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      {mode === "login" ? (
        <form action={login} className="card space-y-4">
          <h3 className="text-lg font-medium">Inloggen</h3>
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="login-email">
              E-mail
            </label>
            <input id="login-email" name="email" type="email" required className="input" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="login-password">
              Wachtwoord
            </label>
            <input
              id="login-password"
              name="password"
              type="password"
              minLength={6}
              required
              className="input"
            />
          </div>
          <button type="submit" className="button-primary w-full">
            Inloggen
          </button>
        </form>
      ) : (
        <form action={signup} className="card space-y-4">
          <h3 className="text-lg font-medium">Account aanmaken</h3>
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="signup-email">
              E-mail
            </label>
            <input id="signup-email" name="email" type="email" required className="input" />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-300" htmlFor="signup-password">
              Wachtwoord
            </label>
            <input
              id="signup-password"
              name="password"
              type="password"
              minLength={6}
              required
              className="input"
            />
          </div>
          <button type="submit" className="button-primary w-full">
            Registreren
          </button>
          <p className="text-xs text-slate-500">
            Standaard wordt je rol op <span className="font-semibold text-primary">student</span> gezet.
            Een docent/admin kan je rol later aanpassen naar admin.
          </p>
        </form>
      )}

      <div className="space-y-2 text-center text-xs">
        <p className="text-slate-500">
          {mode === "login" ? (
            <>
              Nog geen account?{" "}
              <Link
                href="/login?mode=signup"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                Account aanmaken
              </Link>
            </>
          ) : (
            <>
              Al een account?{" "}
              <Link
                href="/login"
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                Inloggen
              </Link>
            </>
          )}
        </p>

        <p className="text-slate-600">
          Problemen met inloggen? Neem contact op met de MA Fit beheerder.
        </p>
      </div>
    </div>
  );
}
