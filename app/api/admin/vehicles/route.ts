import { NextResponse } from "next/server";
import { requireAdmin, slugify } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

function vehicleData(body: Record<string, unknown>) {
  const name = String(body.name || "").trim();
  return {
    name,
    slug: body.slug ? slugify(String(body.slug)) : slugify(name),
    category: String(body.category || "suv"),
    transmission: String(body.transmission || "Automatic"),
    fuel: String(body.fuel || "Diesel"),
    seats: Number(body.seats) || 5,
    dailyRateUsd: Number(body.dailyRateUsd) || 50,
    image:
      String(body.image || "") ||
      "/images/fleet/fortuner.jpg",
    description: String(body.description || "Kumusha Drive fleet vehicle."),
    featured: Boolean(body.featured),
    available: body.available === false ? false : true,
    sortOrder: Number(body.sortOrder) || 0,
  };
}

export async function POST(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });
  try {
    const vehicle = await prisma.vehicle.create({ data: vehicleData(body) });
    return NextResponse.json(vehicle);
  } catch (error) {
    if (typeof error === "object" && error && "code" in error && error.code === "P2002") {
      return NextResponse.json({ error: "A vehicle with that URL slug already exists." }, { status: 409 });
    }
    throw error;
  }
}
