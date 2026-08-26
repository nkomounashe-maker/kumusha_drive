import Link from "next/link";
import { BookingWidget } from "@/components/BookingWidget";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CheckIcon, HeadsetIcon, LockIcon, PinIcon, ShieldIcon, TagIcon } from "@/components/Icons";
import { VehicleCard } from "@/components/VehicleCard";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

const HERO_SLUGS = [
  "toyota-fortuner",
  "toyota-rav4",
  "toyota-corolla",
  "toyota-land-cruiser-prado",
];
const FEATURED_SLUGS = HERO_SLUGS;

const FALLS =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80";
const RUINS =
  "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=800&q=80";
const ELEPHANTS =
  "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=800&q=80";

export default async function HomePage() {
  const [locations, popular, heroVehicles] = await Promise.all([
    prisma.location.findMany({ orderBy: { name: "asc" } }),
    prisma.vehicle.findMany({ where: { slug: { in: FEATURED_SLUGS }, available: true } }),
    prisma.vehicle.findMany({ where: { slug: { in: HERO_SLUGS }, available: true } }),
  ]);

  const heroSlides = HERO_SLUGS.map((slug) => heroVehicles.find((vehicle) => vehicle.slug === slug)).filter(
    (vehicle): vehicle is NonNullable<typeof vehicle> => Boolean(vehicle),
  );
  const featured = FEATURED_SLUGS.map((slug) => popular.find((vehicle) => vehicle.slug === slug)).filter(
    (vehicle): vehicle is NonNullable<typeof vehicle> => Boolean(vehicle),
  );

  return (
    <>
      <HeroCarousel
        slides={heroSlides.map((vehicle) => ({
          name: vehicle.name,
          slug: vehicle.slug,
          image: vehicle.image,
          priceLabel: formatUsd(vehicle.dailyRateUsd),
          kicker: vehicle.name.toUpperCase(),
          href: `/book?vehicle=${vehicle.slug}`,
        }))}
      />

      <div id="booking" className="relative z-10 mx-auto -mt-24 max-w-7xl px-4 sm:px-6">
        <BookingWidget locations={locations} />
      </div>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: <PinIcon className="h-7 w-7 text-navy" />,
            title: "Airport Meet & Greet",
            text: "Handover right outside arrivals. Flight delayed? We monitor your flight so the car is ready when you step out.",
          },
          {
            icon: <ShieldIcon className="h-7 w-7 text-navy" />,
            title: "Urban & Highway Comfort",
            text: "Smooth, air-conditioned, low-mileage SUVs and sedans for Harare, Bulawayo, and family highway trips.",
          },
          {
            icon: <TagIcon className="h-7 w-7 text-navy" />,
            title: "Multi-Currency Payment",
            text: "Book in USD and pay by card in GBP, USD, ZAR, or AUD. No hidden fees at checkout.",
          },
          {
            icon: <HeadsetIcon className="h-7 w-7 text-navy" />,
            title: "24/7 Roadside Cover",
            text: "Fully insured vehicles with round-the-clock support on major routes so family trips stay stress-free.",
          },
        ].map((item) => (
          <div key={item.title} className="flex gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#dce8f4]">
              {item.icon}
            </div>
            <div>
              <h2 className="font-bold text-navy">{item.title}</h2>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-fog py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-extrabold tracking-[0.08em] text-navy sm:text-3xl">MID-SUVS &amp; EXECUTIVE SEDANS</h2>
            <Link href="/vehicles" className="text-sm font-bold tracking-widest text-navy hover:text-gold-dark">
              VIEW ALL VEHICLES →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-0 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="border border-black/8 bg-white p-8 lg:p-10">
          <h2 className="text-2xl font-extrabold tracking-[0.08em] text-navy">COME HOME. DRIVE ON YOUR TERMS.</h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            Built for Zimbabweans in the diaspora and corporate travellers. Touch down, collect a sleek mid-SUV or
            premium sedan, and take the highway to family — or the boardroom — without the usual hire-car hassle.
          </p>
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

        <div className="relative overflow-hidden border border-black/8 border-l-0 bg-fog p-8 lg:p-10">
          <svg
            viewBox="0 0 200 240"
            className="pointer-events-none absolute -right-6 top-8 h-[85%] w-auto text-navy/10"
            aria-hidden="true"
          >
            <path
              d="M40 18h78l42 38v82l-48 48H46L22 148V52Z"
              fill="currentColor"
            />
          </svg>
          <h2 className="relative text-2xl font-extrabold tracking-[0.08em] text-navy">WHY CHOOSE KUMUSHA DRIVE?</h2>
          <ul className="relative mt-8 space-y-4 text-sm text-navy">
            {[
              "Airport handover at RG Mugabe and Joshua Mqabuko Nkomo International",
              "Sleek mid-SUVs and executive sedans, with a growing 4×4 range",
              "Book online in under two minutes — daily, monthly, or long term",
              "Card payments in GBP, USD, ZAR, or AUD, plus 24/7 roadside support",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-navy">
                  <CheckIcon />
                </span>
                <span>{item}</span>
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
