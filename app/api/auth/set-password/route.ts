import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { readSetupToken } from "@/lib/setup-token";


const fail = (message: string, status = 400) =>
  NextResponse.json({ message }, { status });

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();
    if (typeof password !== "string" || password.length < 8) {
      return fail("Password must be at least 8 characters");
    }

    const email = typeof token === "string" ? readSetupToken(token) : null;
    if (!email) return fail("Session expired. Please start again.");

    // Works only once: the account must still be unverified
    const { count } = await prisma.user.updateMany({
      where: { email, emailVerified: null },
      data: { password: await bcrypt.hash(password, 12), emailVerified: new Date() },
    });
    if (!count) return fail("Account already set up. Please log in.", 409);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("SET PASSWORD ERROR:", error);
    return fail("Unable to set password", 500);
  }
}