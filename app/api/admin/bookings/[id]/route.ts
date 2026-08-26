import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { cancelBooking, handoverBooking, returnBooking, markBookingPaid } from "@/lib/rental";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const action = String(body.action || "");

  try {
    if (action === "record_payment") {
      await markBookingPaid(id, String(body.method || "offline"));
    } else if (action === "handover") {
      await handoverBooking(id);
    } else if (action === "return") {
      await returnBooking(id);
    } else if (action === "cancel") {
      await cancelBooking(id);
    } else {
      return NextResponse.json({ error: "Unknown action." }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update booking.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
