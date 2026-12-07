import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { SiteForm } from "@/components/admin/SiteForm";
import { getSite } from "@/lib/site";

export default async function AdminSitePage() {
  const { company } = await getSite();
  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Site"
        description="Header, footer, contact, WhatsApp, social links, and homepage copy for every public page."
      />
      <SiteForm setting={company} />
    </div>
  );
}
