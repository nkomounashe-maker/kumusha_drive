import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { slug } = await params;
  const body = await req.json();
  const page = await prisma.pageContent.upsert({
    where: { slug },
    create: {
      slug,
      title: String(body.title || slug),
      subtitle: String(body.subtitle || ""),
      body: String(body.body || ""),
    },
    update: {
      title: String(body.title || ""),
      subtitle: String(body.subtitle || ""),
      body: String(body.body || ""),
    },
  });
  return NextResponse.json(page);
}
