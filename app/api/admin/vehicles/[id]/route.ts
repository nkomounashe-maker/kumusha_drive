import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { requireAdmin, slugify } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const body = await req.json();

  const data: Prisma.VehicleUpdateInput = {};
  if (typeof body.available === "boolean") data.available = body.available;
  if (typeof body.featured === "boolean") data.featured = body.featured;
  if (typeof body.dailyRateUsd === "number") data.dailyRateUsd = body.dailyRateUsd;
  if (typeof body.sortOrder === "number") data.sortOrder = body.sortOrder;
  if (typeof body.seats === "number") data.seats = body.seats;
  if (body.name != null) data.name = String(body.name).trim();
  if (body.slug != null && String(body.slug).trim()) data.slug = slugify(String(body.slug));
  if (body.category != null) data.category = String(body.category);
  if (body.transmission != null) data.transmission = String(body.transmission);
  if (body.fuel != null) data.fuel = String(body.fuel);
  if (body.image != null) data.image = String(body.image);
  if (body.description != null) data.description = String(body.description);

  const vehicle = await prisma.vehicle.update({ where: { id }, data });
  return NextResponse.json(vehicle);
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const { id } = await params;
  const bookings = await prisma.booking.count({ where: { vehicleId: id } });
  if (bookings > 0) {
    return NextResponse.json(
      { error: "This vehicle has bookings. Take it off the road instead of deleting it." },
      { status: 409 },
    );
  }
  await prisma.vehicle.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
