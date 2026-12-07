import { NextResponse } from "next/server";
import { requireAdmin, slugify } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

async function uniqueSlug(base: string) {
  let slug = slugify(base) || "partner-vehicle";
  let n = 0;
  while (await prisma.vehicle.findUnique({ where: { slug } })) {
    n += 1;
    slug = `${slugify(base) || "partner-vehicle"}-${n}`;
  }
  return slug;
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await params;
  const body = await req.json();
  const action = String(body.action || "");
  const reviewNotes = String(body.reviewNotes || "").trim();

  const application = await prisma.vehicleApplication.findUnique({
    where: { id },
    include: { owner: true },
  });
  if (!application) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
  if (application.status !== "pending") {
    return NextResponse.json({ error: "This application has already been reviewed." }, { status: 400 });
  }

  if (action === "reject") {
    const updated = await prisma.vehicleApplication.update({
      where: { id },
      data: {
        status: "rejected",
        reviewNotes: reviewNotes || "Not suitable for the Kumusha Drive fleet at this time.",
        reviewedAt: new Date(),
      },
    });
    return NextResponse.json(updated);
  }

  if (action === "approve") {
    const rate =
      body.dailyRateUsd != null && body.dailyRateUsd !== ""
        ? Number(body.dailyRateUsd)
        : application.dailyRateUsd;
    const featured = Boolean(body.featured);
    const slug = await uniqueSlug(application.name);

    const result = await prisma.$transaction(async (tx) => {
      const vehicle = await tx.vehicle.create({
        data: {
          name: application.name,
          slug,
          category: application.category,
          transmission: application.transmission,
          fuel: application.fuel,
          seats: application.seats,
          dailyRateUsd: Number.isFinite(rate) ? rate : application.dailyRateUsd,
          image: application.image,
          description: application.description,
          available: true,
          featured,
          ownerId: application.ownerId,
          plateNumber: application.plateNumber,
          year: application.year,
          colour: application.colour,
          sortOrder: 100,
        },
      });
      const updated = await tx.vehicleApplication.update({
        where: { id },
        data: {
          status: "approved",
          reviewNotes: reviewNotes || "Approved and listed on the Kumusha Drive fleet.",
          reviewedAt: new Date(),
          vehicleId: vehicle.id,
          dailyRateUsd: vehicle.dailyRateUsd,
        },
      });
      return { vehicle, application: updated };
    });

    return NextResponse.json(result);
  }

  return NextResponse.json({ error: "Unknown action." }, { status: 400 });
}
