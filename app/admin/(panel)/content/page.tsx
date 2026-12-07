import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ContentManager } from "@/components/admin/ContentManager";
import { ensureSiteContent } from "@/lib/site";
import { prisma } from "@/lib/prisma";

const KINDS = {
  service: { heading: "Services", labels: { title: "Title", body: "Description" } },
  faq: { heading: "FAQ", labels: { title: "Question", body: "Answer" } },
  highlight: { heading: "Homepage highlights", labels: { title: "Title", body: "Text" } },
  why: { heading: "Why choose us", labels: { body: "Bullet" } },
  "nav-header": { heading: "Header menu", labels: { title: "Label", href: "Path e.g. /vehicles" } },
  "nav-footer-quick": { heading: "Footer quick links", labels: { title: "Label", href: "Path" } },
  "nav-footer-service": { heading: "Footer customer service", labels: { title: "Label", href: "Path" } },
} as const;

type Kind = keyof typeof KINDS;

export default async function AdminContentPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  await ensureSiteContent();
  const { kind: raw } = await searchParams;
  const kind = (raw && raw in KINDS ? raw : "service") as Kind;
  const items = await prisma.contentItem.findMany({ where: { kind }, orderBy: { sortOrder: "asc" } });

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Content"
        description="Reusable blocks for services, FAQ, homepage highlights, and navigation labels."
      />

      <nav className="flex flex-wrap gap-2" aria-label="Content kinds">
        {Object.entries(KINDS).map(([id, meta]) => {
          const active = kind === id;
          return (
            <Link
              key={id}
              href={`/admin/content?kind=${id}`}
              className={`rounded-sm px-3 py-2 text-xs font-bold tracking-wide transition ${
                active
                  ? "bg-navy text-white shadow-sm"
                  : "border border-navy/15 bg-white text-navy hover:border-navy/30 hover:bg-fog"
              }`}
            >
              {meta.heading}
            </Link>
          );
        })}
      </nav>

      <div>
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-navy">{KINDS[kind].heading}</h2>
          <p className="mt-1 text-xs text-muted">{items.length} item{items.length === 1 ? "" : "s"}</p>
        </div>
        <ContentManager kind={kind} items={items} labels={KINDS[kind].labels} />
      </div>
    </div>
  );
}
