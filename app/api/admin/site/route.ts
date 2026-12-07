import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const body = await req.json();
  const setting = await prisma.siteSetting.upsert({
    where: { id: "main" },
    create: {
      id: "main",
      name: String(body.name || "Kumusha Drive"),
      tagline: String(body.tagline || ""),
      phone: String(body.phone || ""),
      phoneAlt: String(body.phoneAlt || ""),
      email: String(body.email || ""),
      city: String(body.city || ""),
      address: String(body.address || ""),
      whatsapp: String(body.whatsapp || ""),
      facebookUrl: String(body.facebookUrl || ""),
      instagramUrl: String(body.instagramUrl || ""),
      footerBlurb: String(body.footerBlurb || ""),
      homeKicker: String(body.homeKicker || ""),
      homeHeadline: String(body.homeHeadline || ""),
      homeIntro: String(body.homeIntro || ""),
      whyTitle: String(body.whyTitle || ""),
    },
    update: {
      name: String(body.name || ""),
      tagline: String(body.tagline || ""),
      phone: String(body.phone || ""),
      phoneAlt: String(body.phoneAlt || ""),
      email: String(body.email || ""),
      city: String(body.city || ""),
      address: String(body.address || ""),
      whatsapp: String(body.whatsapp || ""),
      facebookUrl: String(body.facebookUrl || ""),
      instagramUrl: String(body.instagramUrl || ""),
      footerBlurb: String(body.footerBlurb || ""),
      homeKicker: String(body.homeKicker || ""),
      homeHeadline: String(body.homeHeadline || ""),
      homeIntro: String(body.homeIntro || ""),
      whyTitle: String(body.whyTitle || ""),
    },
  });
  return NextResponse.json(setting);
}
