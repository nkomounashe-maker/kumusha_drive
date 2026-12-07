import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getPage, getSite } from "@/lib/site";

export default async function ServicesPage() {
  const [page, site] = await Promise.all([getPage("services"), getSite()]);
  return (
    <>
      <PageHero title={page?.title || "SERVICES"} subtitle={page?.subtitle} />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        {site.services.map((item) => (
          <article key={item.id} className="rounded-sm border border-black/8 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>
      <div className="pb-16 text-center">
        <Link href="/book" className="rounded-sm bg-gold px-8 py-3 text-sm font-extrabold tracking-[0.12em] text-navy">
          RESERVE YOUR CAR
        </Link>
      </div>
    </>
  );
}
