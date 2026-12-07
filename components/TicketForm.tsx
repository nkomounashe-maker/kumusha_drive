"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type BookingOption = { id: string; reference: string; name: string };

export function TicketForm({ bookings, defaultBookingId }: { bookings: BookingOption[]; defaultBookingId?: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/tickets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId: String(form.get("bookingId") || ""),
        subject: String(form.get("subject") || ""),
        message: String(form.get("message") || ""),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not open ticket.");
      return;
    }
    router.push(`/account/tickets/${data.id}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <label className="block text-xs font-bold tracking-widest text-muted">
        RELATED BOOKING
        <select
          name="bookingId"
          defaultValue={defaultBookingId || ""}
          className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm"
        >
          <option value="">None — general enquiry</option>
          {bookings.map((b) => (
            <option key={b.id} value={b.id}>
              {b.reference} · {b.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        SUBJECT
        <input name="subject" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        WHAT HAPPENED
        <textarea name="message" required rows={6} className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-sm bg-navy px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-white disabled:opacity-60"
      >
        {pending ? "SENDING…" : "SEND TICKET"}
      </button>
    </form>
  );
}
