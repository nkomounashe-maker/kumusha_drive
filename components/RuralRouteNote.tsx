import { COMPANY } from "@/lib/constants";

export function RuralRouteNote({ className = "", whatsapp }: { className?: string; whatsapp?: string }) {
  const number = whatsapp || COMPANY.whatsapp;
  return (
    <p className={className}>
      <strong className="font-bold">Planning a trip to deep rural terrain?</strong> Our current fleet specialises in
      smooth highway travel, suburban runs, and paved city routes. If you are planning off-road or heavy dirt-road
      travel,{" "}
      <a
        href={`https://wa.me/${number}`}
        className="font-semibold underline decoration-gold/70 underline-offset-2 hover:text-gold-dark"
        target="_blank"
        rel="noreferrer"
      >
        reach out on WhatsApp
      </a>{" "}
      to check route suitability before booking.
    </p>
  );
}
