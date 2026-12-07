import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { PageEditor } from "@/components/admin/PageEditor";
import { getPage } from "@/lib/site";

export default async function AdminPageEditorRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPage(slug);
  if (!page) notFound();

  return (
    <div className="space-y-8">
      <div>
        <Link
          href="/admin/pages"
          className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-navy/60 hover:text-navy"
        >
          ← Pages
        </Link>
        <div className="mt-4">
          <AdminPageHeader
            title={page.title || slug}
            description="Edit the public copy for this page."
            actions={
              <Link
                href={`/${slug === "book" ? "book" : slug}`}
                target="_blank"
                className="inline-flex h-10 items-center rounded-sm border border-navy/15 px-3 text-xs font-bold text-navy hover:bg-fog"
              >
                /{slug} ↗
              </Link>
            }
          />
        </div>
      </div>
      <PageEditor slug={page.slug} title={page.title} subtitle={page.subtitle} body={page.body} />
    </div>
  );
}
