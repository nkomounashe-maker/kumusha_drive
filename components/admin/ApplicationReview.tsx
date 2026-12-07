"use client";

import { FormEvent, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckGlyph, ConfirmCard, IconAction, XGlyph } from "./ConfirmCard";

export function ApplicationReview({
  id,
  suggestedRate,
}: {
  id: string;
  suggestedRate: number;
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [intent, setIntent] = useState<"approve" | "reject" | null>(null);

  async function run(action: "approve" | "reject") {
    setPending(true);
    setError("");
    const form = formRef.current;
    const data = form ? new FormData(form) : null;
    const reviewNotes = data ? String(data.get("reviewNotes") || "") : "";
    const dailyRateUsd = data ? String(data.get("dailyRateUsd") || suggestedRate) : String(suggestedRate);
    const featured = data ? data.get("featured") === "on" : false;

    const res = await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, reviewNotes, dailyRateUsd, featured }),
    });
    const json = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(json.error || "Could not update application.");
      return;
    }
    setIntent(null);
    router.push("/admin/applications");
    router.refresh();
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIntent("approve");
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm"
      >
        <div className="border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
          <h2 className="text-sm font-extrabold tracking-wide text-navy">Review</h2>
          <p className="mt-1 text-xs text-muted">Set the listed rate, then approve or reject.</p>
        </div>
        <div className="space-y-5 p-5 sm:p-6">
          {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
          <label className="block text-[10px] font-bold tracking-[0.16em] text-muted">
            RATE US$/DAY
            <input
              name="dailyRateUsd"
              type="number"
              step="1"
              defaultValue={String(suggestedRate)}
              className="mt-2 w-full rounded-sm border-2 border-navy/12 px-3.5 py-3 text-sm font-semibold text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </label>
          <label className="block text-[10px] font-bold tracking-[0.16em] text-muted">
            NOTE TO OWNER
            <textarea
              name="reviewNotes"
              rows={4}
              placeholder="Optional"
              className="mt-2 w-full rounded-sm border-2 border-navy/12 px-3.5 py-3 text-sm text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </label>
          <label className="flex items-center gap-2.5 text-sm font-medium text-navy">
            <input name="featured" type="checkbox" className="h-4 w-4" />
            Feature on homepage
          </label>
          <div className="flex items-center gap-2 border-t border-navy/10 pt-5">
            <IconAction label="Approve & list" tone="gold" disabled={pending} onClick={() => setIntent("approve")}>
              <CheckGlyph />
            </IconAction>
            <IconAction label="Reject" tone="danger" disabled={pending} onClick={() => setIntent("reject")}>
              <XGlyph />
            </IconAction>
            <button type="submit" className="sr-only">
              Approve
            </button>
          </div>
        </div>
      </form>
      <ConfirmCard
        open={intent === "approve"}
        title="Approve & list?"
        detail="Adds this car to the public fleet for renters."
        confirmLabel="Approve"
        pending={pending}
        onCancel={() => setIntent(null)}
        onConfirm={() => run("approve")}
      />
      <ConfirmCard
        open={intent === "reject"}
        title="Reject application?"
        detail="The owner will see your note on their dashboard."
        confirmLabel="Reject"
        danger
        pending={pending}
        onCancel={() => setIntent(null)}
        onConfirm={() => run("reject")}
      />
    </>
  );
}
