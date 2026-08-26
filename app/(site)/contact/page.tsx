"use client";

import { FormEvent, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { COMPANY } from "@/lib/constants";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <PageHero
        title="CONTACT US"
        subtitle="Call or WhatsApp about airport handover, corporate hire, or whether a route suits our fleet."
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="text-sm text-muted">
          <p>
            <strong className="text-navy">Phone:</strong> {COMPANY.phone}
          </p>
          <p className="mt-2">
            <strong className="text-navy">WhatsApp:</strong>{" "}
            <a className="text-navy underline" href={`https://wa.me/${COMPANY.whatsapp}`}>
              {COMPANY.phone}
            </a>
          </p>
          <p className="mt-2">
            <strong className="text-navy">Email:</strong> {COMPANY.email}
          </p>
          <p className="mt-2">
            <strong className="text-navy">Address:</strong> {COMPANY.address}
          </p>
        </div>
        {sent ? (
          <p className="rounded-sm bg-fog p-6 text-navy">Thank you. We have received your message and will reply shortly.</p>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block text-xs font-bold tracking-widest text-muted">
              NAME
              <input required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
            </label>
            <label className="block text-xs font-bold tracking-widest text-muted">
              EMAIL
              <input type="email" required className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
            </label>
            <label className="block text-xs font-bold tracking-widest text-muted">
              MESSAGE
              <textarea required rows={5} className="mt-1 w-full rounded-sm border border-black/15 px-3 py-3 text-sm" />
            </label>
            <button type="submit" className="rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white">
              SEND MESSAGE
            </button>
          </form>
        )}
      </div>
    </>
  );
}
