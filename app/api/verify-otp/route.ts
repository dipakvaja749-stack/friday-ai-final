
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const email = body.email?.trim().toLowerCase();
    const otp = body.otp?.trim();

    if (!email || !otp) {
      return NextResponse.json(
        { message: "Email and OTP are required" },
        { status: 400 },
      );
    }

    if (!/^\d{6}$/.test(otp)) {
      return NextResponse.json(
        { message: "Invalid OTP format" },
        { status: 400 },
      );
    }

    const verification =
      await prisma.emailVerification.findUnique({
        where: { email },
      });

    if (!verification) {
      return NextResponse.json(
        { message: "OTP not found. Please request a new OTP." },
        { status: 404 },
      );
    }

    if (verification.expiresAt.getTime() < Date.now()) {
      await prisma.emailVerification.delete({
        where: { email },
      });

      return NextResponse.json(
        { message: "OTP expired. Please request a new OTP." },
        { status: 400 },
      );
    }

    if (verification.attempts >= 5) {
      return NextResponse.json(
        { message: "Maximum attempts reached. Request a new OTP." },
        { status: 429 },
      );
    }

    const isValid = await bcrypt.compare(
      otp,
      verification.otp,
    );

    if (!isValid) {
      const updated = await prisma.emailVerification.update({
        where: { email },
        data: { attempts: { increment: 1 } },
      });

      return NextResponse.json(
        {
          message: "Invalid OTP",
          attemptsRemaining: Math.max(0, 5 - updated.attempts),
        },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 },
      );
    }

    if (user.emailVerified) {
      await prisma.emailVerification.deleteMany({
        where: { email },
      });

      return NextResponse.json({
        success: true,
        message: "Email already verified",
      });
    }

    await prisma.$transaction([
      prisma.user.update({
        where: { email },
        data: { emailVerified: new Date() },
      }),
      prisma.emailVerification.delete({
        where: { email },
      }),
    ]);

    return NextResponse.json({
      success: true,
      message: "Email verified successfully. You can now login.",
    });
  } catch (error) {
    console.error("VERIFY OTP ERROR:", error);

    return NextResponse.json(
      { message: "Unable to verify OTP" },
      { status: 500 },
    );
  }
}
