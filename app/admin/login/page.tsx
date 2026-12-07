"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: form.get("email"),
        password: form.get("password"),
      }),
    });
    setPending(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Login failed");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4">
      <div className="w-full max-w-md rounded-sm bg-white p-8">
        <Image src="/kumusha-logo.png" alt="Kumusha Drive" width={240} height={160} className="mx-auto h-16 w-auto object-contain sm:h-[4.5rem]" />
        <h1 className="mt-6 text-center text-lg font-extrabold tracking-widest text-navy">STAFF LOGIN</h1>
        {error ? <p className="mt-4 rounded-sm bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block text-xs font-bold tracking-widest text-muted">
            EMAIL
            <input
              name="email"
              type="email"
              required
              autoComplete="username"
              defaultValue="admin@kumushadrive.co.zw"
              suppressHydrationWarning
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm"
            />
          </label>
          <label className="block text-xs font-bold tracking-widest text-muted">
            PASSWORD
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
              suppressHydrationWarning
              className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm"
            />
          </label>
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-sm bg-navy py-3 text-sm font-bold tracking-widest text-white disabled:opacity-60"
          >
            {pending ? "SIGNING IN…" : "SIGN IN"}
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-muted">
          Renters use Account login. Owners use the Owner portal. This page is for Kumusha staff only.
        </p>
      </div>
    </div>
  );
}
