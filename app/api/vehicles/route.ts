import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const vehicles = await prisma.vehicle.findMany({
    where: {
      available: true,
      ...(category ? { category } : {}),
    },
    orderBy: { dailyRateUsd: "asc" },
  });
  return NextResponse.json(vehicles);
}
