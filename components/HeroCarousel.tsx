"use client";

import { useEffect, useState } from "react";

export type HeroSlide = {
  name: string;
  slug: string;
  image: string;
  priceLabel: string;
  kicker?: string;
  href: string;
};

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [slides.length, index]);

  if (!current) return null;

  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(197,160,89,0.16),transparent_55%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 pb-36 pt-8 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-32 lg:pt-10">
        <div className="relative z-10 order-1 h-[240px] w-full overflow-hidden rounded-sm sm:h-[360px] lg:order-2 lg:h-[420px]">
          {slides.map((slide, i) => (
            <div
              key={slide.slug}
              className={`absolute inset-0 flex items-center justify-center bg-[#e8eef4] px-8 py-10 transition-opacity duration-700 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
          <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous vehicle"
              onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-navy/20 bg-white/80 text-navy hover:bg-white sm:inline-flex"
            >
              ‹
            </button>
            {slides.map((slide, i) => (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show ${slide.name}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-2.5 bg-navy/30"}`}
              />
            ))}
            <button
              type="button"
              aria-label="Next vehicle"
              onClick={() => setIndex((i) => (i + 1) % slides.length)}
              className="hidden h-8 w-8 items-center justify-center rounded-full border border-navy/20 bg-white/80 text-navy hover:bg-white sm:inline-flex"
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative z-10 order-2 lg:order-1">
          <p className="mb-2 text-xs font-bold tracking-[0.22em] text-gold lg:mb-3">
            {current.kicker ?? current.name.toUpperCase()}
          </p>
          <h1 className="hidden max-w-xl text-3xl font-extrabold leading-tight tracking-[0.04em] text-white lg:block sm:text-5xl">
            YOUR WAY HOME, UPGRADED.
          </h1>
          <p className="mt-2 text-sm text-gold lg:mt-3">
            {current.name} from {current.priceLabel} / day
          </p>
          <div className="mt-4 flex flex-wrap gap-3 lg:mt-6">
            <a
              href={current.href}
              className="inline-block rounded-sm bg-gold px-6 py-3 text-xs font-extrabold tracking-[0.14em] text-navy hover:bg-gold-light"
            >
              RESERVE YOUR CAR
            </a>
            <a
              href="#booking"
              className="inline-block rounded-sm border border-white/35 px-6 py-3 text-xs font-extrabold tracking-[0.14em] text-white hover:border-gold hover:text-gold"
            >
              CHECK AVAILABILITY
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
