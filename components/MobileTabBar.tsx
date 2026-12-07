"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AccountSession } from "./AccountMenu";
import { PinIcon, UserIcon } from "./Icons";

function HomeGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4.5 11 12 4.5 19.5 11V19a1.5 1.5 0 0 1-1.5 1.5h-4.2v-5h-3.6v5H6A1.5 1.5 0 0 1 4.5 19V11Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function CarGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 15.5V12l1.8-4.2A2 2 0 0 1 8.6 6.5h6.8a2 2 0 0 1 1.8 1.3L19 12v3.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx="8" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="16" cy="16" r="1.5" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

function BookGlyph({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 5h8v14H8V5Z" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10 9h4M10 12h4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function MobileTabBar({
  customer,
  owner,
}: {
  customer: AccountSession | null;
  owner: AccountSession | null;
}) {
  const pathname = usePathname();
  const onOwner = pathname.startsWith("/owners");
  const accountHref = onOwner
    ? owner
      ? "/owners"
      : "/owners/login"
    : customer
      ? "/account"
      : "/account/login";
  const accountActive = onOwner
    ? pathname.startsWith("/owners")
    : pathname.startsWith("/account");

  const tabs = [
    {
      href: "/",
      label: "Home",
      active: pathname === "/",
      icon: <HomeGlyph />,
    },
    {
      href: "/vehicles",
      label: "Fleet",
      active: pathname.startsWith("/vehicles"),
      icon: <CarGlyph />,
    },
    {
      href: "/book",
      label: "Book",
      active: pathname.startsWith("/book"),
      icon: <BookGlyph />,
      primary: true,
    },
    {
      href: onOwner ? "/owners/vehicles/new" : "/list-your-car",
      label: onOwner ? "Add car" : "List",
      active: pathname.startsWith("/list-your-car") || pathname.startsWith("/owners/vehicles"),
      icon: <PinIcon className="h-5 w-5" />,
    },
    {
      href: accountHref,
      label: onOwner ? "Owner" : "Account",
      active: accountActive && !pathname.startsWith("/owners/vehicles"),
      icon: <UserIcon className="h-5 w-5" />,
    },
  ];

  return (
    <nav
      aria-label="App"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy/10 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_rgba(10,34,57,0.08)] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 px-1 pt-1">
        {tabs.map((tab) => (
          <li key={tab.href} className="flex justify-center">
            <Link
              href={tab.href}
              className={`relative flex min-h-[3.5rem] w-full flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-bold tracking-wide ${
                tab.primary
                  ? "text-navy"
                  : tab.active
                    ? "text-navy"
                    : "text-navy/45"
              }`}
            >
              {tab.primary ? (
                <span className="-mt-5 mb-0.5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold text-navy shadow-lg ring-4 ring-white">
                  {tab.icon}
                </span>
              ) : (
                <span className={tab.active ? "text-gold-dark" : ""}>{tab.icon}</span>
              )}
              <span className={tab.primary ? "text-navy" : undefined}>{tab.label}</span>
              {tab.active && !tab.primary ? (
                <span className="absolute top-1 h-1 w-1 rounded-full bg-gold" aria-hidden />
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
