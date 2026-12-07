import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json();
  const item = await prisma.contentItem.update({
    where: { id },
    data: {
      ...(body.title != null ? { title: String(body.title) } : {}),
      ...(body.body != null ? { body: String(body.body) } : {}),
      ...(body.href != null ? { href: String(body.href) } : {}),
      ...(body.sortOrder != null ? { sortOrder: Number(body.sortOrder) } : {}),
    },
  });
  return NextResponse.json(item);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  await prisma.contentItem.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
