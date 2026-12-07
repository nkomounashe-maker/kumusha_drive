import Link from "next/link";
import { BookingWidget } from "@/components/BookingWidget";
import { HeroCarousel } from "@/components/HeroCarousel";
import {
  CheckIcon,
  CurrencyIcon,
  HeadsetIcon,
  LockIcon,
  PlaneIcon,
  ShieldIcon,
} from "@/components/Icons";
import { VehicleCard } from "@/components/VehicleCard";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";
import { getSite } from "@/lib/site";

const FALLS =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80";
const RUINS =
  "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80";
const ELEPHANTS =
  "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=800&q=80";

const HIGHLIGHT_ICONS = [
  <PlaneIcon key="plane" className="h-7 w-7 text-navy" />,
  <ShieldIcon key="shield" className="h-7 w-7 text-navy" />,
  <CurrencyIcon key="currency" className="h-7 w-7 text-navy" />,
  <HeadsetIcon key="headset" className="h-7 w-7 text-navy" />,
];

export default async function HomePage() {
  const [site, locations, featured] = await Promise.all([
    getSite(),
    prisma.location.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
    prisma.vehicle.findMany({
      where: { available: true, featured: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      take: 8,
    }),
  ]);

  const hero = featured.length
    ? featured
    : await prisma.vehicle.findMany({ where: { available: true }, orderBy: { name: "asc" }, take: 4 });

  return (
    <>
      <HeroCarousel
        slides={hero.map((vehicle) => ({
          name: vehicle.name,
          slug: vehicle.slug,
          image: vehicle.image,
          priceLabel: formatUsd(vehicle.dailyRateUsd),
          kicker: vehicle.name.toUpperCase(),
          href: `/book?vehicle=${vehicle.slug}`,
        }))}
      />

      <div id="booking" className="relative z-10 mx-auto max-w-7xl px-4 pt-4 sm:-mt-16 sm:px-6 sm:pt-0 lg:-mt-24">
        <BookingWidget locations={locations} />
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {site.highlights.map((item, index) => (
          <div key={item.id} className="flex gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#dce8f4]">
              {HIGHLIGHT_ICONS[index % HIGHLIGHT_ICONS.length]}
            </div>
            <div>
              <h2 className="font-bold text-navy">{item.title}</h2>
              <p className="mt-1 text-sm text-muted">{item.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-fog py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
            <h2 className="text-xl font-extrabold tracking-[0.06em] text-navy sm:text-3xl sm:tracking-[0.08em]">{site.company.homeKicker}</h2>
            <Link href="/vehicles" className="shrink-0 text-xs font-bold tracking-widest text-navy hover:text-gold-dark sm:text-sm">
              VIEW ALL VEHICLES →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hero.slice(0, 4).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-0 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="border border-black/8 bg-white p-5 sm:p-8 lg:p-10">
          <h2 className="text-xl font-extrabold tracking-[0.06em] text-navy sm:text-2xl sm:tracking-[0.08em]">{site.company.homeHeadline}</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">{site.company.homeIntro}</p>
          <Link
            href="/about"
            className="mt-6 inline-block rounded-sm bg-navy px-6 py-3 text-xs font-bold tracking-[0.14em] text-white hover:bg-navy-mid"
          >
            LEARN MORE
          </Link>
          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="col-span-2 h-40 bg-cover bg-center" style={{ backgroundImage: `url(${FALLS})` }} />
            <div className="grid gap-3">
              <div className="h-[4.6rem] bg-cover bg-center" style={{ backgroundImage: `url(${RUINS})` }} />
              <div className="h-[4.6rem] bg-cover bg-center" style={{ backgroundImage: `url(${ELEPHANTS})` }} />
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border border-black/8 bg-fog p-5 sm:p-8 lg:border-l-0 lg:p-10">
          <svg
            viewBox="0 0 200 240"
            className="pointer-events-none absolute -right-6 top-8 h-[85%] w-auto text-navy/10"
            aria-hidden="true"
          >
            <path d="M40 18h78l42 38v82l-48 48H46L22 148V52Z" fill="currentColor" />
          </svg>
          <h2 className="relative text-xl font-extrabold tracking-[0.06em] text-navy sm:text-2xl sm:tracking-[0.08em]">{site.company.whyTitle}</h2>
          <ul className="relative mt-8 space-y-4 text-sm text-navy">
            {site.why.map((item) => (
              <li key={item.id} className="flex items-start gap-3">
                <span className="text-navy">
                  <CheckIcon />
                </span>
                <span>{item.body || item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-black/8 bg-fog">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-muted">WE ACCEPT</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["GBP", "USD", "ZAR", "AUD", "VISA", "MasterCard"].map((name) => (
                <span
                  key={name}
                  className="rounded-sm border border-navy/15 bg-white px-3 py-1.5 text-xs font-bold tracking-wide text-navy"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="inline-flex items-center gap-3 text-navy">
            <LockIcon className="h-8 w-8 text-navy" />
            <div>
              <p className="text-sm font-extrabold tracking-widest">SECURE BOOKINGS</p>
              <p className="text-xs text-muted">GBP, USD, ZAR or AUD by card. No hidden fees.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
