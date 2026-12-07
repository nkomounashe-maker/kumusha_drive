"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ConfirmCard, IconAction, PlusGlyph, SaveGlyph, TrashGlyph } from "./ConfirmCard";

const field =
  "mt-2 w-full rounded-sm border-2 border-navy/12 bg-white px-3.5 py-3 text-sm font-medium text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20";
const labelClass = "block text-[10px] font-bold tracking-[0.16em] text-muted";

type Item = { id: string; title: string; body: string; href: string; sortOrder: number };

export function ContentManager({
  kind,
  items,
  labels,
}: {
  kind: string;
  items: Item[];
  labels: { title?: string; body?: string; href?: string };
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind,
        title: String(form.get("title") || ""),
        body: String(form.get("body") || ""),
        href: String(form.get("href") || ""),
        sortOrder: Number(form.get("sortOrder") || items.length),
      }),
    });
    setPending(false);
    if (!res.ok) {
      setError("Could not add.");
      return;
    }
    e.currentTarget.reset();
    router.refresh();
  }

  async function save(item: Item, form: FormData) {
    setPending(true);
    await fetch(`/api/admin/content/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: String(form.get("title") || ""),
        body: String(form.get("body") || ""),
        href: String(form.get("href") || ""),
        sortOrder: Number(form.get("sortOrder") || 0),
      }),
    });
    setPending(false);
    router.refresh();
  }

  async function remove() {
    if (!deleteId) return;
    setPending(true);
    await fetch(`/api/admin/content/${deleteId}`, { method: "DELETE" });
    setPending(false);
    setDeleteId(null);
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-fog/50 px-5 py-4 sm:px-6">
          <div>
            <h3 className="text-sm font-extrabold tracking-wide text-navy">Add item</h3>
            <p className="mt-1 text-xs text-muted">New entry for this content group.</p>
          </div>
          <button
            type="submit"
            form={`create-${kind}`}
            disabled={pending}
            title="Add"
            aria-label="Add item"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-navy text-white disabled:opacity-50"
          >
            <PlusGlyph />
          </button>
        </div>
        <form id={`create-${kind}`} onSubmit={create} className="space-y-4 p-5 sm:p-6">
          {labels.title ? (
            <label className={labelClass}>
              {labels.title.toUpperCase()}
              <input
                name="title"
                placeholder={labels.title}
                className={field}
                required={Boolean(labels.title && kind !== "why")}
              />
            </label>
          ) : null}
          {labels.href ? (
            <label className={labelClass}>
              {labels.href.toUpperCase()}
              <input name="href" placeholder={labels.href} className={field} required />
            </label>
          ) : null}
          {labels.body ? (
            <label className={labelClass}>
              {labels.body.toUpperCase()}
              <textarea
                name="body"
                placeholder={labels.body}
                rows={3}
                className={field}
                required={kind === "why" || kind === "faq" || kind === "service"}
              />
            </label>
          ) : null}
          <label className={labelClass}>
            ORDER
            <input name="sortOrder" type="number" defaultValue={items.length} className={field} />
          </label>
        </form>
      </section>

      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={item.id}>
            <form
              className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm"
              onSubmit={(e) => {
                e.preventDefault();
                save(item, new FormData(e.currentTarget));
              }}
            >
              <div className="flex items-center justify-between gap-3 border-b border-navy/10 bg-fog/40 px-5 py-3 sm:px-6">
                <p className="text-[10px] font-bold tracking-[0.14em] text-muted">ITEM {index + 1}</p>
                <div className="flex gap-1.5">
                  <button
                    type="submit"
                    disabled={pending}
                    title="Save"
                    aria-label="Save item"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-navy text-white disabled:opacity-50"
                  >
                    <SaveGlyph />
                  </button>
                  <IconAction label="Delete" tone="danger" disabled={pending} onClick={() => setDeleteId(item.id)}>
                    <TrashGlyph />
                  </IconAction>
                </div>
              </div>
              <div className="space-y-4 p-5 sm:p-6">
                {labels.title ? (
                  <label className={labelClass}>
                    {labels.title.toUpperCase()}
                    <input name="title" defaultValue={item.title} className={field} />
                  </label>
                ) : (
                  <input type="hidden" name="title" value={item.title} />
                )}
                {labels.href ? (
                  <label className={labelClass}>
                    PATH
                    <input name="href" defaultValue={item.href} className={field} />
                  </label>
                ) : (
                  <input type="hidden" name="href" value={item.href} />
                )}
                {labels.body ? (
                  <label className={labelClass}>
                    {labels.body.toUpperCase()}
                    <textarea name="body" defaultValue={item.body} rows={3} className={field} />
                  </label>
                ) : (
                  <input type="hidden" name="body" value={item.body} />
                )}
                <label className={labelClass}>
                  ORDER
                  <input name="sortOrder" type="number" defaultValue={item.sortOrder} className={field} />
                </label>
              </div>
            </form>
          </li>
        ))}
      </ul>

      <ConfirmCard
        open={Boolean(deleteId)}
        title="Remove item?"
        detail="This content will leave the public site."
        confirmLabel="Delete"
        danger
        pending={pending}
        onCancel={() => setDeleteId(null)}
        onConfirm={remove}
      />
    </div>
  );
}
