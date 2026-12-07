"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function TicketReplyForm({ ticketId, staff, closed }: { ticketId: string; staff?: boolean; closed?: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  if (closed && !staff) {
    return <p className="mt-4 text-sm text-muted">This ticket is closed.</p>;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch(`/api/tickets/${ticketId}/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: String(form.get("message") || ""),
        close: staff ? Boolean(form.get("close")) : false,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not send.");
      return;
    }
    (e.target as HTMLFormElement).reset();
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-3">
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <textarea
        name="message"
        required
        rows={4}
        placeholder="Write a reply…"
        className="w-full rounded-sm border-2 border-navy/15 px-3 py-3 text-sm text-navy"
      />
      <div className="flex items-center gap-3">
        {staff ? (
          <label className="flex flex-1 items-center gap-2 text-sm text-muted">
            <input type="checkbox" name="close" value="1" />
            Close
          </label>
        ) : (
          <span className="flex-1" />
        )}
        <button
          type="submit"
          disabled={pending}
          title="Send"
          aria-label="Send reply"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-white disabled:opacity-60"
        >
          {pending ? (
            "…"
          ) : (
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h12M13 7l5 5-5 5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}
