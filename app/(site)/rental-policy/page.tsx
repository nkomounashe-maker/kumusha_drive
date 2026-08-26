import { PageHero } from "@/components/PageHero";

export default function RentalPolicyPage() {
  return (
    <>
      <PageHero title="RENTAL POLICY" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        <p>
          Drivers must be 23 or older with at least two years’ licensed experience. Pay the hire in full to guarantee
          the vehicle. A security deposit may still be required at collection and is refunded after inspection.
        </p>
        <p>
          Daily rates include standard insurance with an excess. Super cover can be quoted on request. Mileage on
          Zimbabwe highways, suburban roads and paved city routes is unlimited unless a special package is agreed.
          Off-road and heavy dirt-road use must be cleared with us before you travel.
        </p>
        <p>
          Cancellations more than 48 hours before pick-up are free. Later cancellations may attract a one-day charge.
          No-shows are billed one day plus any one-way fees already committed.
        </p>
      </div>
    </>
  );
}
