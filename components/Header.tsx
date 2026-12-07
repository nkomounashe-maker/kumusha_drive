"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";
import { AccountMenu, AccountMenuMobile, type AccountSession } from "./AccountMenu";
import { useCurrency, type Currency } from "./CurrencyProvider";
import { CloseIcon, CurrencyIcon, MailIcon, MenuIcon, PhoneIcon, PinIcon } from "./Icons";

type Company = { name: string; phone: string; email: string; city: string };
type NavItem = { href: string; label: string };

function displayLabel(label: string) {
  return label
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function pickSession(
  pathname: string,
  customer: AccountSession | null,
  owner: AccountSession | null,
): AccountSession | null {
  if (pathname.startsWith("/owners")) return owner || customer;
  if (pathname.startsWith("/account")) return customer || owner;
  return customer || owner;
}

export function Header({
  company,
  nav,
  customer = null,
  owner = null,
}: {
  company: Company;
  nav: NavItem[];
  customer?: AccountSession | null;
  owner?: AccountSession | null;
}) {
  const pathname = usePathname();
  const { currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const session = pickSession(pathname, customer, owner);

  const primaryNav = useMemo(() => nav.filter((item) => item.href !== "/"), [nav]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [open]);

  return (
    <header className="sticky top-0 z-50 pt-[env(safe-area-inset-top)]">
      {/* Desktop / tablet utility strip */}
      <div className="hidden bg-navy text-white sm:block">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 text-[12px] sm:px-6 sm:text-[13px]">
          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1.5">
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 font-medium text-white hover:text-gold-light"
            >
              <PhoneIcon className="h-4 w-4 shrink-0 text-gold" />
              <span>{company.phone}</span>
            </a>
            <span className="hidden h-3 w-px bg-white/20 md:block" aria-hidden />
            <a
              href={`mailto:${company.email}`}
              className="hidden items-center gap-2 font-medium text-white hover:text-gold-light md:inline-flex"
            >
              <MailIcon className="h-4 w-4 shrink-0 text-gold" />
              <span>{company.email}</span>
            </a>
            <span className="hidden h-3 w-px bg-white/20 lg:block" aria-hidden />
            <span className="hidden items-center gap-2 font-medium text-white/90 lg:inline-flex">
              <PinIcon className="h-4 w-4 shrink-0 text-gold" />
              {company.city}
            </span>
          </div>
          <label className="inline-flex items-center gap-2 font-medium text-white">
            <CurrencyIcon className="h-4 w-4 text-gold" />
            <span className="sr-only">Currency</span>
            <select
              id="currency-desktop"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as Currency)}
              suppressHydrationWarning
              className="rounded-sm border border-white/25 bg-navy-mid px-2.5 py-1 text-[12px] font-semibold text-white outline-none focus:border-gold"
            >
              <option value="USD">USD</option>
              <option value="ZWL">ZWL</option>
            </select>
          </label>
        </div>
      </div>

      {/* App-style top bar */}
      <div className="border-b border-navy/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2 sm:gap-5 sm:px-6 sm:py-3">
          <Link href="/" className="flex min-w-0 shrink-0 items-center" onClick={() => setOpen(false)}>
            <Image
              src="/kumusha-logo.png"
              alt={`${company.name} logo`}
              width={240}
              height={160}
              className="h-10 w-auto max-w-[120px] object-contain sm:h-14 sm:max-w-[180px] md:h-16"
              priority
            />
          </Link>

          <nav aria-label="Primary" className="hidden min-w-0 flex-1 items-center justify-center gap-1 xl:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-2.5 py-2 text-[13px] font-semibold tracking-wide transition ${
                  isActive(item.href)
                    ? "bg-fog text-navy ring-1 ring-gold/50"
                    : "text-navy/75 hover:bg-fog hover:text-navy"
                }`}
              >
                {displayLabel(item.label)}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-3">
            <a
              href={`tel:${company.phone.replace(/\s/g, "")}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-fog text-navy sm:hidden"
              aria-label="Call Kumusha"
            >
              <PhoneIcon className="h-5 w-5 text-gold-dark" />
            </a>
            <label className="inline-flex h-11 items-center gap-1 rounded-full bg-fog px-2.5 text-[11px] font-bold text-navy sm:hidden">
              <CurrencyIcon className="h-3.5 w-3.5 text-gold-dark" />
              <select
                id="currency-mobile"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as Currency)}
                suppressHydrationWarning
                className="bg-transparent font-bold outline-none"
              >
                <option value="USD">USD</option>
                <option value="ZWL">ZWL</option>
              </select>
            </label>
            <div className="hidden md:block">
              <AccountMenu session={session} />
            </div>
            <Link
              href="/book"
              className="hidden rounded-sm bg-gold px-4 py-2.5 text-[12px] font-extrabold tracking-[0.12em] text-navy shadow-sm hover:bg-gold-light sm:inline-flex lg:px-5 lg:text-[13px]"
            >
              BOOK NOW
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy hover:bg-fog xl:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

      </div>

      {open ? (
        <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="absolute inset-0 bg-navy-deep/50"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-0 top-0 flex max-h-[min(92dvh,100%)] flex-col bg-white pt-[env(safe-area-inset-top)] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-navy/10 px-3 py-2">
              <p className="text-[11px] font-bold tracking-[0.16em] text-navy/55">MENU</p>
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <CloseIcon />
              </button>
            </div>
            <nav
              aria-label="Mobile"
              className="kd-scroll-y min-h-0 flex-1 px-4 py-4 pb-[calc(5.5rem+env(safe-area-inset-bottom))]"
            >
              <div className="flex flex-col gap-1">
                {primaryNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-sm px-3 py-3.5 text-[16px] font-semibold ${
                      isActive(item.href) ? "bg-fog text-navy ring-1 ring-gold/40" : "text-navy"
                    }`}
                  >
                    {displayLabel(item.label)}
                  </Link>
                ))}
                <AccountMenuMobile session={session} onNavigate={() => setOpen(false)} />
                <Link
                  href="/book"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-sm bg-gold px-4 py-4 text-center text-sm font-extrabold tracking-widest text-navy"
                >
                  BOOK NOW
                </Link>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
