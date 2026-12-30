import { createHmac, timingSafeEqual } from "crypto";

function sign(data: string) {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is missing");
  return createHmac("sha256", secret).update(`setup:${data}`).digest("base64url");
}

export function createSetupToken(email: string) {
  const data = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 10 * 60 * 1000 })
  ).toString("base64url");
  return `${data}.${sign(data)}`;
}

export function readSetupToken(token: string): string | null {
  const [data, signature] = token.split(".");
  if (!data || !signature) return null;
  const a = Buffer.from(signature);
  const b = Buffer.from(sign(data));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  const { email, exp } = JSON.parse(Buffer.from(data, "base64url").toString());
  return exp > Date.now() ? email : null;
}