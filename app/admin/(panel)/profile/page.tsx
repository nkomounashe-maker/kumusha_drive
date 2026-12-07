import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const sessionId = await getAdminSession();
  if (!sessionId) redirect("/admin/login");
  const admin = await prisma.adminUser.findUnique({ where: { id: sessionId } });
  if (!admin) redirect("/admin/login");

  return (
    <div className="max-w-lg space-y-8">
      <div>
        <p className="text-[11px] font-bold tracking-[0.18em] text-gold-dark">ACCOUNT</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">My profile</h1>
        <p className="mt-2 text-sm text-muted">Your Kumusha agent credentials for the command center.</p>
      </div>
      <dl className="space-y-4 rounded-sm border border-navy/10 bg-white p-6 shadow-sm text-sm">
        <div>
          <dt className="text-[10px] font-bold tracking-[0.14em] text-muted">NAME</dt>
          <dd className="mt-1 text-base font-semibold text-navy">{admin.name}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.14em] text-muted">EMAIL</dt>
          <dd className="mt-1 text-base font-semibold text-navy">{admin.email}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold tracking-[0.14em] text-muted">ROLE</dt>
          <dd className="mt-1 text-base font-semibold text-navy">Agent / staff</dd>
        </div>
      </dl>
      <form action="/api/admin/logout" method="post">
        <button
          type="submit"
          className="rounded-sm border border-navy/20 bg-white px-4 py-2.5 text-xs font-bold tracking-widest text-navy hover:border-navy"
        >
          LOG OUT
        </button>
      </form>
    </div>
  );
}
