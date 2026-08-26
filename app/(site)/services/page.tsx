import Link from "next/link";
import { PageHero } from "@/components/PageHero";

const SERVICES = [
  {
    title: "Airport meet & greet",
    text: "Handover outside arrivals at RG Mugabe (Harare) and Joshua Mqabuko Nkomo (Bulawayo) International Airports. Share your flight number and we wait if you are delayed.",
  },
  {
    title: "Diaspora self-drive",
    text: "Sleek mid-SUVs and executive sedans for coming home — city, suburban, and highway trips to visit family, without depot runaround.",
  },
  {
    title: "Corporate & long-term",
    text: "Discounted monthly and long-term contracts for companies, NGOs, and visiting executives who want low-mileage, air-conditioned cars.",
  },
  {
    title: "Self-drive hire",
    text: "Daily, monthly and long-term rates. Take the keys and go. 4×4 options are expanding — ask us if your route needs extra clearance.",
  },
  {
    title: "Group & event hire",
    text: "8-seater Vitos and 14-seater Quantums for conferences, staff movement, and family gatherings.",
  },
  {
    title: "Chauffeur option",
    text: "Need a driver for airport-to-lodge or intercity work? Ask when you book and we will arrange a professional chauffeur.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="SERVICES"
        subtitle="Airport-ready hire for returning Zimbabweans and corporate travellers."
      />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((item) => (
          <article key={item.title} className="rounded-sm border border-black/8 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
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
