import { PageHero } from "@/components/PageHero";
import { getPage, splitParagraphs } from "@/lib/site";

export async function CmsPage({ slug, fallbackTitle }: { slug: string; fallbackTitle: string }) {
  const page = await getPage(slug);
  return (
    <>
      <PageHero title={page?.title || fallbackTitle} subtitle={page?.subtitle || undefined} />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        {splitParagraphs(page?.body || "").map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </div>
    </>
  );
}
