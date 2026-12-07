import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function ListYourCarPage() {
  return (
    <>
      <PageHero
        title="LIST YOUR CAR WITH KUMUSHA"
        subtitle="Own a well-kept mid-SUV or sedan in Zimbabwe? Register it with Kumusha Drive. Our agents vet every car before renters can book it."
      />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-14 sm:px-6">
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold tracking-wide text-navy">How partner registration works</h2>
          <ol className="list-decimal space-y-3 pl-5 text-sm text-muted">
            <li>Create an owner account and submit your vehicle details with a clear photo and number plate.</li>
            <li>A Kumusha agent reviews condition, pricing, and suitability for diaspora and corporate travellers.</li>
            <li>Once approved, the car appears on the public fleet. Renters book and pay through Kumusha.</li>
            <li>Agents handle handover, support tickets, and returns so your clients stay looked after.</li>
          </ol>
        </section>

        <section className="grid gap-6 sm:grid-cols-3">
          {[
            { title: "Owners", body: "Register cars and track approvals plus hire activity from your dashboard." },
            { title: "Renters", body: "Browse the vetted fleet, reserve, pay, and open support tickets in one place." },
            { title: "Agents", body: "Approve listings, run bookings, and keep every client satisfied end to end." },
          ].map((item) => (
            <div key={item.title} className="border-t-2 border-gold pt-4">
              <h3 className="font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.body}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/owners/register"
            className="rounded-sm bg-navy px-5 py-3 text-xs font-bold tracking-widest text-white"
          >
            START OWNER REGISTRATION
          </Link>
          <Link
            href="/owners/login"
            className="rounded-sm border border-navy/20 px-5 py-3 text-xs font-bold tracking-widest text-navy"
          >
            OWNER LOGIN
          </Link>
        </div>
      </div>
    </>
  );
}
