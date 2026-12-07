"use client";

import { FormEvent, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { SaveGlyph } from "./ConfirmCard";

const field =
  "mt-2 w-full rounded-sm border-2 border-navy/12 bg-white px-3.5 py-3 text-sm font-medium text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";
const labelClass = "block text-[10px] font-bold tracking-[0.16em] text-muted";

type Setting = {
  name: string;
  tagline: string;
  phone: string;
  phoneAlt: string;
  email: string;
  city: string;
  address: string;
  whatsapp: string;
  facebookUrl: string;
  instagramUrl: string;
  footerBlurb: string;
  homeKicker: string;
  homeHeadline: string;
  homeIntro: string;
  whyTitle: string;
};

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
      <div className="border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
        <h2 className="text-sm font-extrabold tracking-wide text-navy">{title}</h2>
        {hint ? <p className="mt-1 text-xs leading-relaxed text-muted">{hint}</p> : null}
      </div>
      <div className="grid gap-5 p-5 sm:grid-cols-2 sm:gap-6 sm:p-6">{children}</div>
    </section>
  );
}

export function SiteForm({ setting }: { setting: Setting }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    await fetch("/api/admin/site", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(form.entries())),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <Section title="Company" hint="Brand name and tagline shown across the site.">
        <label className={`${labelClass} sm:col-span-2`}>
          COMPANY NAME
          <input name="name" defaultValue={setting.name} className={field} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          TAGLINE
          <input name="tagline" defaultValue={setting.tagline} className={field} />
        </label>
      </Section>

      <Section title="Contact" hint="Phone, email, and address in the header and footer.">
        <label className={labelClass}>
          PHONE
          <input name="phone" defaultValue={setting.phone} className={field} />
        </label>
        <label className={labelClass}>
          ALT PHONE
          <input name="phoneAlt" defaultValue={setting.phoneAlt} className={field} />
        </label>
        <label className={labelClass}>
          EMAIL
          <input name="email" type="email" defaultValue={setting.email} className={field} />
        </label>
        <label className={labelClass}>
          CITY (HEADER)
          <input name="city" defaultValue={setting.city} className={field} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          ADDRESS
          <input name="address" defaultValue={setting.address} className={field} />
        </label>
        <label className={labelClass}>
          WHATSAPP DIGITS
          <input name="whatsapp" defaultValue={setting.whatsapp} className={field} />
        </label>
      </Section>

      <Section title="Social" hint="Links in the footer.">
        <label className={labelClass}>
          FACEBOOK URL
          <input name="facebookUrl" defaultValue={setting.facebookUrl} className={field} />
        </label>
        <label className={labelClass}>
          INSTAGRAM URL
          <input name="instagramUrl" defaultValue={setting.instagramUrl} className={field} />
        </label>
      </Section>

      <Section title="Homepage" hint="Headings and intro on the public home page.">
        <label className={`${labelClass} sm:col-span-2`}>
          FLEET HEADING
          <input name="homeKicker" defaultValue={setting.homeKicker} className={field} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          STORY HEADING
          <input name="homeHeadline" defaultValue={setting.homeHeadline} className={field} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          WHY-CHOOSE HEADING
          <input name="whyTitle" defaultValue={setting.whyTitle} className={field} />
        </label>
        <label className={`${labelClass} sm:col-span-2`}>
          HOMEPAGE INTRO
          <textarea name="homeIntro" rows={4} defaultValue={setting.homeIntro} className={field} />
        </label>
      </Section>

      <Section title="Footer" hint="Short blurb under the logo.">
        <label className={`${labelClass} sm:col-span-2`}>
          FOOTER BLURB
          <textarea name="footerBlurb" rows={3} defaultValue={setting.footerBlurb} className={field} />
        </label>
      </Section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={pending}
          title="Save"
          aria-label="Save site"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-white shadow-sm disabled:opacity-50"
        >
          {pending ? "…" : <SaveGlyph className="h-5 w-5" />}
        </button>
      </div>
    </form>
  );
}
