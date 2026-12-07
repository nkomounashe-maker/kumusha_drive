import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const COOKIE = "kd_owner";

function secret() {
  return new TextEncoder().encode(
    `${process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production"}:owner`,
  );
}

export async function createOwnerSession(ownerId: string) {
  const token = await new SignJWT({ sub: ownerId, typ: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("30d")
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function getOwnerSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.typ !== "owner") return null;
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function clearOwnerSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
