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
    <div className="overflow-hidden rounded-sm bg-navy text-white shadow-2xl">
      <div className="flex flex-wrap border-b border-white/10">
        {RENTAL_TYPES.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setRentalType(tab.id)}
            className={`px-5 py-3 text-sm font-semibold tracking-wide ${
              rentalType === tab.id ? "bg-navy-mid text-gold" : "text-white/80 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 p-4 md:grid-cols-5 md:items-end md:p-5">
        <label className="block text-xs font-semibold tracking-widest text-white/70">
          PICK-UP LOCATION
          <span className="relative mt-1 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/50">
              <PinIcon />
            </span>
            <select
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full rounded-sm bg-white py-3 pl-9 pr-3 text-sm text-navy outline-none"
            >
              {locations.map((loc) => (
                <option key={loc.id} value={loc.name}>
                  {loc.name}
                </option>
              ))}
            </select>
          </span>
        </label>

        <label className="block text-xs font-semibold tracking-widest text-white/70">
          PICK-UP DATE
          <span className="relative mt-1 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/50">
              <CalendarIcon />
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
              className="w-full rounded-sm bg-white py-3 pl-9 pr-3 text-sm text-navy outline-none"
            />
          </span>
        </label>

        <label className="block text-xs font-semibold tracking-widest text-white/70">
          PICK-UP TIME
          <span className="relative mt-1 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/50">
              <ClockIcon />
            </span>
            <input
              type="time"
              required
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full rounded-sm bg-white py-3 pl-9 pr-3 text-sm text-navy outline-none"
            />
          </span>
        </label>

        <label className="block text-xs font-semibold tracking-widest text-white/70">
          DROP-OFF DATE
          <span className="relative mt-1 block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-navy/50">
              <CalendarIcon />
            </span>
            <input
              type="date"
              required
              min={minDropoff}
              value={dropoffDate}
              onChange={(e) => setDropoffDate(e.target.value)}
              className="w-full rounded-sm bg-white py-3 pl-9 pr-3 text-sm text-navy outline-none"
            />
          </span>
        </label>

        <button
          type="submit"
          className="w-full whitespace-nowrap rounded-sm bg-gold px-3 py-3.5 text-sm font-extrabold tracking-[0.08em] text-navy hover:bg-gold-light"
        >
          CHECK AVAILABILITY
        </button>
      </form>
      <div className="border-t border-white/10 px-4 py-3 md:px-5">
        <RuralRouteNote className="text-xs leading-relaxed text-white/70 [&_a]:text-gold [&_a]:hover:text-gold-light" />
      </div>
    </div>
  );
}
