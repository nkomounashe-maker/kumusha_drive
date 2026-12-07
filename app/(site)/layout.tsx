import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileTabBar } from "@/components/MobileTabBar";
import { getCustomerSession } from "@/lib/customer-auth";
import { getOwnerSession } from "@/lib/owner-auth";
import { prisma } from "@/lib/prisma";
import { getSite } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [customerId, ownerId, site] = await Promise.all([
    getCustomerSession(),
    getOwnerSession(),
    getSite(),
  ]);

  const [customer, owner] = await Promise.all([
    customerId
      ? prisma.customer.findUnique({ where: { id: customerId }, select: { name: true, email: true } })
      : null,
    ownerId ? prisma.owner.findUnique({ where: { id: ownerId }, select: { name: true, email: true } }) : null,
  ]);

  const customerSession = customer
    ? ({ role: "customer" as const, name: customer.name, email: customer.email })
    : null;
  const ownerSession = owner
    ? ({ role: "owner" as const, name: owner.name, email: owner.email })
    : null;

  return (
    <div className="flex min-h-dvh flex-col">
      <Header
        company={{
          name: site.company.name,
          phone: site.company.phone,
          email: site.company.email,
          city: site.company.city,
        }}
        nav={site.headerNav}
        customer={customerSession}
        owner={ownerSession}
      />
      <main className="flex-1 pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
      <div className="hidden md:block">
        <Footer company={site.company} quick={site.footerQuick} service={site.footerService} />
      </div>
      <MobileTabBar customer={customerSession} owner={ownerSession} />
    </div>
  );
}
