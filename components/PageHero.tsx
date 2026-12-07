export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
        <h1 className="text-2xl font-extrabold tracking-[0.06em] text-white sm:text-4xl sm:tracking-[0.08em]">{title}</h1>
        {subtitle ? <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">{subtitle}</p> : null}
        <div className="mt-5 h-1 w-16 bg-gold" />
      </div>
    </section>
  );
}
