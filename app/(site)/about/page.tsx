import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { getPage, splitParagraphs } from "@/lib/site";

export default async function AboutPage() {
  const page = await getPage("about");
  return (
    <>
      <PageHero title={page?.title || "ABOUT"} subtitle={page?.subtitle} />
      <div className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        {splitParagraphs(page?.body || "").map((paragraph) => (
          <p key={paragraph.slice(0, 48)} className="mt-4 first:mt-0">
            {paragraph}
          </p>
        ))}
        <Link href="/contact" className="mt-8 inline-block rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white">
          TALK TO US
        </Link>
      </div>
    </>
  );
}
