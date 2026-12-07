import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { getPage, getSite } from "@/lib/site";

export default async function ContactPage() {
  const [page, site] = await Promise.all([getPage("contact"), getSite()]);
  const { company } = site;

  return (
    <>
      <PageHero title={page?.title || "CONTACT US"} subtitle={page?.subtitle} />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
        <div className="text-sm text-muted">
          <p>
            <strong className="text-navy">Phone:</strong> {company.phone}
          </p>
          <p className="mt-2">
            <strong className="text-navy">WhatsApp:</strong>{" "}
            <a className="text-navy underline" href={`https://wa.me/${company.whatsapp}`}>
              {company.phone}
            </a>
          </p>
          <p className="mt-2">
            <strong className="text-navy">Email:</strong> {company.email}
          </p>
          <p className="mt-2">
            <strong className="text-navy">Address:</strong> {company.address}
          </p>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
