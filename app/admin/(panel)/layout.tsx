import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const sessionId = await getAdminSession();
  if (!sessionId) redirect("/admin/login");

  const [admin, unpaid, paid, onHire, supportOpen, registrations] = await Promise.all([
    prisma.adminUser.findUnique({
      where: { id: sessionId },
      select: { name: true, email: true },
    }),
    prisma.booking.count({ where: { status: "pending" } }),
    prisma.booking.count({ where: { status: "paid" } }),
    prisma.booking.count({ where: { status: "on_hire" } }),
    prisma.ticket.count({ where: { status: "open" } }),
    prisma.vehicleApplication.count({ where: { status: "pending" } }),
  ]);

  if (!admin) redirect("/admin/login");

  return (
    <AdminShell
      session={{ role: "admin", name: admin.name, email: admin.email }}
      counts={{ unpaid, paid, onHire, supportOpen, registrations }}
    >
      {children}
    </AdminShell>
  );
}
