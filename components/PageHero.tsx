export function PageHero({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="bg-navy">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h1 className="text-3xl font-extrabold tracking-[0.08em] text-white sm:text-4xl">{title}</h1>
        {subtitle ? <p className="mt-3 max-w-2xl text-white/75">{subtitle}</p> : null}
        <div className="mt-5 h-1 w-16 bg-gold" />
      </div>
    </section>
  );
}
