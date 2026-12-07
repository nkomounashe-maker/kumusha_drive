import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/owners";
import { prisma } from "@/lib/prisma";

function applicationData(body: Record<string, unknown>) {
  const yearRaw = body.year;
  const year = yearRaw === "" || yearRaw == null ? null : Number(yearRaw);
  return {
    name: String(body.name || "").trim(),
    category: String(body.category || "suv"),
    transmission: String(body.transmission || "Automatic"),
    fuel: String(body.fuel || "Diesel"),
    seats: Number(body.seats) || 5,
    dailyRateUsd: Number(body.dailyRateUsd) || 50,
    image: String(body.image || ""),
    description: String(body.description || "").trim(),
    plateNumber: String(body.plateNumber || "").trim(),
    year: Number.isFinite(year) ? year : null,
    colour: String(body.colour || "").trim(),
    city: String(body.city || "").trim(),
  };
}

export async function GET() {
  const auth = await requireOwner();
  if ("error" in auth && auth.error) return auth.error;

  const applications = await prisma.vehicleApplication.findMany({
    where: { ownerId: auth.owner!.id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(applications);
}

export async function POST(req: Request) {
  const auth = await requireOwner();
  if ("error" in auth && auth.error) return auth.error;

  const body = await req.json();
  const data = applicationData(body);
  if (!data.name) {
    return NextResponse.json({ error: "Vehicle name is required." }, { status: 400 });
  }
  if (!data.image) {
    return NextResponse.json({ error: "Please upload a clear photo of the vehicle." }, { status: 400 });
  }
  if (!data.plateNumber) {
    return NextResponse.json({ error: "Number plate is required for registration." }, { status: 400 });
  }

  const application = await prisma.vehicleApplication.create({
    data: {
      ...data,
      ownerId: auth.owner!.id,
      status: "pending",
    },
  });
  return NextResponse.json(application);
}
