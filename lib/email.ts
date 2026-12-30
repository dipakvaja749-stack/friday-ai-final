
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendVerificationEmail(
  email: string,
  otp: string,
) {
  const info = await transporter.sendMail({
    from: `"Friday AI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your Friday AI account",
    html: `
      <div style="font-family: Arial; max-width: 500px; margin: auto; padding: 30px; background: #111827; color: white; border-radius: 12px;">
        <h1 style="color: #10A37F;">Friday AI</h1>
        <h2>Email Verification</h2>
        <p>Use the OTP below to verify your email address.</p>

        <div style="font-size: 32px; font-weight: bold; letter-spacing: 10px; padding: 20px; text-align: center; background: #1f2937; border-radius: 8px;">
          ${otp}
        </div>

        <p style="color: #9ca3af;">This OTP expires in 5 minutes.</p>
        <p style="color: #9ca3af;">If you didn't request this, ignore this email.</p>
      </div>
    `,
  });

  return info;
}
