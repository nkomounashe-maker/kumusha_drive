import { PageHero } from "@/components/PageHero";
import { RuralRouteNote } from "@/components/RuralRouteNote";
import { getPage, getSite } from "@/lib/site";

export default async function FaqPage() {
  const [page, site] = await Promise.all([getPage("faq"), getSite()]);
  return (
    <>
      <PageHero title={page?.title || "FAQ"} subtitle={page?.subtitle} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
        {site.faqs.map((item) => (
          <article key={item.id}>
            <h2 className="font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.body}</p>
          </article>
        ))}
        <div className="rounded-sm border border-navy/10 bg-fog p-5">
          <RuralRouteNote whatsapp={site.company.whatsapp} className="text-sm leading-relaxed text-muted" />
        </div>
      </div>
    </>
  );
}
