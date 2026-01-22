"use client";

import { useTransition } from "react";
import type { FormEvent } from "react";

interface QuoteCreateFormProps {
  action: (formData: FormData) => Promise<void>;
}

export function QuoteCreateForm({ action }: QuoteCreateFormProps) {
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
      <textarea
        name="text"
        rows={3}
        className="input min-h-[80px] resize-y"
        placeholder="Schrijf een motiverende quote voor studenten..."
        required
      />
      <button type="submit" className="button-primary" disabled={isPending}>
        {isPending ? "Bezig met opslaan..." : "Quote opslaan"}
      </button>
    </form>
  );
}
