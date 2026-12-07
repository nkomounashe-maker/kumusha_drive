"use client";

import { useEffect, type ReactNode } from "react";
import { lockBodyScroll, unlockBodyScroll } from "@/lib/scroll-lock";

export function ConfirmCard({
  open,
  title,
  detail,
  confirmLabel = "Confirm",
  danger,
  pending,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  detail?: string;
  confirmLabel?: string;
  danger?: boolean;
  pending?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onCancel();
    }
    document.addEventListener("keydown", onKey);
    lockBodyScroll();
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockBodyScroll();
    };
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-navy-deep/45 p-4 sm:items-center">
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Dismiss" onClick={onCancel} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="relative w-full max-w-sm overflow-hidden rounded-sm border border-navy/10 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-navy/10 px-4 py-3">
          <div>
            <p id="confirm-title" className="text-sm font-extrabold text-navy">
              {title}
            </p>
            {detail ? <p className="mt-1 text-xs leading-relaxed text-muted">{detail}</p> : null}
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-navy/50 hover:bg-fog hover:text-navy"
            aria-label="Close"
          >
            <XGlyph />
          </button>
        </div>
        <div className="flex gap-2 p-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={pending}
            className="inline-flex h-11 flex-1 items-center justify-center rounded-sm border border-navy/15 text-navy disabled:opacity-50"
            aria-label="Cancel"
          >
            <XGlyph className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className={`inline-flex h-11 flex-1 items-center justify-center rounded-sm disabled:opacity-50 ${
              danger ? "bg-red-700 text-white" : "bg-navy text-white"
            }`}
            aria-label={confirmLabel}
            title={confirmLabel}
          >
            {pending ? <span className="text-xs">…</span> : <CheckGlyph className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

export function IconAction({
  label,
  onClick,
  disabled,
  tone = "navy",
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  tone?: "navy" | "gold" | "danger" | "muted";
  children: ReactNode;
}) {
  const tones = {
    navy: "border-navy/20 text-navy hover:bg-navy hover:text-white",
    gold: "border-gold/40 bg-gold/15 text-navy hover:bg-gold",
    danger: "border-red-200 text-red-700 hover:bg-red-700 hover:text-white",
    muted: "border-navy/10 text-navy/60 hover:bg-fog hover:text-navy",
  };

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition disabled:opacity-40 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}

export function PlusGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CheckGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m6.5 12.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function XGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m7 7 10 10M17 7 7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function KeyGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="9" cy="10" r="3.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11.5 12.5 18 19M15.5 16l2.5 2.5M14 17.5l2 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ReturnGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 8H5v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.5 11a7 7 0 1 0 1.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function TrashGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M5 8h14M9 8V6.5h6V8M9.5 11v6M12 11v6M14.5 11v6M7 8l.8 11h8.4L17 8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SaveGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 5h10l3 3v11H6V5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M9 5v4h7M9 18v-5h6v5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function StatusPill({ status }: { status: string }) {
  const tone =
    status === "paid" || status === "approved"
      ? "bg-gold/20 text-navy"
      : status === "on_hire"
        ? "bg-navy text-white"
        : status === "cancelled" || status === "rejected"
          ? "bg-red-50 text-red-700"
          : status === "completed"
            ? "bg-fog text-navy"
            : "bg-fog text-muted";

  return (
    <span className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${tone}`}>
      {status.replace("_", " ")}
    </span>
  );
}
