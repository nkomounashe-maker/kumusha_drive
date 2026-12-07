import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

const adminSecret = new TextEncoder().encode(
  process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production",
);
const customerSecret = new TextEncoder().encode(
  `${process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production"}:customer`,
);
const ownerSecret = new TextEncoder().encode(
  `${process.env.ADMIN_SECRET || "kumusha-drive-admin-secret-change-in-production"}:owner`,
);

function loginRedirect(req: NextRequest, pathname: string) {
  const login = new URL("/account/login", req.url);
  login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

function ownerLoginRedirect(req: NextRequest, pathname: string) {
  const login = new URL("/owners/login", req.url);
  login.searchParams.set("next", pathname);
  return NextResponse.redirect(login);
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isAccount =
    pathname === "/account" ||
    (pathname.startsWith("/account/") &&
      !pathname.startsWith("/account/login") &&
      !pathname.startsWith("/account/register"));

  if (isAccount) {
    const token = req.cookies.get("kd_customer")?.value;
    if (!token) return loginRedirect(req, pathname);
    try {
      const { payload } = await jwtVerify(token, customerSecret);
      if (payload.typ !== "customer") return loginRedirect(req, pathname);
      return NextResponse.next();
    } catch {
      return loginRedirect(req, pathname);
    }
  }

  const isOwnerPortal =
    pathname === "/owners" ||
    (pathname.startsWith("/owners/") &&
      !pathname.startsWith("/owners/login") &&
      !pathname.startsWith("/owners/register"));

  if (isOwnerPortal) {
    const token = req.cookies.get("kd_owner")?.value;
    if (!token) return ownerLoginRedirect(req, pathname);
    try {
      const { payload } = await jwtVerify(token, ownerSecret);
      if (payload.typ !== "owner") return ownerLoginRedirect(req, pathname);
      return NextResponse.next();
    } catch {
      return ownerLoginRedirect(req, pathname);
    }
  }

  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("kd_admin")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  try {
    await jwtVerify(token, adminSecret);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*", "/account", "/account/:path*", "/owners", "/owners/:path*"],
};
