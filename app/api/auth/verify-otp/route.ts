import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { createSetupToken } from "@/lib/setup-token";

const fail = (message: string, status = 400) =>
  NextResponse.json({ message }, { status });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = body.email?.trim().toLowerCase();
    const otp = body.otp?.trim();
    if (!email || !/^\d{6}$/.test(otp ?? "")) return fail("Enter the 6-digit code");

    const record = await prisma.emailVerification.findUnique({ where: { email } });
    if (!record || record.expiresAt.getTime() < Date.now()) {
      return fail("Code expired. Please resend it.");
    }

    const { count } = await prisma.emailVerification.updateMany({
      where: { email, attempts: { lt: 5 } },
      data: { attempts: { increment: 1 } },
    });
    if (!count) return fail("Too many attempts. Please resend the code.", 429);

    if (!(await bcrypt.compare(otp, record.otp))) return fail("Incorrect code");

    await prisma.emailVerification.deleteMany({ where: { email } });
    return NextResponse.json({ success: true, token: createSetupToken(email) });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);
    return fail("Unable to verify code", 500);
  }
}