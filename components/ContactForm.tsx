"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return <p className="rounded-sm bg-fog p-6 text-navy">Thank you. We have received your message and will reply shortly.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-xs font-bold tracking-widest text-muted">
        NAME
        <input required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        EMAIL
        <input type="email" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        MESSAGE
        <textarea required rows={5} className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
      </label>
      <button type="submit" className="rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white">
        SEND MESSAGE
      </button>
    </form>
  );
}
