import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/owners";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireOwner();
  if ("error" in auth && auth.error) return auth.error;

  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const action = String(body.action || "");

  const application = await prisma.vehicleApplication.findFirst({
    where: { id, ownerId: auth.owner!.id },
  });
  if (!application) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }

  if (action === "withdraw") {
    if (application.status !== "pending") {
      return NextResponse.json({ error: "Only pending applications can be withdrawn." }, { status: 400 });
    }
    const updated = await prisma.vehicleApplication.update({
      where: { id },
      data: { status: "withdrawn" },
    });
    return NextResponse.json(updated);
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
