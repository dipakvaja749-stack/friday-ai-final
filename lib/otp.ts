
import { randomInt } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { sendVerificationEmail } from "@/lib/email";

export function generateOTP() {
  return randomInt(100000, 1000000).toString();
}

export async function createAndSendOTP(email: string) {
  const existing = await prisma.emailVerification.findUnique({
    where: { email },
  });

  // 60-second resend cooldown
  if (
    existing &&
    Date.now() - existing.updatedAt.getTime() < 60 * 1000
  ) {
    throw new Error("Please wait before requesting another OTP");
  }

  const otp = generateOTP();
  const hashedOTP = await bcrypt.hash(otp, 10);

  await prisma.emailVerification.upsert({
    where: { email },
    update: {
      otp: hashedOTP,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0,
    },
    create: {
      email,
      otp: hashedOTP,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
      attempts: 0,
    },
  });

  try {
    await sendVerificationEmail(email, otp);
  } catch (error) {
    await prisma.emailVerification.deleteMany({
      where: { email },
    });

    throw error;
  }
}
