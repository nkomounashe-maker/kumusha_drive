import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";

const COOKIE = "kd_admin";

function secret() {
  return new TextEncoder().encode(
    process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production",
  );
}

export async function createAdminSession(userId: string) {
  const token = await new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(secret());
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getAdminSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return typeof payload.sub === "string" ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
