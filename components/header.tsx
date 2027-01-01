/* eslint-disable react-hooks/set-state-in-effect */
// // "use client";

// // import React, { useState } from "react";
// // import { usePathname, useRouter } from "next/navigation";
// // import { Sparkles, Menu, X } from "lucide-react";
// // const HIDDEN_ROUTES = ["/login", "/register", "/dashboard"];
// // export default function Header() {
// //   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

// //     const router = useRouter();
// //   const pathname = usePathname();

// //   if (HIDDEN_ROUTES.includes(pathname)) {
// //     return null;
// //   }

// //   return (
// //     <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-zinc-900 bg-[#030303]/80 backdrop-blur-md">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
// //         {/* Logo */}
// //         <div
// //           onClick={() => router.push("/")}
// //           className="flex items-center gap-2 cursor-pointer group"
// //         >
// //           <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-teal-500 to-emerald-600 flex items-center justify-center shadow-[0_0_15px_rgba(20,184,166,0.5)] group-hover:rotate-6 transition-transform">
// //             <Sparkles className="h-4 w-4 text-white" />
// //           </div>
// //           <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
// //             Friday <span className="text-emerald-400 font-medium">AI</span>
// //           </span>
// //         </div>

// //         {/* Desktop Navigation */}
// //         <nav className="hidden md:flex items-center gap-8">
// //           <button onClick={() => router.push("/")} className="text-sm text-zinc-400 hover:text-white transition-colors">
// //             Home
// //           </button>
// //           <button onClick={() => router.push("/features")} className="text-sm text-zinc-400 hover:text-white transition-colors">
// //             Features
// //           </button>
// //           <button onClick={() => router.push("/pricing")} className="text-sm text-zinc-400 hover:text-white transition-colors">
// //             Pricing
// //           </button>
// //         </nav>

// //         {/* Login + Register Buttons */}
// //         <div className="hidden md:flex items-center gap-3">
// //           <button
// //             onClick={() => router.push("/login")}
// //             className="text-sm font-medium text-zinc-300 hover:text-white px-4 py-2 rounded-full border border-transparent hover:border-zinc-800 transition-all"
// //           >
// //             Login
// //           </button>

// //           <button
// //             onClick={() => router.push("/register")}
// //             className="relative inline-flex items-center justify-center rounded-full bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-400 px-6 py-2 text-sm font-semibold text-black shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(20,184,166,0.55)] hover:brightness-110 active:scale-95"
// //           >
// //             Register
// //           </button>
// //         </div>

// //         {/* Mobile Menu Button */}
// //         <button
// //           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
// //           className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
// //         >
// //           {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
// //         </button>
// //       </div>

// //       {/* Mobile Navigation Dropdown */}
// //       {mobileMenuOpen && (
// //         <div className="md:hidden border-b border-zinc-900 bg-[#030303] px-4 pt-2 pb-4 space-y-3 shadow-2xl">
// //           <button
// //             onClick={() => { setMobileMenuOpen(false); router.push("/"); }}
// //             className="block w-full text-left py-2 text-base font-medium text-zinc-400 hover:text-white"
// //           >
// //             Home
// //           </button>
// //           <button
// //             onClick={() => { setMobileMenuOpen(false); router.push("/features"); }}
// //             className="block w-full text-left py-2 text-base font-medium text-zinc-400 hover:text-white"
// //           >
// //             Features
// //           </button>
// //           <button
// //             onClick={() => { setMobileMenuOpen(false); router.push("/pricing"); }}
// //             className="block w-full text-left py-2 text-base font-medium text-zinc-400 hover:text-white"
// //           >
// //             Pricing
// //           </button>
// //           <div className="flex gap-3 pt-3">
// //             <button
// //               onClick={() => { setMobileMenuOpen(false); router.push("/login"); }}
// //               className="flex-1 py-2.5 rounded-full border border-zinc-700 text-sm font-medium text-zinc-200"
// //             >
// //               Login
// //             </button>
// //             <button
// //               onClick={() => { setMobileMenuOpen(false); router.push("/register"); }}
// //               className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 text-sm font-semibold text-black shadow-lg"
// //             >
// //               Register
// //             </button>
// //           </div>
// //         </div>
// //       )}
// //     </header>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { signOut, useSession } from "next-auth/react";
// import { Sparkles, Menu, X, LogOut } from "lucide-react";

// const HIDDEN_ROUTES = ["/login", "/register", "/dashboard"];
// const NAV_LINKS = [
//   { href: "/", label: "Home" },
//   { href: "/features", label: "Features" },
//   { href: "/pricing", label: "Pricing" },
// ];

// export default function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const pathname = usePathname();
//   const { data: session, status } = useSession();

//   // /dashboard/chat/... par pan header na dekhay
//   if (HIDDEN_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))) {
//     return null;
//   }

//   const name = session?.user?.name || session?.user?.email || "User";
//   const close = () => setMenuOpen(false);
//   const logout = () => signOut({ callbackUrl: "/login" });

