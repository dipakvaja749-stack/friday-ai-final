

// // // // import type { NextAuthConfig } from "next-auth";
// // // // import Credentials from "next-auth/providers/credentials";
// // // // import { LoginSchema } from "@/modules/auth/validations/login.schema";
// // // // import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
// // // // import bcrypt from "bcryptjs";

// // // // const authRepository = new AuthRepository();

// // // // export default {
// // // //   providers: [
// // // //     Credentials({
     
// // // // async authorize(credentials) {
// // // //   const validatedFields = LoginSchema.safeParse(credentials);

// // // //   if (!validatedFields.success) return null;

// // // //   const { email, password } = validatedFields.data;

// // // //   const user = await authRepository.findByEmail(email);

// // // //   if (!user) return null;

// // // //   const passwordMatch = await bcrypt.compare(
// // // //     password,
// // // //     user.password
// // // //   );

// // // //   if (!passwordMatch) return null;

// // // //   // Check email verification
// // // //   if (!user.emailVerified) {
// // // //     throw new Error("EMAIL_NOT_VERIFIED");
// // // //   }

// // // //   return {
// // // //     id: user.id,
// // // //     name: user.name,
// // // //     email: user.email,
// // // //   };
// // // // },

// // // //     }),
// // // //   ],
// // // // } satisfies NextAuthConfig;


// // // import type { NextAuthConfig } from "next-auth";
// // // import { CredentialsSignin } from "next-auth";
// // // import Credentials from "next-auth/providers/credentials";
// // // import { LoginSchema } from "@/modules/auth/validations/login.schema";
// // // import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
// // // import bcrypt from "bcryptjs";

// // // const authRepository = new AuthRepository();

// // // class EmailNotVerifiedError extends CredentialsSignin {
// // //   code = "EMAIL_NOT_VERIFIED";
// // // }

// // // export default {
// // //   providers: [
// // //     Credentials({
// // //       async authorize(credentials) {
// // //         const validatedFields = LoginSchema.safeParse(credentials);

// // //         if (!validatedFields.success) return null;

// // //         const { email, password } = validatedFields.data;

// // //         const user = await authRepository.findByEmail(email);

// // //         if (!user) return null;

// // //         const passwordMatch = await bcrypt.compare(
// // //           password,
// // //           user.password
// // //         );

// // //         if (!passwordMatch) return null;

// // //         // Check email verification
// // //         if (!user.emailVerified) {
// // //           throw new EmailNotVerifiedError();
// // //         }

// // //         return {
// // //           id: user.id,
// // //           name: user.name,
// // //           email: user.email,
// // //         };
// // //       },
// // //     }),
// // //   ],
// // // } satisfies NextAuthConfig;

// // import type { NextAuthConfig } from "next-auth";
// // import { CredentialsSignin } from "next-auth";
// // import Credentials from "next-auth/providers/credentials";
// // import { LoginSchema } from "@/modules/auth/validations/login.schema";
// // import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
// // import bcrypt from "bcryptjs";

// // const authRepository = new AuthRepository();

// // class EmailNotVerifiedError extends CredentialsSignin {
// //   code = "EMAIL_NOT_VERIFIED";
// // }

// // export default {
// //   providers: [
// //     Credentials({
// //       async authorize(credentials) {
// //         console.log("AUTH 1: started");

// //         const validatedFields = LoginSchema.safeParse(credentials);
// //         if (!validatedFields.success) {
// //           console.log("AUTH 2: invalid input", validatedFields.error.issues);
// //           return null;
// //         }

// //         const { email, password } = validatedFields.data;

// //         try {
// //           const startedAt = Date.now();
// //           const user = await authRepository.findByEmail(email);
// //           console.log("AUTH 3:", {
// //             userFound: !!user,
// //             verified: !!user?.emailVerified,
// //             databaseMs: Date.now() - startedAt,
// //           });
// //           if (!user) return null;

// //           const passwordMatch = await bcrypt.compare(password, user.password);
// //           console.log("AUTH 4: password match:", passwordMatch);
// //           if (!passwordMatch) return null;

// //           // Check email verification
// //           if (!user.emailVerified) throw new EmailNotVerifiedError();

// //           console.log("AUTH 5: success");
// //           return { id: user.id, name: user.name, email: user.email };
// //         } catch (error) {
// //           console.error("AUTH ERROR:", error);
// //           throw error;
// //         }
// //       },
// //     }),
// //   ],
// // } satisfies NextAuthConfig;

// import type { NextAuthConfig } from "next-auth";
// import { CredentialsSignin } from "next-auth";
// import Credentials from "next-auth/providers/credentials";
// import Google from "next-auth/providers/google";
// import GitHub from "next-auth/providers/github";

// import { LoginSchema } from "@/modules/auth/validations/login.schema";
// import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
// import bcrypt from "bcryptjs";

// const authRepository = new AuthRepository();

// class EmailNotVerifiedError extends CredentialsSignin {
//   code = "EMAIL_NOT_VERIFIED";
// }

// export default {
//   providers: [
//     Google,
//     GitHub,

//     Credentials({
//       async authorize(credentials) {
//         const validatedFields = LoginSchema.safeParse(credentials);

//         if (!validatedFields.success) return null;

//         const { email, password } = validatedFields.data;

//         const user = await authRepository.findByEmail(email);

//         if (!user || !user.password) return null;

//         const passwordMatch = await bcrypt.compare(
//           password,
//           user.password
//         );

//         if (!passwordMatch) return null;

//         if (!user.emailVerified) {
//           throw new EmailNotVerifiedError();
//         }

//         return {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//         };
//       },
//     }),
//   ],
// } satisfies NextAuthConfig;

import type { NextAuthConfig } from "next-auth";
import { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

import { LoginSchema } from "@/modules/auth/validations/login.schema";
import { AuthRepository } from "@/modules/auth/repositories/auth.repository";
import bcrypt from "bcryptjs";

const authRepository = new AuthRepository();

class EmailNotVerifiedError extends CredentialsSignin {
  code = "EMAIL_NOT_VERIFIED";
}

export default {
  providers: [
    // Lets a Google/GitHub sign-in join an existing account with the same email
    Google({ allowDangerousEmailAccountLinking: true }),
    GitHub({ allowDangerousEmailAccountLinking: true }),

    Credentials({
      async authorize(credentials) {
        const validatedFields = LoginSchema.safeParse(credentials);

        if (!validatedFields.success) return null;

        const { email, password } = validatedFields.data;

        const user = await authRepository.findByEmail(email);

        if (!user || !user.password) return null;

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) return null;

        if (!user.emailVerified) {
          throw new EmailNotVerifiedError();
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
      },
    }),
  ],
} satisfies NextAuthConfig;