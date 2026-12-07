import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const COOKIE = "kd_customer";

function secret() {
  return new TextEncoder().encode(
    `${process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production"}:customer`,
  );
}

export async function createCustomerSession(customerId: string) {
  const token = await new SignJWT({ sub: customerId, typ: "customer" })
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

export async function getCustomerSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.typ !== "customer") return null;
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function clearCustomerSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}
