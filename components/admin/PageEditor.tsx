"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { SaveGlyph } from "./ConfirmCard";

const field =
  "mt-2 w-full rounded-sm border-2 border-navy/12 bg-white px-3.5 py-3 text-sm font-medium text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";
const labelClass = "block text-[10px] font-bold tracking-[0.16em] text-muted";

export function PageEditor({
  slug,
  title,
  subtitle,
  body,
}: {
  slug: string;
  title: string;
  subtitle: string;
  body: string;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    const form = new FormData(e.currentTarget);
    await fetch(`/api/admin/pages/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: String(form.get("title") || ""),
        subtitle: String(form.get("subtitle") || ""),
        body: String(form.get("body") || ""),
      }),
    });
    setPending(false);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
          <h2 className="text-sm font-extrabold tracking-wide text-navy">Headings</h2>
          <p className="mt-1 text-xs text-muted">Title and subtitle shown on the public page hero.</p>
        </div>
        <div className="space-y-5 p-5 sm:p-6">
          <label className={labelClass}>
            TITLE
            <input name="title" defaultValue={title} className={field} />
          </label>
          <label className={labelClass}>
            SUBTITLE
            <input name="subtitle" defaultValue={subtitle} placeholder="Optional supporting line" className={field} />
          </label>
        </div>
      </section>

      <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
          <h2 className="text-sm font-extrabold tracking-wide text-navy">Body</h2>
          <p className="mt-1 text-xs text-muted">Separate paragraphs with a blank line.</p>
        </div>
        <div className="p-5 sm:p-6">
          <label className={labelClass}>
            CONTENT
            <textarea
              name="body"
              defaultValue={body}
              rows={14}
              placeholder="Write the page content…"
              className={`${field} min-h-[16rem] leading-relaxed`}
            />
          </label>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={pending}
          title="Save"
          aria-label="Save page"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-navy text-white shadow-sm disabled:opacity-50"
        >
          {pending ? "…" : <SaveGlyph className="h-5 w-5" />}
        </button>
      </div>
    </form>
  );
}
