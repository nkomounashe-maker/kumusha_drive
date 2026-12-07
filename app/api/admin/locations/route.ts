import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  const location = await prisma.location.create({
    data: {
      name,
      city: String(body.city || "").trim() || name,
      description: String(body.description || ""),
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(location);
}
