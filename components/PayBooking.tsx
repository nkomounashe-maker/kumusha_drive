"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { formatUsd } from "@/lib/pricing";

export function PayBooking({
  reference,
  phone,
  totalUsd,
  status,
}: {
  reference: string;
  phone: string;
  totalUsd: number;
  status: string;
}) {
  const router = useRouter();
  const [current, setCurrent] = useState(status);
  const [ecocashPhone, setEcocashPhone] = useState(phone);
  const [instructions, setInstructions] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [waiting, setWaiting] = useState(false);

  const guaranteed = current === "paid" || current === "on_hire" || current === "completed";

  useEffect(() => {
    setCurrent(status);
  }, [status]);

  useEffect(() => {
    if (status !== "pending") return;
    let cancelled = false;
    fetch(`/api/payments/status?ref=${encodeURIComponent(reference)}`)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data.paid) setCurrent("paid");
        if (data.status === "cancelled") setCurrent("cancelled");
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [reference, status]);

  useEffect(() => {
    if (current === "paid" && status === "pending") router.refresh();
  }, [current, status, router]);

  useEffect(() => {
    if (!waiting || guaranteed) return;
    const id = window.setInterval(async () => {
      const res = await fetch(`/api/payments/status?ref=${encodeURIComponent(reference)}`);
      const data = await res.json();
      if (data.paid) {
        setCurrent("paid");
        setWaiting(false);
        setInstructions("");
      } else if (data.status === "cancelled") {
        setCurrent("cancelled");
        setWaiting(false);
        setError(data.error || "This reservation is no longer available.");
      } else if (!res.ok && data.error) {
        setError(data.error);
        setWaiting(false);
      }
    }, 3000);
    return () => window.clearInterval(id);
  }, [waiting, guaranteed, reference]);

  async function start(method: "ecocash" | "card") {
    setError("");
    setPending(true);
    const res = await fetch("/api/payments/initiate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, method, phone: ecocashPhone }),
    });
    const data = await res.json();
    setPending(false);
    if (data.alreadyPaid) {
      setCurrent(data.status || "paid");
      return;
    }
    if (!res.ok) {
      if (data.login) {
        window.location.href = `/account/login?next=${encodeURIComponent(`/book/confirmation?ref=${reference}`)}`;
        return;
      }
      setError(data.error || "Could not start payment.");
      return;
    }
    if (data.redirectUrl) {
      window.location.href = data.redirectUrl;
      return;
    }
    if (data.instructions) {
      setInstructions(data.instructions);
      setWaiting(true);
    }
  }

  if (current === "cancelled") {
    return (
      <div className="mt-6 rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-800">
        This reservation was cancelled. Another customer may have paid first and locked the car for these dates.
      </div>
    );
  }

  if (guaranteed) {
    return (
      <div className="mt-6 rounded-sm border border-green-200 bg-green-50 p-4 text-sm text-green-900">
        <p className="font-bold">Payment received. Your hire is guaranteed.</p>
        <p className="mt-1">
          Bring your licence and this reference at pick-up. We will hand over the keys, then mark the car out until you
          return it.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="rounded-sm border border-gold/40 bg-gold/10 p-4 text-sm text-navy">
        <p className="font-bold">Reservation held — not guaranteed yet.</p>
        <p className="mt-1">
          Someone else can still book these dates. The first person to pay {formatUsd(totalUsd)} locks the car. Unpaid
          holds lose if another customer pays first.
        </p>
      </div>

      {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      {instructions ? <p className="rounded-sm bg-fog px-3 py-2 text-sm text-navy">{instructions}</p> : null}
      {waiting ? <p className="text-sm text-muted">Waiting for EcoCash confirmation…</p> : null}

      <label className="block text-xs font-bold tracking-widest text-muted">
        ECOCASH NUMBER
        <input
          value={ecocashPhone}
          onChange={(e) => setEcocashPhone(e.target.value)}
          className="mt-1 w-full rounded-sm border border-black/15 px-3 py-2 text-sm font-normal tracking-normal text-navy"
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          disabled={pending || waiting}
          onClick={() => start("ecocash")}
          className="rounded-sm bg-gold px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-navy hover:bg-gold-light disabled:opacity-60"
        >
          {pending ? "STARTING…" : "PAY WITH ECOCASH"}
        </button>
        <button
          type="button"
          disabled={pending || waiting}
          onClick={() => start("card")}
          className="rounded-sm border border-navy px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-navy hover:bg-navy hover:text-white disabled:opacity-60"
        >
          PAY BY CARD
        </button>
      </div>
    </div>
  );
}
