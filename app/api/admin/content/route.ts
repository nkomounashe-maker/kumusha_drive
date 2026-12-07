import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const item = await prisma.contentItem.create({
    data: {
      kind: String(body.kind || ""),
      title: String(body.title || "").trim(),
      body: String(body.body || ""),
      href: String(body.href || ""),
      sortOrder: Number(body.sortOrder) || 0,
    },
  });
  return NextResponse.json(item);
}
