"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function AuthForm({
  mode,
  nextPath,
  defaultEmail,
}: {
  mode: "login" | "register";
  nextPath: string;
  defaultEmail?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(e.currentTarget);
    const payload =
      mode === "register"
        ? {
            name: String(form.get("name") || ""),
            email: String(form.get("email") || ""),
            phone: String(form.get("phone") || ""),
            password: String(form.get("password") || ""),
          }
        : {
            email: String(form.get("email") || ""),
            password: String(form.get("password") || ""),
          };
    const res = await fetch(mode === "register" ? "/api/auth/register" : "/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setPending(false);
    if (!res.ok) {
      setError(data.error || "Could not continue.");
      return;
    }
    router.push(nextPath);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error ? <p className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      {mode === "register" ? (
        <>
          <label className="block text-xs font-bold tracking-widest text-muted">
            FULL NAME
            <input name="name" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
          <label className="block text-xs font-bold tracking-widest text-muted">
            PHONE
            <input name="phone" className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
          </label>
        </>
      ) : null}
      <label className="block text-xs font-bold tracking-widest text-muted">
        EMAIL
        <input
          name="email"
          type="email"
          required
          defaultValue={defaultEmail || ""}
          className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm"
        />
      </label>
      <label className="block text-xs font-bold tracking-widest text-muted">
        PASSWORD
        <input
          name="password"
          type="password"
          required
          minLength={mode === "register" ? 8 : undefined}
          className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm"
        />
      </label>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-sm bg-navy py-3 text-sm font-extrabold tracking-[0.12em] text-white disabled:opacity-60"
      >
        {pending ? "PLEASE WAIT…" : mode === "register" ? "CREATE ACCOUNT" : "LOG IN"}
      </button>
      <p className="text-center text-sm text-muted">
        {mode === "register" ? (
          <>
            Already have an account?{" "}
            <Link className="font-semibold text-navy underline" href={`/account/login?next=${encodeURIComponent(nextPath)}`}>
              Log in
            </Link>
          </>
        ) : (
          <>
            New here?{" "}
            <Link className="font-semibold text-navy underline" href={`/account/register?next=${encodeURIComponent(nextPath)}`}>
              Create an account
            </Link>
          </>
        )}
      </p>
      {mode === "login" ? (
        <p className="text-center text-xs text-muted">
          Staff?{" "}
          <Link className="font-semibold text-navy underline" href="/admin/login">
            Agent login
          </Link>
          {" · "}
          Car owner?{" "}
          <Link className="font-semibold text-navy underline" href="/owners/login">
            Owner portal
          </Link>
        </p>
      ) : null}
    </form>
  );
}
