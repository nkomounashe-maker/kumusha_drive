"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { RENTAL_TYPES } from "@/lib/constants";
import { calculateTotal, daysBetween, formatUsd } from "@/lib/pricing";
import { RuralRouteNote } from "@/components/RuralRouteNote";
import { CalendarIcon, ClockIcon, PinIcon, UserIcon } from "@/components/Icons";

const field =
  "booking-field mt-2 w-full min-w-0 rounded-sm border-2 border-navy/20 bg-white px-3.5 py-3.5 text-[15px] font-semibold text-navy shadow-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/25 sm:text-sm";

const labelClass = "block text-[11px] font-bold tracking-[0.14em] text-navy";

type Vehicle = {
  id: string;
  name: string;
  slug: string;
  dailyRateUsd: number;
  image: string;
};

type Location = { id: string; name: string };

export function BookingForm({
  vehicles,
  locations,
  defaults,
}: {
  vehicles: Vehicle[];
  locations: Location[];
  defaults: {
    vehicle?: string;
    type?: string;
    location?: string;
    pickup?: string;
    time?: string;
    dropoff?: string;
  };
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [vehicleSlug, setVehicleSlug] = useState(defaults.vehicle || vehicles[0]?.slug || "");
  const [rentalType, setRentalType] = useState(defaults.type || "daily");
  const [pickupLocation, setPickupLocation] = useState(defaults.location || locations[0]?.name || "");
  const [dropoffLocation, setDropoffLocation] = useState(defaults.location || locations[0]?.name || "");
  const [pickupDate, setPickupDate] = useState(defaults.pickup || new Date().toISOString().slice(0, 10));
  const [pickupTime, setPickupTime] = useState(defaults.time || "09:00");
  const [dropoffDate, setDropoffDate] = useState(
    defaults.dropoff || new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
  );

  const selected = vehicles.find((v) => v.slug === vehicleSlug);
  const days = useMemo(
    () => daysBetween(new Date(pickupDate), new Date(dropoffDate)),
    [pickupDate, dropoffDate],
  );
  const total = selected ? calculateTotal(selected.dailyRateUsd, days, rentalType) : 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      vehicleSlug,
      rentalType,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      dropoffDate,
      customerName: String(form.get("customerName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      licenceNumber: String(form.get("licenceNumber") || ""),
      notes: String(form.get("notes") || ""),
    };

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not complete booking.");
      return;
    }
    router.push(`/book/confirmation?ref=${encodeURIComponent(data.reference)}`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-8 lg:grid-cols-3">
      <div className="min-w-0 space-y-8 lg:col-span-2">
        {error ? <p className="rounded-sm bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p> : null}

        <section className="rounded-sm border border-navy/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-start gap-3 border-b border-navy/10 pb-4">
            <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-fog text-navy">
              <PinIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold tracking-wide text-navy">Trip details</h2>
              <p className="mt-1 text-sm text-navy/70">Vehicle, hire type, and where you want to collect.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={`${labelClass} sm:col-span-2`}>
              VEHICLE
              <select
                value={vehicleSlug}
                onChange={(e) => setVehicleSlug(e.target.value)}
                className={field}
                name="vehicleSlug"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.slug}>
                    {v.name} — {formatUsd(v.dailyRateUsd)}/day
                  </option>
                ))}
              </select>
            </label>
            {selected?.image ? (
              <div className="sm:col-span-2 lg:hidden">
                <div className="flex h-48 items-center justify-center overflow-hidden rounded-sm bg-[#e8eef4] p-3">
                  <img
                    key={selected.image}
                    src={selected.image}
                    alt={selected.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="mt-2 text-sm font-semibold text-navy">{selected.name}</p>
              </div>
            ) : null}
            <label className={labelClass}>
              RENTAL TYPE
              <select value={rentalType} onChange={(e) => setRentalType(e.target.value)} className={field}>
                {RENTAL_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              PICK-UP LOCATION
              <select value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} className={field}>
                {locations.map((l) => (
                  <option key={l.id} value={l.name}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              DROP-OFF LOCATION
              <select value={dropoffLocation} onChange={(e) => setDropoffLocation(e.target.value)} className={field}>
                {locations.map((l) => (
                  <option key={l.id} value={l.name}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
            <label className={labelClass}>
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5 text-gold-dark" />
                PICK-UP DATE
              </span>
              <input
                type="date"
                required
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className={field}
              />
            </label>
            <label className={labelClass}>
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon className="h-3.5 w-3.5 text-gold-dark" />
                PICK-UP TIME
              </span>
              <input
                type="time"
                required
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className={field}
              />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="h-3.5 w-3.5 text-gold-dark" />
                DROP-OFF DATE
              </span>
              <input
                type="date"
                required
                min={pickupDate}
                value={dropoffDate}
                onChange={(e) => setDropoffDate(e.target.value)}
                className={field}
              />
            </label>
          </div>
        </section>

        <section className="rounded-sm border border-navy/10 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-start gap-3 border-b border-navy/10 pb-4">
            <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-fog text-navy">
              <UserIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-base font-extrabold tracking-wide text-navy">Driver details</h2>
              <p className="mt-1 text-sm text-navy/70">
                Use the email you will log in with to pay and open support tickets.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              FULL NAME
              <input name="customerName" required className={field} />
            </label>
            <label className={labelClass}>
              EMAIL
              <input name="email" type="email" required className={field} />
              <span className="mt-1.5 block text-xs font-medium tracking-normal text-navy/65">
                Payment and support are tied to this email.
              </span>
            </label>
            <label className={labelClass}>
              PHONE
              <input name="phone" required className={field} placeholder="+263 …" />
            </label>
            <label className={labelClass}>
              DRIVER&apos;S LICENCE NUMBER
              <input name="licenceNumber" required className={field} />
            </label>
            <label className={`${labelClass} sm:col-span-2`}>
              NOTES
              <textarea name="notes" rows={4} className={field} placeholder="Flight number, delayed arrival, special requests…" />
            </label>
          </div>
        </section>
      </div>

      <aside className="h-fit min-w-0 overflow-hidden rounded-sm border border-navy/10 bg-navy text-white shadow-lg lg:sticky lg:top-28">
        {selected?.image ? (
          <div className="flex h-48 items-center justify-center bg-[#e8eef4] p-4 sm:h-56">
            <img
              key={selected.image}
              src={selected.image}
              alt={selected.name}
              className="max-h-full max-w-full object-contain"
            />
          </div>
        ) : null}
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-bold tracking-[0.18em] text-gold">BOOKING SUMMARY</p>
          <h2 className="mt-2 text-xl font-extrabold text-white">{selected?.name}</h2>
          <dl className="mt-5 space-y-3 text-sm text-white/90">
            <div className="flex justify-between gap-4">
              <dt>Days</dt>
              <dd className="font-semibold text-white">{days}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Type</dt>
              <dd className="font-semibold capitalize text-white">{rentalType}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Daily rate</dt>
              <dd className="font-semibold text-white">{selected ? formatUsd(selected.dailyRateUsd) : "—"}</dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-white/20 pt-4 text-base font-extrabold text-white">
              <dt>Estimated total</dt>
              <dd className="text-gold-light">{formatUsd(total)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            Rates in USD. Reserve now, then log in with the same email to pay. The first paying customer locks the car.
          </p>
          <button
            type="submit"
            disabled={pending || !selected}
            className="mt-6 w-full rounded-sm bg-gold py-3.5 text-sm font-extrabold tracking-[0.12em] text-navy hover:bg-gold-light disabled:opacity-60"
          >
            {pending ? "SUBMITTING…" : "RESERVE YOUR CAR"}
          </button>
          <RuralRouteNote className="mt-4 text-sm leading-relaxed text-white/75 [&_a]:font-semibold [&_a]:text-gold [&_a]:hover:text-gold-light" />
        </div>
      </aside>
    </form>
  );
}
