"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { AccountMenu, type AccountSession } from "@/components/AccountMenu";
import { CloseIcon, MenuIcon } from "@/components/Icons";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";

type Counts = {
  unpaid: number;
  paid: number;
  onHire: number;
  supportOpen: number;
  registrations: number;
};

type NavItem = {
  href: string;
  label: string;
  badge?: keyof Counts;
  match?: "exact" | "prefix";
};

type NavGroup = { title: string; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    title: "Operations",
    items: [
      { href: "/admin", label: "Bookings", match: "exact", badge: "paid" },
      { href: "/admin/tickets", label: "Support", badge: "supportOpen" },
      { href: "/admin/applications", label: "Registrations", badge: "registrations" },
    ],
  },
  {
    title: "Fleet",
    items: [
      { href: "/admin/vehicles", label: "Vehicles" },
      { href: "/admin/locations", label: "Locations" },
    ],
  },
  {
    title: "Website",
    items: [
      { href: "/admin/pages", label: "Pages" },
      { href: "/admin/content", label: "Content" },
      { href: "/admin/site", label: "Site settings" },
    ],
  },
];

const MOBILE_TABS: NavItem[] = [
  { href: "/admin", label: "Bookings", match: "exact", badge: "paid" },
  { href: "/admin/tickets", label: "Support", badge: "supportOpen" },
  { href: "/admin/applications", label: "Owners", badge: "registrations" },
  { href: "/admin/vehicles", label: "Fleet" },
];

function NavGlyph({ href, className = "h-4 w-4" }: { href: string; className?: string }) {
  switch (href) {
    case "/admin":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 7h16M4 12h10M4 17h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "/admin/tickets":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M5 7.5h14v9H8l-3 2.5V7.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case "/admin/applications":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M8 5h8v14H8V5Z" stroke="currentColor" strokeWidth="1.7" />
          <path d="M10 9h4M10 12h4M10 15h2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "/admin/vehicles":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 15.5V12l1.8-4.2A2 2 0 0 1 8.6 6.5h6.8a2 2 0 0 1 1.8 1.3L19 12v3.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="16" r="1.6" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16" cy="16" r="1.6" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "/admin/locations":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 20s5.5-5 5.5-9a5.5 5.5 0 1 0-11 0c0 4 5.5 9 5.5 9Z" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="12" cy="11" r="1.6" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "/admin/pages":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M7 4.5h7l3 3V19.5H7V4.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M14 4.5V8h3.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "/admin/content":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="4.5" y="5" width="15" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M8 9h8M8 12.5h8M8 16h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "/admin/site":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.7" />
          <path d="M5 12h14M12 5c2.2 2.4 2.2 11.6 0 14M12 5c-2.2 2.4-2.2 11.6 0 14" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    default:
      return null;
  }
}

