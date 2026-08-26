import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const vehicle = await prisma.vehicle.update({
    where: { id },
    data: {
      ...(typeof body.available === "boolean" ? { available: body.available } : {}),
      ...(typeof body.dailyRateUsd === "number" ? { dailyRateUsd: body.dailyRateUsd } : {}),
      ...(typeof body.featured === "boolean" ? { featured: body.featured } : {}),
    },
  });
  return NextResponse.json(vehicle);
}
