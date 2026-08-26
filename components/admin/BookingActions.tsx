"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function BookingActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function run(action: string, method?: string) {
    setError("");
    setPending(true);
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, method }),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Update failed.");
      return;
    }
    router.refresh();
  }

  return (
    <div className="space-y-1">
      <p className="text-[11px] font-bold uppercase tracking-wider text-muted">{status.replace("_", " ")}</p>
      <div className="flex flex-wrap gap-1">
        {status === "pending" ? (
          <>
            <Action disabled={pending} onClick={() => run("record_payment", "offline")} label="Mark paid" />
            <Action disabled={pending} onClick={() => run("cancel")} label="Cancel" />
          </>
        ) : null}
        {status === "paid" ? (
          <>
            <Action disabled={pending} onClick={() => run("handover")} label="Handover" />
            <Action disabled={pending} onClick={() => run("cancel")} label="Cancel" />
          </>
        ) : null}
        {status === "on_hire" ? (
          <Action disabled={pending} onClick={() => run("return")} label="Returned" />
        ) : null}
      </div>
      {error ? <p className="text-[11px] text-red-700">{error}</p> : null}
    </div>
  );
}

function Action({ label, onClick, disabled }: { label: string; onClick: () => void; disabled: boolean }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-sm border border-navy/20 px-2 py-1 text-[11px] font-semibold text-navy hover:bg-navy hover:text-white disabled:opacity-50"
    >
      {label}
    </button>
  );
}
