
// "use client";

// import { useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";
// import { Mail, Loader2, ArrowRight, RefreshCw } from "lucide-react";

// export default function VerifyEmailPage() {
//   const router = useRouter();
//   const searchParams = useSearchParams();

//   const [email, setEmail] = useState(
//     searchParams.get("email") || ""
//   );
//   const [otp, setOtp] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [resending, setResending] = useState(false);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const handleVerify = async (e: React.FormEvent) => {
//     e.preventDefault();

//     setError("");
//     setMessage("");

//     if (!email.trim()) {
//       setError("Email is required");
//       return;
//     }

//     if (!/^\d{6}$/.test(otp)) {
//       setError("Please enter a valid 6-digit OTP");
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch("/api/auth/verify-otp", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email: email.trim().toLowerCase(),
//           otp,
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "OTP verification failed");
//         return;
//       }

//       setMessage("Email verified successfully!");

//       setTimeout(() => {
//         router.push("/login");
//       }, 1200);

//     } catch {
//       setError("Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResend = async () => {
//     setError("");
//     setMessage("");

//     if (!email.trim()) {
//       setError("Email is required");
//       return;
//     }

//     setResending(true);

//     try {
//       const response = await fetch("/api/auth/send-otp", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email: email.trim().toLowerCase(),
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         setError(data.message || "Unable to resend OTP");
//         return;
//       }

//       setMessage(data.message || "OTP sent successfully!");
//     } catch {
//       setError("Unable to resend OTP");
//     } finally {
//       setResending(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#080808] px-4">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="w-full max-w-md rounded-2xl border border-[#2A2A2A] bg-[#111111] p-8 shadow-2xl"
//       >
//         <div className="mb-7 text-center">
//           <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10A37F]/10">
//             <Mail className="h-7 w-7 text-[#10A37F]" />
//           </div>

//           <h1 className="text-2xl font-bold text-white">
//             Verify Your Email
//           </h1>

//           <p className="mt-2 text-sm text-white/50">
//             Enter the 6-digit verification code sent to your email.
//           </p>
//         </div>

//         <form onSubmit={handleVerify} className="space-y-5">
//           <div>
//             <label className="mb-2 block text-sm text-white/70">
//               Email Address
//             </label>

//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="name@example.com"
//               required
//               className="w-full rounded-xl border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-3 text-sm text-white outline-none focus:border-[#10A37F]/60"
//             />
//           </div>

//           <div>
//             <label className="mb-2 block text-sm text-white/70">
//               Verification Code
//             </label>

//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={6}
//               value={otp}
//               onChange={(e) => {
//                 setOtp(e.target.value.replace(/\D/g, ""));
//                 setError("");
//               }}
//               placeholder="000000"
//               required
//               className="w-full rounded-xl border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-4 text-center text-2xl font-bold tracking-[12px] text-white outline-none focus:border-[#10A37F]/60"
//             />
//           </div>

//           <AnimatePresence>
//             {error && (
//               <motion.div
//                 initial={{ opacity: 0, y: -5 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0 }}
//                 className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400"
//               >
//                 {error}
//               </motion.div>
//             )}

//             {message && (
//               <motion.div
//                 initial={{ opacity: 0, y: -5 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0 }}
//                 className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-center text-sm text-green-400"
//               >
//                 {message}
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <button
//             type="submit"
//             disabled={loading || otp.length !== 6}
//             className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10A37F] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D8F6E] disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             {loading ? (
//               <Loader2 className="h-5 w-5 animate-spin" />
//             ) : (
//               <>
//                 Verify Email
//                 <ArrowRight size={17} />
//               </>
//             )}
//           </button>
//         </form>

//         <div className="mt-6 text-center">
//           <p className="mb-3 text-sm text-white/40">
//             Didn t receive the verification code?
//           </p>

//           <button
//             type="button"
//             onClick={handleResend}
//             disabled={resending}
//             className="inline-flex items-center gap-2 text-sm font-medium text-[#10A37F] hover:text-[#0D8F6E] disabled:opacity-50"
//           >
//             {resending ? (
//               <Loader2 size={15} className="animate-spin" />
//             ) : (
//               <RefreshCw size={15} />
//             )}
//             Resend OTP
//           </button>
//         </div>

//         <div className="mt-6 text-center">
//           <button
//             type="button"
//             onClick={() => router.push("/login")}
//             className="text-xs text-white/40 hover:text-white"
//           >
//             Back to Login
//           </button>
//         </div>
//       </motion.div>
//     </div>
//   );
// }

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Loader2, ArrowRight, RefreshCw } from "lucide-react";

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [email, setEmail] = useState(
    searchParams.get("email") || ""
  );
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "OTP verification failed");
        return;
      }

      setMessage("Email verified successfully!");

      setTimeout(() => {
        router.push("/login");
      }, 1200);

    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    setResending(true);

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to resend OTP");
        return;
      }

      setMessage(data.message || "OTP sent successfully!");

    } catch {
      setError("Unable to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080808] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border border-[#2A2A2A] bg-[#111111] p-8 shadow-2xl"
      >
        <div className="mb-7 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#10A37F]/10">
            <Mail className="h-7 w-7 text-[#10A37F]" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Verify Your Email
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Enter the 6-digit verification code sent to your email.
          </p>
        </div>

        <form onSubmit={handleVerify} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/70">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              required
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-3 text-sm text-white outline-none focus:border-[#10A37F]/60"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/70">
              Verification Code
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => {
                setOtp(e.target.value.replace(/\D/g, ""));
                setError("");
              }}
              placeholder="000000"
              required
              className="w-full rounded-xl border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-4 text-center text-2xl font-bold tracking-[12px] text-white outline-none focus:border-[#10A37F]/60"
            />
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-center text-sm text-red-400"
              >
                {error}
              </motion.div>
            )}

            {message && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-center text-sm text-green-400"
              >
                {message}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading || otp.length !== 6}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#10A37F] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D8F6E] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                Verify Email
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="mb-3 text-sm text-white/40">
            Didn&apos;t receive the verification code?
          </p>

          <button
            type="button"
            onClick={handleResend}
            disabled={resending}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#10A37F] hover:text-[#0D8F6E] disabled:opacity-50"
          >
            {resending ? (
              <Loader2 size={15} className="animate-spin" />
            ) : (
              <RefreshCw size={15} />
            )}
            Resend OTP
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => router.push("/login")}
            className="text-xs text-white/40 hover:text-white"
          >
            Back to Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#080808]">
          <Loader2 className="h-8 w-8 animate-spin text-[#10A37F]" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
