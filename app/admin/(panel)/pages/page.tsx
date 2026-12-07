import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ensureSiteContent } from "@/lib/site";
import { prisma } from "@/lib/prisma";

const GROUPS: { title: string; slugs: string[] }[] = [
  { title: "Marketing", slugs: ["about", "services", "locations", "vehicles", "faq", "contact"] },
  { title: "Booking", slugs: ["book"] },
  { title: "Policies", slugs: ["terms", "privacy", "rental-policy"] },
];

export default async function AdminPagesIndex() {
  await ensureSiteContent();
  const pages = await prisma.pageContent.findMany({ orderBy: { slug: "asc" } });
  const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
  const grouped = new Set(GROUPS.flatMap((g) => g.slugs));
  const other = pages.filter((p) => !grouped.has(p.slug));

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Pages"
        description="Titles, subtitles, and body copy for public marketing and policy pages."
      />

      <div className="space-y-6">
        {GROUPS.map((group) => {
          const items = group.slugs.map((slug) => bySlug[slug]).filter(Boolean);
          if (!items.length) return null;
          return (
            <section key={group.title} className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
              <div className="border-b border-navy/10 bg-fog/50 px-5 py-3.5 sm:px-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-extrabold tracking-wide text-navy">{group.title}</h2>
                  <span className="text-[10px] font-bold tracking-[0.14em] text-muted">{items.length}</span>
                </div>
              </div>
              <ul className="divide-y divide-navy/5">
                {items.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/admin/pages/${page.slug}`}
                      className="flex items-center gap-4 px-5 py-4 transition hover:bg-fog/70 sm:px-6"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-navy">{page.title}</p>
                        {page.subtitle ? (
                          <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-muted">{page.subtitle}</p>
                        ) : null}
                        <p className="mt-2 inline-flex rounded-sm bg-fog px-2 py-0.5 font-mono text-[11px] font-medium text-navy/70">
                          /{page.slug}
                        </p>
                      </div>
                      <span
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-navy/15 text-navy"
                        aria-hidden
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <path d="M5 19h4l10-10-4-4L5 15v4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                          <path d="m13 7 4 4" stroke="currentColor" strokeWidth="1.7" />
                        </svg>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {other.length ? (
          <section className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
            <div className="border-b border-navy/10 bg-fog/50 px-5 py-3.5 sm:px-6">
              <h2 className="text-sm font-extrabold tracking-wide text-navy">Other</h2>
            </div>
            <ul className="divide-y divide-navy/5">
              {other.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/admin/pages/${page.slug}`}
                    className="flex items-center gap-4 px-5 py-4 transition hover:bg-fog/70 sm:px-6"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-navy">{page.title}</p>
                      <p className="mt-2 inline-flex rounded-sm bg-fog px-2 py-0.5 font-mono text-[11px] font-medium text-navy/70">
                        /{page.slug}
                      </p>
                    </div>
                    <span
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-navy/15 text-navy"
                      aria-hidden
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <path d="M5 19h4l10-10-4-4L5 15v4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                        <path d="m13 7 4 4" stroke="currentColor" strokeWidth="1.7" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