function isActive(pathname: string, item: NavItem) {
  if (item.match === "exact") return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function SidebarNav({
  counts,
  onNavigate,
}: {
  counts: Counts;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <nav className="kd-scroll-y min-h-0 flex-1 px-3 py-5">
      <div className="flex flex-col gap-6">
      {NAV.map((group) => (
        <div key={group.title}>
          <p className="px-3 text-[10px] font-bold tracking-[0.18em] text-white/40">{group.title.toUpperCase()}</p>
          <ul className="mt-2 space-y-1">
            {group.items.map((item) => {
              const active = isActive(pathname, item);
              const badge = item.badge ? counts[item.badge] : 0;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={`group flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-white/10 text-gold shadow-[inset_3px_0_0_0_#c5a059]"
                        : "text-white/75 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span className={active ? "text-gold" : "text-white/55 group-hover:text-white/80"}>
                      <NavGlyph href={item.href} />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {badge > 0 ? (
                      <span className="rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-extrabold text-navy">
                        {badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      </div>
    </nav>
  );
}

export function AdminShell({
  children,
  session,
  counts,
}: {
  children: ReactNode;
  session: AccountSession;
  counts: Counts;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const attention = counts.paid + counts.registrations + counts.supportOpen;
  const moreActive = ["/admin/locations", "/admin/pages", "/admin/content", "/admin/site", "/admin/profile"].some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [mobileOpen]);

  const brand = (
    <Link href="/admin" className="flex items-center gap-3 px-4 py-5" onClick={() => setMobileOpen(false)}>
      <Image
        src="/kumusha-logo.png"
        alt="Kumusha Drive"
        width={120}
        height={80}
        className="h-9 w-auto object-contain brightness-110"
      />
      <div className="min-w-0 leading-tight">
        <p className="text-[10px] font-bold tracking-[0.2em] text-gold">COMMAND CENTER</p>
        <p className="truncate text-sm font-extrabold text-white">Kumusha Admin</p>
      </div>
    </Link>
  );

  return (
    <div data-admin-shell className="min-h-screen bg-[#e9eef3] text-ink">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-navy-deep lg:flex">
          {brand}
          <div className="mx-4 rounded-sm border border-white/10 bg-white/5 px-3 py-2.5">
            <p className="text-[10px] font-bold tracking-[0.16em] text-white/45">LIVE QUEUE</p>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-lg font-extrabold text-white">{counts.paid}</p>
                <p className="text-[9px] font-semibold tracking-wide text-white/50">PAID</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-white">{counts.onHire}</p>
                <p className="text-[9px] font-semibold tracking-wide text-white/50">ON HIRE</p>
              </div>
              <div>
                <p className="text-lg font-extrabold text-gold">{attention}</p>
                <p className="text-[9px] font-semibold tracking-wide text-white/50">ACTION</p>
              </div>
            </div>
          </div>
          <SidebarNav counts={counts} />
          <div className="mt-auto border-t border-white/10 p-4">
            <Link
              href="/"
              target="_blank"
              className="flex items-center justify-between rounded-sm border border-white/10 px-3 py-2.5 text-xs font-bold tracking-wide text-white/80 hover:border-gold/40 hover:text-gold"
            >
              View public site
              <span aria-hidden>↗</span>
            </Link>
          </div>
        </aside>

        {mobileOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-navy-deep/60"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 flex w-[min(18rem,88vw)] flex-col bg-navy-deep pb-[env(safe-area-inset-bottom)] shadow-2xl [&>nav]:min-h-0">
              <div className="flex items-center justify-between pr-2 pt-[env(safe-area-inset-top)]">
                {brand}
                <button
                  type="button"
                  className="mr-3 inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10"
                  aria-label="Close menu"
                  onClick={() => setMobileOpen(false)}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="mx-4 mb-2 rounded-sm border border-white/10 bg-white/5 px-3 py-2.5 lg:hidden">
                <p className="text-[10px] font-bold tracking-[0.16em] text-white/45">LIVE QUEUE</p>
                <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-base font-extrabold text-white">{counts.paid}</p>
                    <p className="text-[9px] text-white/50">PAID</p>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-white">{counts.onHire}</p>
                    <p className="text-[9px] text-white/50">ON HIRE</p>
                  </div>
                  <div>
                    <p className="text-base font-extrabold text-gold">{attention}</p>
                    <p className="text-[9px] text-white/50">ACTION</p>
                  </div>
                </div>
              </div>
              <SidebarNav counts={counts} onNavigate={() => setMobileOpen(false)} />
              <div className="border-t border-white/10 p-4">
                <Link
                  href="/"
                  className="flex items-center justify-between rounded-sm border border-white/10 px-3 py-3 text-xs font-bold tracking-wide text-white/80"
                  onClick={() => setMobileOpen(false)}
                >
                  View public site
                  <span aria-hidden>↗</span>
                </Link>
              </div>
            </aside>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
            <div className="flex items-center gap-3 px-3 py-2.5 sm:px-6 lg:px-8">
              <button
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy lg:hidden"
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold tracking-[0.18em] text-gold-dark">KUMUSHA DRIVE</p>
                <p className="truncate text-sm font-extrabold text-navy sm:text-base">Command center</p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {counts.paid > 0 ? (
                  <Link href="/admin" className="rounded-sm bg-navy px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-white">
                    {counts.paid} awaiting keys
                  </Link>
                ) : null}
                {counts.registrations > 0 ? (
                  <Link
                    href="/admin/applications"
                    className="rounded-sm bg-gold px-2.5 py-1.5 text-[11px] font-bold tracking-wide text-navy"
                  >
                    {counts.registrations} owner apps
                  </Link>
                ) : null}
              </div>
              <AccountMenu tone="light" session={session} />
            </div>
          </header>

          <main className="flex-1 px-3 py-5 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-8 lg:px-8 lg:pb-8">
            <div className="mx-auto max-w-6xl">{children}</div>
          </main>

          <nav
            aria-label="Admin app"
            className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(10,34,57,0.1)] backdrop-blur-md lg:hidden"
          >
            <ul className="grid grid-cols-5 px-1 pt-1">
              {MOBILE_TABS.map((tab) => {
                const active = isActive(pathname, tab);
                const badge = tab.badge ? counts[tab.badge] : 0;
                return (
                  <li key={tab.href}>
                    <Link
                      href={tab.href}
                      className={`relative flex min-h-[3.65rem] flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
                        active ? "text-navy" : "text-navy/45"
                      }`}
                    >
                      <span className={active ? "text-gold-dark" : ""}>
                        <NavGlyph href={tab.href} className="h-5 w-5" />
                      </span>
                      {tab.label}
                      {badge > 0 ? (
                        <span className="absolute right-[18%] top-1 min-w-[1rem] rounded-full bg-gold px-1 text-center text-[9px] font-extrabold text-navy">
                          {badge}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
              <li>
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className={`flex min-h-[3.65rem] w-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
                    moreActive ? "text-navy" : "text-navy/45"
                  }`}
                >
                  <MenuIcon className={`h-5 w-5 ${moreActive ? "text-gold-dark" : ""}`} />
                  More
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
