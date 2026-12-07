"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CheckGlyph,
  ConfirmCard,
  IconAction,
  KeyGlyph,
  ReturnGlyph,
  StatusPill,
  XGlyph,
} from "./ConfirmCard";

type Intent = {
  action: string;
  method?: string;
  title: string;
  detail: string;
  danger?: boolean;
  confirmLabel: string;
};

export function BookingActions({ id, status }: { id: string; status: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [intent, setIntent] = useState<Intent | null>(null);

  async function confirm() {
    if (!intent) return;
    setError("");
    setPending(true);
    const res = await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: intent.action, method: intent.method }),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Update failed.");
      return;
    }
    setIntent(null);
    router.refresh();
  }

  return (
    <div className="space-y-2">
      <StatusPill status={status} />
      <div className="flex flex-wrap gap-1.5">
        {status === "pending" ? (
          <>
            <IconAction
              label="Mark paid"
              tone="gold"
              disabled={pending}
              onClick={() =>
                setIntent({
                  action: "record_payment",
                  method: "offline",
                  title: "Mark as paid?",
                  detail: "Locks this hire and cancels overlapping unpaid holds.",
                  confirmLabel: "Mark paid",
                })
              }
            >
              <CheckGlyph />
            </IconAction>
            <IconAction
              label="Cancel"
              tone="danger"
              disabled={pending}
              onClick={() =>
                setIntent({
                  action: "cancel",
                  title: "Cancel booking?",
                  detail: "This reservation will be closed.",
                  danger: true,
                  confirmLabel: "Cancel hire",
                })
              }
            >
              <XGlyph />
            </IconAction>
          </>
        ) : null}
        {status === "paid" ? (
          <>
            <IconAction
              label="Handover keys"
              tone="navy"
              disabled={pending}
              onClick={() =>
                setIntent({
                  action: "handover",
                  title: "Hand over keys?",
                  detail: "Marks the car on hire and hides it from the public fleet.",
                  confirmLabel: "Handover",
                })
              }
            >
              <KeyGlyph />
            </IconAction>
            <IconAction
              label="Cancel"
              tone="danger"
              disabled={pending}
              onClick={() =>
                setIntent({
                  action: "cancel",
                  title: "Cancel booking?",
                  detail: "This paid reservation will be cancelled.",
                  danger: true,
                  confirmLabel: "Cancel hire",
                })
              }
            >
              <XGlyph />
            </IconAction>
          </>
        ) : null}
        {status === "on_hire" ? (
          <IconAction
            label="Mark returned"
            tone="gold"
            disabled={pending}
            onClick={() =>
              setIntent({
                action: "return",
                title: "Car returned?",
                detail: "Completes the hire and lists the vehicle again.",
                confirmLabel: "Returned",
              })
            }
          >
            <ReturnGlyph />
          </IconAction>
        ) : null}
      </div>
      {error ? <p className="text-[11px] text-red-700">{error}</p> : null}
      <ConfirmCard
        open={Boolean(intent)}
        title={intent?.title || ""}
        detail={intent?.detail}
        confirmLabel={intent?.confirmLabel}
        danger={intent?.danger}
        pending={pending}
        onCancel={() => setIntent(null)}
        onConfirm={confirm}
      />
    </div>
  );
}
