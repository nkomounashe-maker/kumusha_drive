"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { COMPANY } from "@/lib/constants";
import { useCurrency, type Currency } from "./CurrencyProvider";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";

const NAV = [
  { href: "/", label: "HOME" },
  { href: "/vehicles", label: "VEHICLES" },
  { href: "/services", label: "SERVICES" },
  { href: "/locations", label: "LOCATIONS" },
  { href: "/about", label: "ABOUT US" },
  { href: "/contact", label: "CONTACT" },
];

export function Header() {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy text-white text-[12px] tracking-wide">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-gold-light">
              <PhoneIcon />
              <span>{COMPANY.phone}</span>
            </a>
            <a href={`mailto:${COMPANY.email}`} className="hidden items-center gap-1.5 sm:inline-flex hover:text-gold-light">
              <MailIcon />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <PinIcon />
              {COMPANY.city}
            </span>
            <label className="sr-only" htmlFor="currency">
              Currency
            </label>
            <select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              className="rounded border border-white/20 bg-navy-mid px-2 py-0.5 text-white outline-none"
            >
              <option value="USD">USD</option>
              <option value="ZWL">ZWL</option>
            </select>
          </div>
        </div>
      </div>

      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <Image
              src="/kumusha-logo.png"
              alt={`${COMPANY.name} logo`}
              width={240}
              height={160}
              className="h-16 w-auto object-contain sm:h-[4.5rem]"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-4 md:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[12px] font-semibold tracking-[0.1em] ${
                  isActive(item.href)
                    ? "text-navy border-b-2 border-gold pb-1"
                    : "text-navy/80 hover:text-navy"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden rounded-sm bg-navy px-5 py-2.5 text-[13px] font-bold tracking-[0.14em] text-white hover:bg-navy-mid sm:inline-block"
            >
              BOOK NOW
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-navy/15 md:hidden"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="sr-only">Menu</span>
              <div className="space-y-1.5">
                <span className="block h-0.5 w-5 bg-navy" />
                <span className="block h-0.5 w-5 bg-navy" />
                <span className="block h-0.5 w-5 bg-navy" />
              </div>
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-black/5 bg-white px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-3">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm font-semibold tracking-widest ${isActive(item.href) ? "text-gold-dark" : "text-navy"}`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/book"
                onClick={() => setOpen(false)}
                className="rounded-sm bg-navy px-4 py-2 text-center text-sm font-bold tracking-widest text-white"
              >
                BOOK NOW
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
