import { NextResponse } from "next/server";
import { getOwnerSession } from "@/lib/owner-auth";
import { prisma } from "@/lib/prisma";

export async function requireOwner() {
  const ownerId = await getOwnerSession();
  if (!ownerId) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  const owner = await prisma.owner.findUnique({ where: { id: ownerId } });
  if (!owner) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  return { owner };
}

export const APPLICATION_STATUSES = ["pending", "approved", "rejected", "withdrawn"] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];
