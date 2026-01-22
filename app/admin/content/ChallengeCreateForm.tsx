"use client";

import { useTransition } from "react";
import type { FormEvent } from "react";

interface ChallengeCreateFormProps {
  action: (formData: FormData) => Promise<void>;
}

export function ChallengeCreateForm({ action }: ChallengeCreateFormProps) {
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      await action(formData);
      form.reset();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-2">
        <label className="text-sm text-slate-300" htmlFor="title">
          Titel
        </label>
        <input id="title" name="title" className="input" required />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-slate-300" htmlFor="description">
          Beschrijving
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          className="input min-h-[80px] resize-y"
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm text-slate-300" htmlFor="duration_hours">
          Tijdsduur challenge
        </label>
        <select id="duration_hours" name="duration_hours" className="input" defaultValue={24}>
          <option value={8}>8 uur</option>
          <option value={24}>24 uur</option>
          <option value={72}>3 dagen</option>
          <option value={168}>1 week</option>
        </select>
      </div>
      <button type="submit" className="button-primary" disabled={isPending}>
        {isPending ? "Bezig met opslaan..." : "Challenge opslaan"}
      </button>
    </form>
  );
}
