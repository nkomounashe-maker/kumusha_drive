import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function slugify(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const name = String(body.name || "").trim();
  if (!name) return NextResponse.json({ error: "Name required" }, { status: 400 });

  const vehicle = await prisma.vehicle.create({
    data: {
      name,
      slug: slugify(name) + "-" + Math.random().toString(36).slice(2, 6),
      category: String(body.category || "suv"),
      transmission: String(body.transmission || "Automatic"),
      fuel: String(body.fuel || "Diesel"),
      seats: Number(body.seats) || 5,
      dailyRateUsd: Number(body.dailyRateUsd) || 50,
      image:
        String(body.image || "") ||
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
      description: String(body.description || "Kumusha Drive fleet vehicle."),
      featured: Boolean(body.featured),
      available: true,
    },
  });
  return NextResponse.json(vehicle);
}
