import { PageHero } from "@/components/PageHero";
import { RuralRouteNote } from "@/components/RuralRouteNote";

const FAQS = [
  {
    q: "Who is Kumusha Drive for?",
    a: "Our core clients are Zimbabweans in the diaspora coming home, and corporate travellers who want a sleek mid-SUV or executive sedan waiting at the airport — not a back-and-forth to a city depot.",
  },
  {
    q: "Where do you deliver?",
    a: "Free delivery to RG Mugabe International Airport (Harare) and Joshua Mqabuko Nkomo International Airport (Bulawayo). We also collect and drop off in Harare CBD, Bulawayo, Victoria Falls and Mutare. Tell us your flight number and we monitor delays so the car is ready when you land.",
  },
  {
    q: "What do I need to hire a car?",
    a: "A valid driver’s licence, a form of ID or passport, and a completed booking. International visitors should carry their licence and passport.",
  },
  {
    q: "Which currencies can I pay in?",
    a: "Hire rates are quoted in US dollars. Pay the full amount by EcoCash or card to guarantee the vehicle. You can hold dates without paying, but another customer who pays first will take the car. Card checkout runs through Paynow (Visa/Mastercard).",
  },
  {
    q: "Is fuel included?",
    a: "Vehicles go out with a recorded fuel level. Return them at the same level or we will charge the difference.",
  },
  {
    q: "Can I take the car off-road or to a rural homestead?",
    a: "Our current fleet is built for smooth highway travel, suburban runs, and paved city routes. We are growing our 4×4 range. If you are heading onto heavy dirt roads or deep rural terrain, WhatsApp us first so we can confirm the vehicle is suitable.",
  },
  {
    q: "Can I take the car to Zambia or Botswana?",
    a: "Cross-border trips can be arranged with notice. Tell us at booking so we can prepare papers and insurance.",
  },
  {
    q: "What is the minimum hire period?",
    a: "Daily hire is one day. Monthly and long-term rates apply automatic discounts for longer trips — popular with corporate and NGO clients.",
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero title="FAQ" subtitle="Straight answers for diaspora and corporate travellers." />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
        {FAQS.map((item) => (
          <article key={item.q}>
            <h2 className="font-bold text-navy">{item.q}</h2>
            <p className="mt-2 text-sm text-muted">{item.a}</p>
          </article>
        ))}
        <div className="rounded-sm border border-navy/10 bg-fog p-5">
          <RuralRouteNote className="text-sm leading-relaxed text-muted" />
        </div>
      </div>
    </>
  );
}
