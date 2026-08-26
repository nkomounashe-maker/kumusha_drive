import { PageHero } from "@/components/PageHero";

export default function TermsPage() {
  return (
    <>
      <PageHero title="TERMS & CONDITIONS" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        <p>
          By submitting a booking request with Kumusha Drive you agree that the hire is subject to vehicle availability,
          a valid licence, and our rental policy. We may decline a booking if the vehicle is already reserved or if
          driver details cannot be verified.
        </p>
        <p>
          The renter is responsible for the vehicle from collection until return, including traffic fines, tolls, and
          damage not covered by insurance excess. Off-road use is permitted only on graded roads unless a 4x4 hire was
          agreed in writing.
        </p>
        <p>
          These terms are governed by the laws of Zimbabwe. Contact bookings@kumushadrive.co.zw for a full contract
          before collection if you need it in writing.
        </p>
      </div>
    </>
  );
}
