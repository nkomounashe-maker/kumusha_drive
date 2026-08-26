import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-fog">
      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <p className="font-bold tracking-widest">KUMUSHA ADMIN</p>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="hover:text-gold">
              Bookings
            </Link>
            <Link href="/admin/vehicles" className="hover:text-gold">
              Vehicles
            </Link>
            <Link href="/" className="hover:text-gold">
              View site
            </Link>
            <form action="/api/admin/logout" method="post">
              <button className="text-gold hover:underline" type="submit">
                Logout
              </button>
            </form>
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</div>
    </div>
  );
}
