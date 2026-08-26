import { PageHero } from "@/components/PageHero";

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="PRIVACY POLICY" />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 text-sm leading-relaxed text-muted sm:px-6">
        <p>
          We collect your name, phone, email, licence number and trip dates only to process your hire. Booking records
          are stored securely and accessed by Kumusha Drive staff.
        </p>
        <p>
          We do not sell personal data. Payment details are not collected on this website. You may ask us to update or
          delete a booking enquiry by emailing bookings@kumushadrive.co.zw.
        </p>
      </div>
    </>
  );
}
