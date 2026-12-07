"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { RENTAL_TYPES } from "@/lib/constants";
import { CalendarIcon, ClockIcon, PinIcon } from "./Icons";
import { RuralRouteNote } from "./RuralRouteNote";

type LocationOption = { id: string; name: string };

type Props = {
  locations: LocationOption[];
  defaults?: {
    rentalType?: string;
    location?: string;
    pickupDate?: string;
    pickupTime?: string;
    dropoffDate?: string;
  };
};

const field =
  "booking-field w-full min-w-0 rounded-sm border-2 border-navy/15 bg-white py-3.5 pl-10 pr-3 text-[15px] font-semibold text-navy shadow-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30 sm:text-sm";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function plusDaysIso(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function BookingWidget({ locations, defaults }: Props) {
  const router = useRouter();
  const [rentalType, setRentalType] = useState(defaults?.rentalType || "daily");
  const [location, setLocation] = useState(
    defaults?.location ||
      locations.find((loc) => loc.name.includes("RG Mugabe"))?.name ||
      locations[0]?.name ||
      "",
  );
  const [pickupDate, setPickupDate] = useState(defaults?.pickupDate || todayIso());
  const [pickupTime, setPickupTime] = useState(defaults?.pickupTime || "09:00");
  const [dropoffDate, setDropoffDate] = useState(defaults?.dropoffDate || plusDaysIso(3));

  const minDropoff = useMemo(() => pickupDate, [pickupDate]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      type: rentalType,
      location,
      pickup: pickupDate,
      time: pickupTime,
      dropoff: dropoffDate,
    });
    router.push(`/vehicles?${params.toString()}`);
  }

  return (
    <div className="overflow-hidden rounded-sm border border-navy/10 bg-navy text-white shadow-[0_18px_50px_rgba(6,21,37,0.35)]">
      <div className="flex flex-col gap-1 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
        <div>
          <p className="text-[11px] font-bold tracking-[0.18em] text-gold">STEP 1 · FIND A CAR</p>
          <h2 className="mt-1 text-lg font-extrabold tracking-wide text-white sm:text-xl">
            Book your Kumusha hire
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-white/85">
          Choose dates and pick-up point. We will show cars ready for diaspora and corporate travel.
        </p>
      </div>

      <div className="grid grid-cols-3 border-b border-white/10 bg-navy-deep/40">
        {RENTAL_TYPES.map((tab) => {
          const active = rentalType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setRentalType(tab.id)}
              className={`px-2 py-3.5 text-[12px] font-bold tracking-wide sm:px-5 sm:text-sm ${
                active
                  ? "bg-navy-mid text-gold shadow-[inset_0_-3px_0_0_#c5a059]"
                  : "text-white/75 hover:bg-white/5 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 p-4 sm:grid-cols-2 md:grid-cols-5 md:items-end md:gap-3 md:p-5">
        <label className="block min-w-0 text-[11px] font-bold tracking-[0.14em] text-white sm:col-span-2 md:col-span-1">
          PICK-UP LOCATION
          <span className="relative mt-2 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy">
              <PinIcon className="h-[18px] w-[18px]" />
            </span>
            <select required value={location} onChange={(e) => setLocation(e.target.value)} className={field}>
              {locations.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="block min-w-0 text-[11px] font-bold tracking-[0.14em] text-white">
          PICK-UP DATE
          <span className="relative mt-2 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy">
              <CalendarIcon className="h-[18px] w-[18px]" />
            </span>
            <input
              type="date"
              required
              min={todayIso()}
              value={pickupDate}
              onChange={(e) => {
                setPickupDate(e.target.value);
                if (e.target.value > dropoffDate) setDropoffDate(e.target.value);
              }}
              className={field}
            />
          </span>
        </label>

        <label className="block min-w-0 text-[11px] font-bold tracking-[0.14em] text-white">
          PICK-UP TIME
          <span className="relative mt-2 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy">
              <ClockIcon className="h-[18px] w-[18px]" />
            </span>
            <input
              type="time"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className={field}
            />
          </span>
        </label>

        <label className="block min-w-0 text-[11px] font-bold tracking-[0.14em] text-white">
          DROP-OFF DATE
          <span className="relative mt-2 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy">
              <CalendarIcon className="h-[18px] w-[18px]" />
            </span>
            <input
              type="date"
              required
              min={minDropoff}
              value={dropoffDate}
              onChange={(e) => setDropoffDate(e.target.value)}
              className={field}
            />
          </span>
        </label>

        <button
          type="submit"
          className="w-full rounded-sm bg-gold px-3 py-4 text-sm font-extrabold tracking-[0.1em] text-navy shadow-sm hover:bg-gold-light sm:col-span-2 md:col-span-1 md:py-3.5"
        >
          CHECK AVAILABILITY
        </button>
      </form>
      <div className="border-t border-white/10 bg-navy-deep/50 px-4 py-3.5 md:px-5">
        <RuralRouteNote className="text-sm leading-relaxed text-white/80 [&_a]:font-semibold [&_a]:text-gold [&_a]:hover:text-gold-light" />
      </div>
    </div>
  );
}
