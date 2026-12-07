"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { UserIcon } from "./Icons";

export type AccountSession = {
  role: "customer" | "owner" | "admin";
  name: string;
  email?: string;
};

const ROLE_CONFIG = {
  customer: {
    label: "Renter",
    profileHref: "/account",
    profileLabel: "My profile",
    logoutAction: "/api/auth/logout",
    loginHref: "/account/login",
  },
  owner: {
    label: "Owner",
    profileHref: "/owners",
    profileLabel: "My profile",
    logoutAction: "/api/owners/auth/logout",
    loginHref: "/owners/login",
  },
  admin: {
    label: "Agent",
    profileHref: "/admin/profile",
    profileLabel: "My profile",
    logoutAction: "/api/admin/logout",
    loginHref: "/admin/login",
  },
} as const;

export function AccountMenu({
  session,
  tone = "light",
}: {
  session: AccountSession | null;
  tone?: "light" | "dark";
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const trigger =
    tone === "dark"
      ? "inline-flex items-center gap-2 rounded-sm border border-white/20 px-2.5 py-2 text-[13px] font-semibold text-white hover:bg-white/10"
      : "inline-flex items-center gap-2 rounded-sm px-2.5 py-2 text-[13px] font-semibold text-navy/80 transition hover:bg-fog hover:text-navy";

  const panel =
    tone === "dark"
      ? "absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-sm border border-white/15 bg-navy-mid text-white shadow-xl"
      : "absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-sm border border-navy/10 bg-white text-navy shadow-xl";

  const item =
    tone === "dark"
      ? "block w-full px-4 py-2.5 text-left text-sm font-medium text-white hover:bg-white/10"
      : "block w-full px-4 py-2.5 text-left text-sm font-medium text-navy hover:bg-fog";

  if (!session) {
    return (
      <div className="relative" ref={rootRef}>
        <button
          type="button"
          className={trigger}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((v) => !v)}
        >
          <UserIcon className={`h-4 w-4 ${tone === "dark" ? "text-gold" : "text-gold-dark"}`} />
          Log in
        </button>
        {open ? (
          <div id={menuId} role="menu" className={panel}>
            <p className={`px-4 pt-3 pb-1 text-[10px] font-bold tracking-[0.14em] ${tone === "dark" ? "text-gold" : "text-muted"}`}>
              CHOOSE ACCOUNT
            </p>
            <Link href="/account/login" role="menuitem" className={item} onClick={() => setOpen(false)}>
              Renter login
            </Link>
            <Link href="/owners/login" role="menuitem" className={item} onClick={() => setOpen(false)}>
              Owner login
            </Link>
            <Link href="/admin/login" role="menuitem" className={item} onClick={() => setOpen(false)}>
              Agent login
            </Link>
          </div>
        ) : null}
      </div>
    );
  }

  const config = ROLE_CONFIG[session.role];
  const firstName = session.name.split(/\s+/)[0] || session.name;

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className={`${trigger} ${tone === "light" && open ? "bg-fog text-navy ring-1 ring-gold/50" : ""}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <UserIcon className={`h-4 w-4 ${tone === "dark" ? "text-gold" : "text-gold-dark"}`} />
        <span className="max-w-[7rem] truncate">{firstName}</span>
      </button>
      {open ? (
        <div id={menuId} role="menu" className={panel}>
          <div className={`border-b px-4 py-3 ${tone === "dark" ? "border-white/10" : "border-navy/10"}`}>
            <p className="truncate text-sm font-bold">{session.name}</p>
            {session.email ? (
              <p className={`truncate text-xs ${tone === "dark" ? "text-white/70" : "text-muted"}`}>{session.email}</p>
            ) : null}
            <p className={`mt-1 text-[10px] font-bold tracking-[0.14em] ${tone === "dark" ? "text-gold" : "text-gold-dark"}`}>
              {config.label.toUpperCase()}
            </p>
          </div>
          <Link href={config.profileHref} role="menuitem" className={item} onClick={() => setOpen(false)}>
            {config.profileLabel}
          </Link>
          <form action={config.logoutAction} method="post">
            <button type="submit" role="menuitem" className={item}>
              Log out
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
}

export function AccountMenuMobile({
  session,
  onNavigate,
}: {
  session: AccountSession | null;
  onNavigate?: () => void;
}) {
  if (!session) {
    return (
      <div className="mt-2 space-y-1 border-t border-navy/10 pt-3">
        <p className="px-3 text-[10px] font-bold tracking-[0.14em] text-muted">LOG IN</p>
        <Link href="/account/login" onClick={onNavigate} className="block rounded-sm px-3 py-3 text-[15px] font-semibold text-navy">
          Renter login
        </Link>
        <Link href="/owners/login" onClick={onNavigate} className="block rounded-sm px-3 py-3 text-[15px] font-semibold text-navy">
          Owner login
        </Link>
        <Link href="/admin/login" onClick={onNavigate} className="block rounded-sm px-3 py-3 text-[15px] font-semibold text-navy">
          Agent login
        </Link>
      </div>
    );
  }

  const config = ROLE_CONFIG[session.role];
  return (
    <div className="mt-2 space-y-1 border-t border-navy/10 pt-3">
      <div className="px-3 py-2">
        <p className="text-sm font-bold text-navy">{session.name}</p>
        {session.email ? <p className="text-xs text-muted">{session.email}</p> : null}
        <p className="mt-1 text-[10px] font-bold tracking-[0.14em] text-gold-dark">{config.label.toUpperCase()}</p>
      </div>
      <Link
        href={config.profileHref}
        onClick={onNavigate}
        className="block rounded-sm px-3 py-3 text-[15px] font-semibold text-navy"
      >
        My profile
      </Link>
      <form action={config.logoutAction} method="post">
        <button type="submit" className="w-full rounded-sm px-3 py-3 text-left text-[15px] font-semibold text-navy">
          Log out
        </button>
      </form>
    </div>
  );
}
