
import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { createAndSendOTP } from "@/lib/otp";

export async function POST(req: Request) {
  try {
    const { email: rawEmail } = await req.json();

    const email = rawEmail?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { message: "Email is required" },
        { status: 400 },
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user || user.emailVerified) {
      return NextResponse.json({
        success: true,
        message: "If your account needs verification, an OTP will be sent.",
      });
    }

    await createAndSendOTP(email);

    return NextResponse.json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.includes("wait before")
    ) {
      return NextResponse.json(
        { message: error.message },
        { status: 429 },
      );
    }

    console.error("SEND OTP ERROR:", error);

    return NextResponse.json(
      { message: "Unable to send OTP" },
      { status: 500 },
    );
  }
}
