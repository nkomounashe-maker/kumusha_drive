import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ApplicationReview } from "@/components/admin/ApplicationReview";
import { formatUsd } from "@/lib/pricing";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <dt className="text-[10px] font-bold tracking-[0.16em] text-muted">{label}</dt>
      <dd className="text-sm font-semibold leading-relaxed text-navy">{children}</dd>
    </div>
  );
}

export default async function AdminApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const application = await prisma.vehicleApplication.findUnique({
    where: { id },
    include: { owner: true, vehicle: true },
  });
  if (!application) notFound();

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-1 text-xs font-bold tracking-wide text-navy/60 hover:text-navy"
          >
            ← Registrations
          </Link>
          <p className="mt-4 text-[11px] font-bold tracking-[0.18em] text-gold-dark">OPERATIONS</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy">{application.name}</h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
            <span
              className={`inline-flex rounded-sm px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                application.status === "pending"
                  ? "bg-gold/20 text-navy"
                  : application.status === "approved"
                    ? "bg-navy text-white"
                    : "bg-fog text-muted"
              }`}
            >
              {application.status}
            </span>
            {application.reviewedAt ? (
              <span>Reviewed {application.reviewedAt.toISOString().slice(0, 10)}</span>
            ) : (
              <span>Awaiting agent decision</span>
            )}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="overflow-hidden rounded-sm border border-navy/10 bg-white shadow-sm">
          <div className="border-b border-navy/10 bg-fog/60 px-5 py-4">
            <p className="text-[10px] font-bold tracking-[0.16em] text-muted">VEHICLE PHOTO</p>
          </div>
          <div className="flex h-56 items-center justify-center bg-[#e8eef4] p-6 sm:h-64">
            <img src={application.image} alt="" className="max-h-full max-w-full object-contain" />
          </div>

          <dl className="grid gap-6 p-5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-7 sm:p-6">
            <div className="sm:col-span-2">
              <Field label="OWNER">
                <div className="space-y-1 font-semibold">
                  <p>{application.owner.name}</p>
                  <p className="text-sm font-medium text-navy/70">{application.owner.email}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-navy/70">
                    {application.owner.phone ? <span>{application.owner.phone}</span> : null}
                    {application.owner.city ? <span>{application.owner.city}</span> : null}
                  </div>
                </div>
              </Field>
            </div>

            <Field label="CATEGORY">
              <span className="capitalize">{application.category}</span>
            </Field>
            <Field label="TRANSMISSION">{application.transmission}</Field>
            <Field label="FUEL">{application.fuel}</Field>
            <Field label="SEATS">{application.seats}</Field>
            <Field label="PLATE">{application.plateNumber || "—"}</Field>
            <Field label="YEAR">{application.year ?? "—"}</Field>
            <Field label="COLOUR">{application.colour || "—"}</Field>
            <Field label="BASE CITY">{application.city || application.owner.city || "—"}</Field>
            <div className="sm:col-span-2">
              <Field label="SUGGESTED RATE">
                <span className="text-base">{formatUsd(application.dailyRateUsd)} <span className="text-sm font-medium text-muted">/ day</span></span>
              </Field>
            </div>
            <div className="sm:col-span-2 border-t border-navy/10 pt-6">
              <Field label="DESCRIPTION">
                <p className="font-medium leading-relaxed text-navy/80">{application.description}</p>
              </Field>
            </div>
            {application.reviewNotes ? (
              <div className="sm:col-span-2 border-t border-navy/10 pt-6">
                <Field label="AGENT NOTES">
                  <p className="font-medium leading-relaxed text-navy/80">{application.reviewNotes}</p>
                </Field>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="space-y-4">
          {application.status === "pending" ? (
            <ApplicationReview id={application.id} suggestedRate={application.dailyRateUsd} />
          ) : (
            <div className="rounded-sm border border-navy/10 bg-white p-6 shadow-sm">
              <p className="text-[10px] font-bold tracking-[0.16em] text-muted">DECISION</p>
              <p className="mt-2 text-sm font-semibold capitalize text-navy">{application.status}</p>
              {application.vehicle ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  <Link
                    href={`/admin/vehicles/${application.vehicle.id}`}
                    title="Edit fleet"
                    aria-label="Edit fleet listing"
                    className="inline-flex h-10 items-center gap-2 rounded-sm border border-navy/15 px-3 text-xs font-bold text-navy hover:bg-fog"
                  >
                    Fleet
                  </Link>
                  <Link
                    href={`/vehicles/${application.vehicle.slug}`}
                    title="View public page"
                    aria-label="View public page"
                    className="inline-flex h-10 items-center gap-2 rounded-sm border border-navy/15 px-3 text-xs font-bold text-navy hover:bg-fog"
                  >
                    Public
                  </Link>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
