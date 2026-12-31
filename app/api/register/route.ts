// // // import { NextResponse } from "next/server";
// // // import bcrypt from "bcryptjs";
// // // import { prisma } from "@/app/lib/prisma";

// // // export async function POST(req: Request) {
// // //   try {
// // //     const body = await req.json();

// // //     const { name, email, password } = body;

// // //     if (!name || !email || !password) {
// // //       return NextResponse.json(
// // //         { message: "All fields are required" },
// // //         { status: 400 }
// // //       );
// // //     }

// // //     const existingUser = await prisma.user.findUnique({
// // //       where: {
// // //         email,
// // //       },
// // //     });

// // //     if (existingUser) {
// // //       return NextResponse.json(
// // //         { message: "User already exists" },
// // //         { status: 400 }
// // //       );
// // //     }

// // //     const hashedPassword = await bcrypt.hash(password, 10);

// // //     await prisma.user.create({
// // //       data: {
// // //         name,
// // //         email,
// // //         password: hashedPassword,
// // //       },
// // //     });

// // //     return NextResponse.json(
// // //       {
// // //         success: true,
// // //         message: "User created successfully",
// // //       },
// // //       {
// // //         status: 201,
// // //       }
// // //     );
// // //   } catch (error) {
// // //     console.log(error);

// // //     return NextResponse.json(
// // //       {
// // //         message: "Something went wrong",
// // //       },
// // //       {
// // //         status: 500,
// // //       }
// // //     );
// // //   }
// // // }


// // import { NextResponse } from "next/server";
// // import bcrypt from "bcryptjs";
// // import { prisma } from "@/app/lib/prisma";
// // import { createAndSendOTP } from "@/lib/otp";

// // export async function POST(req: Request) {
// //   try {
// //     const body = await req.json();

// //     const name = body.name?.trim();
// //     const email = body.email?.trim().toLowerCase();
// //     const password = body.password;

// //     if (!name || !email || !password) {
// //       return NextResponse.json(
// //         { message: "All fields are required" },
// //         { status: 400 },
// //       );
// //     }

// //     if (typeof password !== "string" || password.length < 8) {
// //       return NextResponse.json(
// //         { message: "Password must be at least 8 characters" },
// //         { status: 400 },
// //       );
// //     }

// //     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
// //       return NextResponse.json(
// //         { message: "Invalid email address" },
// //         { status: 400 },
// //       );
// //     }

// //     const existingUser = await prisma.user.findUnique({
// //       where: { email },
// //     });

// //     if (existingUser) {
// //       return NextResponse.json(
// //         {
// //           message: existingUser.emailVerified
// //             ? "User already exists"
// //             : "Account already registered. Please verify your email.",
// //         },
// //         { status: 409 },
// //       );
// //     }

// //     const hashedPassword = await bcrypt.hash(password, 12);

// //     const user = await prisma.user.create({
// //       data: {
// //         name,
// //         email,
// //         password: hashedPassword,
// //         emailVerified: null,
// //       },
// //     });

// //     try {
// //       await createAndSendOTP(email);
// //     } catch (error) {
// //       // Remove incomplete registration if email delivery fails
// //       await prisma.user.delete({
// //         where: { id: user.id },
// //       });

// //       throw error;
// //     }

// //     return NextResponse.json(
// //       {
// //         success: true,
// //         message: "OTP sent to your email",
// //         email,
// //       },
// //       { status: 201 },
// //     );
// //   } catch (error) {
// //     console.error("REGISTER ERROR:", error);

// //     return NextResponse.json(
// //       { message: "Unable to register. Please try again." },
// //       { status: 500 },
// //     );
// //   }
// // }
// import { NextResponse } from "next/server";
// import { randomBytes } from "crypto";
// import bcrypt from "bcryptjs";
// import { prisma } from "@/app/lib/prisma";
// import { createAndSendOTP } from "@/lib/otp";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const name = body.name?.trim();
//     const email = body.email?.trim().toLowerCase();

//     if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       return NextResponse.json({ message: "Enter your name and a valid email" }, { status: 400 });
//     }

//     const user = await prisma.user.findUnique({ where: { email } });
//     if (user?.emailVerified) {
//       return NextResponse.json({ message: "User already exists. Please log in." }, { status: 409 });
//     }

//     // Placeholder nobody knows; the real password is set after OTP
//     const password = await bcrypt.hash(randomBytes(32).toString("hex"), 10);
//     await prisma.user.upsert({
//       where: { email },
//       update: { name, password },
//       create: { name, email, password },
//     });

//     await createAndSendOTP(email);
//     return NextResponse.json({ success: true });
//   } catch (error) {
//     if (error instanceof Error && error.message.includes("wait before")) {
//       return NextResponse.json({ message: error.message }, { status: 429 });
//     }
//     console.error("REGISTER ERROR:", error);
//     return NextResponse.json({ message: "Unable to send OTP. Please try again." }, { status: 500 });
//   }
// }
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "@/app/lib/prisma";
import { createAndSendOTP } from "@/lib/otp";

export async function POST(req: Request) {
  let step = "input";
  try {
    const body = await req.json();
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ message: "Enter your name and a valid email" }, { status: 400 });
    }

    step = "database";
    const user = await prisma.user.findUnique({ where: { email } });
    if (user?.emailVerified) {
      return NextResponse.json({ message: "User already exists. Please log in." }, { status: 409 });
    }

    // Placeholder nobody knows; the real password is set after OTP
    const password = await bcrypt.hash(randomBytes(32).toString("hex"), 10);
    await prisma.user.upsert({
      where: { email },
      update: { name, password },
      create: { name, email, password },
    });

    step = "otp-email";
    await createAndSendOTP(email);
    return NextResponse.json({ success: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    if (error instanceof Error && error.message.includes("wait before")) {
      return NextResponse.json({ message: error.message }, { status: 429 });
    }
    console.error("REGISTER ERROR:", step, error);
    // Temporary: show where it failed. Remove once fixed.
    const reason = error?.code ?? error?.errorCode ?? error?.name ?? "unknown";
    return NextResponse.json(
      { message: `Unable to send OTP (${step}: ${reason})` },
      { status: 500 }
    );
  }
}