import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Single admin password (ADMIN_PASSWORD) with an HMAC-signed session cookie
// (SESSION_SECRET). Both come from .env.local locally and Wrangler secrets in production.

const COOKIE = "sas_admin";
const DAYS = 14;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET is missing or too short");
  return s;
}

async function hmac(data: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return Buffer.from(sig).toString("base64url");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

export async function checkPassword(pw: string) {
  const want = process.env.ADMIN_PASSWORD;
  if (!want) return false;
  // compare digests so length differences don't leak
  return safeEqual(await hmac(`pw:${pw}`), await hmac(`pw:${want}`));
}

export async function startSession() {
  const exp = Date.now() + DAYS * 864e5;
  const token = `${exp}.${await hmac(`session:${exp}`)}`;
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 86400,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, await hmac(`session:${exp}`));
}

/** Use at the top of every admin page and action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
