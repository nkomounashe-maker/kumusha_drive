import { normalizeEmail } from "@/lib/customer-auth";
import { prisma } from "@/lib/prisma";

export function emailsMatch(a: string, b: string) {
  return normalizeEmail(a) === normalizeEmail(b);
}

export async function claimCustomerBookings(customerId: string, email: string) {
  const unclaimed = await prisma.booking.findMany({ where: { customerId: null } });
  const ids = unclaimed.filter((b) => emailsMatch(b.email, email)).map((b) => b.id);
  if (ids.length === 0) return;
  await prisma.booking.updateMany({ where: { id: { in: ids } }, data: { customerId } });
}

export function safeNextPath(raw: string | null | undefined) {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/account";
  return raw;
}
