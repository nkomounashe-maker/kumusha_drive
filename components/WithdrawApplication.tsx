"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ConfirmCard, IconAction, XGlyph } from "@/components/admin/ConfirmCard";

export function WithdrawApplication({ id }: { id: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [open, setOpen] = useState(false);

  async function onWithdraw() {
    setPending(true);
    await fetch(`/api/owners/applications/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "withdraw" }),
    });
    setPending(false);
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <IconAction label="Withdraw" tone="danger" disabled={pending} onClick={() => setOpen(true)}>
        <XGlyph />
      </IconAction>
      <ConfirmCard
        open={open}
        title="Withdraw submission?"
        detail="Agents will no longer review this application."
        confirmLabel="Withdraw"
        danger
        pending={pending}
        onCancel={() => setOpen(false)}
        onConfirm={onWithdraw}
      />
    </>
  );
}
