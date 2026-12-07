import { NextResponse } from "next/server";
import { requireOwner } from "@/lib/owners";
import { saveFleetImage } from "@/lib/uploads";

export async function POST(req: Request) {
  const auth = await requireOwner();
  if ("error" in auth && auth.error) return auth.error;

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Choose an image to upload." }, { status: 400 });
  }

  try {
    const url = await saveFleetImage(file, String(form.get("slug") || file.name));
    return NextResponse.json({ url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not upload image.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
