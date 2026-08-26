"use client";

import { useRouter } from "next/navigation";

export function StatusForm({ id, status }: { id: string; status: string }) {
  const router = useRouter();

  async function update(next: string) {
    await fetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    router.refresh();
  }

  return (
    <select
      defaultValue={status}
      onChange={(e) => update(e.target.value)}
      className="rounded-sm border border-black/15 px-2 py-1 text-xs capitalize"
    >
      <option value="pending">pending</option>
      <option value="confirmed">confirmed</option>
      <option value="cancelled">cancelled</option>
    </select>
  );
}