//   const auth =
//     status === "loading" ? (
//       <div className="h-9 w-32 animate-pulse rounded-full bg-zinc-900" />
//     ) : session ? (
//       <div className="flex w-full items-center justify-between gap-3">
//         <Link href="/dashboard" onClick={close} className="flex min-w-0 items-center gap-2">
//           <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-semibold uppercase text-white">
//             {name.charAt(0)}
//           </span>
//           <span className="max-w-40 truncate text-sm font-medium text-zinc-200">{name}</span>
//         </Link>
//         <button
//           onClick={logout}
//           className="flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-red-500/40 hover:text-red-400"
//         >
//           <LogOut className="h-4 w-4" />
//           Logout
//         </button>
//       </div>
//     ) : (
//       <div className="flex w-full items-center gap-3">
//         <Link
//           href="/login"
//           onClick={close}
//           className="flex-1 rounded-full border border-zinc-800 px-4 py-2 text-center text-sm font-medium text-zinc-300 hover:text-white md:border-transparent"
//         >
//           Login
//         </Link>
//         <Link
//           href="/register"
//           onClick={close}
//           className="flex-1 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-6 py-2 text-center text-sm font-semibold text-black hover:brightness-110"
//         >
//           Register
//         </Link>
//       </div>
//     );

//   return (
//     <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-900 bg-[#030303]/90 backdrop-blur-md">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
//         <Link href="/" onClick={close} className="flex items-center gap-2">
//           <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-teal-500 to-emerald-600">
//             <Sparkles className="h-4 w-4 text-white" />
//           </span>
//           <span className="text-xl font-bold tracking-tight text-white">
//             Friday <span className="font-medium text-emerald-400">AI</span>
//           </span>
//         </Link>

//         <nav className="hidden items-center gap-8 md:flex">
//           {NAV_LINKS.map((l) => (
//             <Link key={l.href} href={l.href} className="text-sm text-zinc-400 hover:text-white">
//               {l.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="hidden md:block">{auth}</div>

//         <button
//           onClick={() => setMenuOpen((o) => !o)}
//           aria-label="Toggle menu"
//           aria-expanded={menuOpen}
//           className="p-2 text-zinc-400 hover:text-white md:hidden"
//         >
//           {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//         </button>
//       </div>

//       {menuOpen && (
//         <div className="space-y-1 bg-[#030303] px-4 pb-4 pt-2 md:hidden">
//           {NAV_LINKS.map((l) => (
//             <Link key={l.href} href={l.href} onClick={close} className="block py-2 font-medium text-zinc-400 hover:text-white">
//               {l.label}
//             </Link>
//           ))}
//           <div className="pt-3">{auth}</div>
//         </div>
//       )}
//     </header>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Sparkles, Menu, X, LogOut, LayoutDashboard } from "lucide-react";

const HIDDEN_ROUTES = ["/login", "/register", "/dashboard"];
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
];
const primary = "flex h-10 items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 text-sm font-semibold text-black hover:bg-emerald-400";
const secondary = "flex h-10 items-center justify-center gap-2 rounded-full border border-white/10 px-5 text-sm text-zinc-300 hover:text-white";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { status } = useSession();

  useEffect(() => setOpen(false), [pathname]);

  if (HIDDEN_ROUTES.some((r) => pathname === r || pathname.startsWith(`${r}/`))) return null;

  const actions =
    status === "loading" ? (
      <div className="h-10 w-32 animate-pulse rounded-full bg-zinc-900" />
    ) : status === "authenticated" ? (
      <>
        <Link href="/dashboard" className={primary}><LayoutDashboard className="h-4 w-4" /> Dashboard</Link>
        <button type="button" onClick={() => signOut({ callbackUrl: "/login" })} className={secondary}>
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </>
    ) : (
      <>
        <Link href="/login" className={secondary}>Login</Link>
        <Link href="/register" className={primary}>Sign up</Link>
      </>
    );

  const links = LINKS.map((l) => (
    <Link
      key={l.href}
      href={l.href}
      onClick={() => setOpen(false)}
      className={`rounded-xl px-3 py-3 text-sm md:py-2 ${pathname === l.href ? "bg-white/[0.06] text-white" : "text-zinc-400 hover:text-white"}`}
    >
      {l.label}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-[#050807]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500">
            <Sparkles className="h-4 w-4 text-black" />
          </span>
          Friday <span className="text-emerald-400">AI</span>
        </Link>
        <nav className="hidden gap-1 md:flex">{links}</nav>
        <div className="hidden gap-2 md:flex">{actions}</div>
        <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="flex h-11 w-11 items-center justify-center text-zinc-300 md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-t border-white/5 bg-[#050807] p-4 md:hidden">
          {links}
          <div className="mt-3 grid grid-cols-2 gap-2">{actions}</div>
        </div>
      )}
    </header>
  );
}