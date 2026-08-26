import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="ABOUT KUMUSHA DRIVE"
        subtitle="Kumusha means home. We hire cars the way we would want to be treated when we fly back."
      />
      <div className="mx-auto max-w-3xl px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        <p>
          Kumusha Drive is a Zimbabwean car hire company based in Harare. We serve people coming home from the diaspora
          and corporate clients who need a calm, well-presented vehicle from the moment they land.
        </p>
        <p className="mt-4">
          Our strength is sleek mid-SUVs and premium sedans — the cars that feel right on Harare tar, Bulawayo
          suburbs, and the highway to family. We are growing our 4×4 category for guests who need extra clearance.
        </p>
        <p className="mt-4">
          Book online in under two minutes. We deliver to RG Mugabe and Joshua Mqabuko Nkomo International Airports,
          monitor delayed flights, and quote in US dollars with card payment in GBP, USD, ZAR or AUD.
        </p>
        <Link href="/contact" className="mt-8 inline-block rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white">
          TALK TO US
        </Link>
      </div>
    </>
  );
}
