"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";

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
  const start = useRef<{ x: number; y: number } | null>(null);
  const current = slides[index] ?? slides[0];

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [slides.length, index]);

  function go(next: number) {
    if (!slides.length) return;
    setIndex((next + slides.length) % slides.length);
  }

  function onTouchStart(e: TouchEvent) {
    const t = e.touches[0];
    start.current = t ? { x: t.clientX, y: t.clientY } : null;
  }

  function onTouchEnd(e: TouchEvent) {
    if (!start.current) return;
    const t = e.changedTouches[0];
    if (!t) {
      start.current = null;
      return;
    }
    const dx = t.clientX - start.current.x;
    const dy = t.clientY - start.current.y;
    start.current = null;
    // Only treat as carousel swipe when clearly horizontal
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    if (dx > 0) go(index - 1);
    else go(index + 1);
  }

  if (!current) return null;

  return (
    <section className="relative overflow-hidden bg-navy">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_55%,rgba(197,160,89,0.16),transparent_55%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-5 px-4 pb-8 pt-6 sm:px-6 sm:pb-16 lg:grid-cols-2 lg:gap-8 lg:pb-32 lg:pt-10">
        <div
          className="relative z-10 order-1 h-[200px] w-full overflow-hidden rounded-sm sm:h-[320px] lg:order-2 lg:h-[420px]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {slides.map((slide, i) => (
            <div
              key={slide.slug}
              className={`absolute inset-0 flex items-center justify-center bg-[#e8eef4] px-4 py-6 transition-opacity duration-700 sm:px-8 sm:py-10 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <img src={slide.image} alt={slide.name} className="max-h-full max-w-full object-contain" />
            </div>
          ))}
          <button
            type="button"
            aria-label="Previous vehicle"
            onClick={() => go(index - 1)}
            className="absolute left-2 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-navy/20 bg-white/90 text-lg text-navy hover:bg-white"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next vehicle"
            onClick={() => go(index + 1)}
            className="absolute right-2 top-1/2 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-navy/20 bg-white/90 text-lg text-navy hover:bg-white"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-0 right-0 z-20 flex items-center justify-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.slug}
                type="button"
                aria-label={`Show ${slide.name}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-gold" : "w-2.5 bg-navy/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 order-2 min-w-0 lg:order-1">
          <p className="mb-2 text-[11px] font-bold tracking-[0.18em] text-gold sm:text-xs sm:tracking-[0.22em] lg:mb-3">
            {current.kicker ?? current.name.toUpperCase()}
          </p>
          <h1 className="max-w-xl text-2xl font-extrabold leading-tight tracking-[0.04em] text-white sm:text-4xl lg:text-5xl">
            YOUR WAY HOME, UPGRADED.
          </h1>
          <p className="mt-2 text-sm text-gold lg:mt-3">
            {current.name} from {current.priceLabel} / day
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-6">
            <a
              href={current.href}
              className="inline-block rounded-sm bg-gold px-6 py-3 text-center text-xs font-extrabold tracking-[0.14em] text-navy hover:bg-gold-light"
            >
              RESERVE YOUR CAR
            </a>
            <a
              href="#booking"
              className="inline-block rounded-sm border border-white/35 px-6 py-3 text-center text-xs font-extrabold tracking-[0.14em] text-white hover:border-gold hover:text-gold"
            >
              CHECK AVAILABILITY
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
