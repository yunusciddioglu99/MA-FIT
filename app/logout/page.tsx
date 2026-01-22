import { logout } from "./actions";

export default function LogoutPage() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-300">
        Je staat op het punt uit te loggen van MA Fit.
      </p>
      <form action={logout} className="space-y-2">
        <button type="submit" className="button-primary">
          Uitloggen
        </button>
      </form>
    </div>
  );
}
