"use client";

import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatMoney } from "@/lib/pricing";
import { useCurrency } from "./CurrencyProvider";
import { FuelIcon, GearIcon, SeatIcon } from "./Icons";

export type VehicleCardData = {
  name: string;
  slug: string;
  category: string;
  transmission: string;
  fuel: string;
  seats: number;
  dailyRateUsd: number;
  image: string;
};

type Props = {
  vehicle: VehicleCardData;
  search?: string;
};

export function VehicleCard({ vehicle, search }: Props) {
  const { currency } = useCurrency();
  const href = search ? `/vehicles/${vehicle.slug}?${search}` : `/vehicles/${vehicle.slug}`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-black/8 bg-white shadow-sm">
      <div className="relative h-52 bg-[#eef1f4]">
        <div className="absolute inset-4">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            fill
            className="object-contain"
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
        </div>
        <span className="absolute left-3 top-3 rounded-sm bg-navy/90 px-2 py-1 text-[10px] font-bold tracking-widest text-gold">
          {CATEGORY_LABELS[vehicle.category] ?? vehicle.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-bold text-navy">{vehicle.name}</h3>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <GearIcon /> {vehicle.transmission}
          </span>
          <span className="inline-flex items-center gap-1">
            <FuelIcon /> {vehicle.fuel}
          </span>
          <span className="inline-flex items-center gap-1">
            <SeatIcon /> {vehicle.seats} Seats
          </span>
        </div>
        <p className="mt-4 text-sm font-bold text-navy">
          FROM {formatMoney(vehicle.dailyRateUsd, currency)} <span className="font-medium text-muted">/ day</span>
        </p>
        <Link
          href={href}
          className="mt-4 inline-block rounded-sm border border-navy px-4 py-2 text-center text-xs font-bold tracking-[0.12em] text-navy hover:bg-navy hover:text-white"
        >
          VIEW DETAILS
        </Link>
      </div>
    </article>
  );
}
