// // // "use client";

// // // import { useRouter } from "next/navigation";
// // // import { motion, MotionConfig, type Variants } from "framer-motion";
// // // import {
// // //   ArrowRight, MessageSquare, Zap, FileText, Code2, Sparkles,
// // //   UserPlus, Upload, Rocket,
// // // } from "lucide-react";

// // // const fadeInUp: Variants = {
// // //   hidden: { opacity: 0, y: 24 },
// // //   visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
// // // };
// // // const stagger: Variants = {
// // //   hidden: {},
// // //   visible: { transition: { staggerChildren: 0.1 } },
// // // };
// // // const reveal = {
// // //   initial: "hidden",
// // //   whileInView: "visible",
// // //   viewport: { once: true, margin: "-40px" },
// // //   variants: stagger,
// // // } as const;

// // // const tags = ["Intelligent Conversations", "Code Generation", "Document Upload", "Creative Writing"];

// // // const features = [
// // //   { icon: MessageSquare, title: "Smart AI Chat", desc: "Ask questions and get clear answers in a simple chat." },
// // //   { icon: Code2, title: "Code Generation", desc: "Write, debug and explain code in many languages." },
// // //   { icon: FileText, title: "Images and PDFs", desc: "Upload a file and ask questions about it." },
// // //   { icon: Zap, title: "Saved Chats", desc: "Search, rename and return to your conversations." },
// // // ];

// // // const steps = [
// // //   { icon: UserPlus, title: "Create your account", desc: "Sign up with your email, Google or GitHub." },
// // //   { icon: Upload, title: "Ask or upload", desc: "Type a question, or attach an image or PDF." },
// // //   { icon: Rocket, title: "Get things done", desc: "Use the answers to learn, write and build." },
// // // ];

// // // const section = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
// // // const heading = "font-serif text-2xl font-bold tracking-tight sm:text-4xl";

// // // export default function FridayHomepage() {
// // //   const router = useRouter();

// // //   const start = (e?: React.FormEvent) => {
// // //     e?.preventDefault();
// // //     router.push("/register");
// // //   };

// // //   return (
// // //     <MotionConfig reducedMotion="user">
// // //       <div className="relative min-h-screen overflow-x-hidden bg-[#020b08] text-zinc-100">
// // //         <div className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-full max-w-4xl -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />
// // //         <div className="h-16" />

// // //         {/* HERO */}
// // //         <motion.section
// // //           id="home"
// // //           className={`${section} relative py-16 text-center sm:py-24 lg:py-32`}
// // //           initial="hidden"
// // //           animate="visible"
// // //           variants={stagger}
// // //         >
// // //           <motion.span variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
// // //             <Sparkles className="h-3.5 w-3.5" /> AI Workspace
// // //           </motion.span>
// // //           <motion.h1 variants={fadeInUp} className="mx-auto max-w-4xl text-balance font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
// // //             Your Intelligent <span className="text-emerald-400">AI</span> Companion
// // //           </motion.h1>
// // //           <motion.p variants={fadeInUp} className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-xl">
// // //             Research, write, code and think with Friday.
// // //           </motion.p>

// // //           <motion.form
// // //             variants={fadeInUp}
// // //             onSubmit={start}
// // //             className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-2 focus-within:border-emerald-500/60 sm:flex-row sm:rounded-full"
// // //           >
// // //             <input
// // //               aria-label="Ask Friday"
// // //               placeholder="Ask Friday anything..."
// // //               className="h-12 min-w-0 flex-1 bg-transparent px-4 text-base text-white outline-none placeholder:text-zinc-500"
// // //             />
// // //             <button type="submit" className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black hover:bg-zinc-200 sm:rounded-full">
// // //               Start Chatting <ArrowRight className="h-4 w-4" />
// // //             </button>
// // //           </motion.form>

// // //           <motion.ul variants={fadeInUp} className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-zinc-400">
// // //             {tags.map((tag) => (
// // //               <li key={tag} className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1.5">{tag}</li>
// // //             ))}
// // //           </motion.ul>
// // //         </motion.section>

// // //         {/* FEATURES */}
// // //         <motion.section id="features" {...reveal} className={`${section} relative scroll-mt-20 border-t border-zinc-900 py-16 sm:py-20`}>
// // //           <motion.h2 variants={fadeInUp} className={`${heading} mb-10 text-center`}>What Friday can do</motion.h2>
// // //           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
// // //             {features.map(({ icon: Icon, title, desc }) => (
// // //               <motion.article key={title} variants={fadeInUp} whileHover={{ y: -5 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:border-emerald-500/40">
// // //                 <Icon className="mb-4 h-7 w-7 text-emerald-400" />
// // //                 <h3 className="mb-2 text-lg font-semibold">{title}</h3>
// // //                 <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
// // //               </motion.article>
// // //             ))}
// // //           </div>
// // //         </motion.section>

// // //         {/* HOW IT WORKS */}
// // //         <motion.section id="how-it-works" {...reveal} className={`${section} relative scroll-mt-20 border-t border-zinc-900 py-16 sm:py-20`}>
// // //           <motion.h2 variants={fadeInUp} className={`${heading} mb-10 text-center`}>How it works</motion.h2>
// // //           <ol className="grid gap-8 md:grid-cols-3">
// // //             {steps.map(({ icon: Icon, title, desc }, i) => (
// // //               <motion.li key={title} variants={fadeInUp} className="flex gap-4 md:flex-col md:items-center md:text-center">
// // //                 <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
// // //                   <Icon className="h-6 w-6 text-emerald-400" />
// // //                 </span>
// // //                 <div>
// // //                   <h3 className="mb-1 text-lg font-semibold">{i + 1}. {title}</h3>
// // //                   <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
// // //                 </div>
// // //               </motion.li>
// // //             ))}
// // //           </ol>
// // //         </motion.section>

// // //         {/* FINAL CTA */}
// // //         <motion.section {...reveal} className={`${section} relative border-t border-zinc-900 py-20 text-center`}>
// // //           <motion.h2 variants={fadeInUp} className={heading}>Start building with Friday today</motion.h2>
// // //           <motion.button
// // //             variants={fadeInUp}
// // //             whileTap={{ scale: 0.96 }}
// // //             type="button"
// // //             onClick={() => start()}
// // //             className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 font-semibold text-black hover:bg-emerald-400 sm:w-auto"
// // //           >
// // //             Get Started Free <ArrowRight className="h-4 w-4" />
// // //           </motion.button>
// // //         </motion.section>
// // //       </div>
// // //     </MotionConfig>
// // //   );
// // // }
// // "use client";

// // import { useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import { motion, MotionConfig } from "framer-motion";
// // import { ArrowUp, ArrowRight, MessageSquare, Code2, FileText, History } from "lucide-react";

// // const ideas = ["Explain React hooks", "Write a resume summary", "Debug my code", "Plan my study week"];
// // const features = [
// //   { icon: MessageSquare, title: "Smart chat", desc: "Ask anything and get clear, structured answers.", wide: true },
// //   { icon: Code2, title: "Code help", desc: "Write, debug and explain code." },
// //   { icon: FileText, title: "Images and PDFs", desc: "Attach a file and ask about it." },
// //   { icon: History, title: "Saved chats", desc: "Search, rename and continue any conversation.", wide: true },
// // ];
// // const wrap = "mx-auto w-full max-w-5xl px-4 sm:px-6";
// // const rise = {
// //   initial: { opacity: 0, y: 20 },
// //   whileInView: { opacity: 1, y: 0 },
// //   viewport: { once: true },
// // };

// // export default function FridayHomepage() {
// //   const router = useRouter();
// //   const { status } = useSession();
// //   const [prompt, setPrompt] = useState("");
// //   const loggedIn = status === "authenticated";

// //   const start = () => {
// //     // The dashboard reads this and fills its input
// //     try {
// //       if (prompt.trim()) sessionStorage.setItem("friday:prompt", prompt.trim());
// //     } catch {}
// //     router.push(loggedIn ? "/dashboard" : "/register");
// //   };

// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <div className="relative min-h-dvh overflow-x-hidden bg-[#050807] pt-16 text-zinc-100">
// //         <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-full max-w-3xl -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[120px]" />

// //         <motion.section {...rise} className={`${wrap} relative pb-16 pt-14 text-center sm:pt-24`}>
// //           <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
// //             What can <span className="text-emerald-400">Friday</span> do for you today?
// //           </h1>
// //           <p className="mx-auto mt-4 max-w-xl text-zinc-400 sm:text-lg">
// //             Research, write, code and think in one simple chat.
// //           </p>

// //           <form
// //             onSubmit={(e) => { e.preventDefault(); start(); }}
// //             className="mx-auto mt-8 max-w-2xl rounded-3xl border border-white/10 bg-zinc-900/80 p-3 text-left shadow-2xl backdrop-blur focus-within:border-emerald-500/60"
// //           >
// //             <textarea
// //               aria-label="Message Friday"
// //               rows={2}
// //               value={prompt}
// //               onChange={(e) => setPrompt(e.target.value)}
// //               onKeyDown={(e) => {
// //                 if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
// //                   e.preventDefault();
// //                   start();
// //                 }
// //               }}
// //               placeholder="Ask Friday anything..."
// //               className="w-full resize-none bg-transparent px-2 py-1 text-base outline-none placeholder:text-zinc-500"
// //             />
// //             <div className="flex items-center justify-between">
// //               <span className="px-2 text-xs text-zinc-500">
// //                 {loggedIn ? "Opens your dashboard" : "Free to sign up"}
// //               </span>
// //               <button type="submit" aria-label="Start chatting" className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-black transition hover:bg-emerald-400 active:scale-95">
// //                 <ArrowUp className="h-5 w-5" />
// //               </button>
// //             </div>
// //           </form>

// //           <div className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2">
// //             {ideas.map((idea) => (
// //               <button key={idea} type="button" onClick={() => setPrompt(idea)} className="min-h-10 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 hover:border-emerald-500/50">
// //                 {idea}
// //               </button>
// //             ))}
// //           </div>
// //         </motion.section>

// //         <section id="features" className={`${wrap} relative grid gap-3 py-12 sm:grid-cols-3 sm:gap-4`}>
// //           {features.map(({ icon: Icon, title, desc, wide }) => (
// //             <motion.article {...rise} key={title} className={`rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-emerald-500/40 ${wide ? "sm:col-span-2" : ""}`}>
// //               <Icon className="mb-5 h-6 w-6 text-emerald-400" />
// //               <h2 className="text-lg font-semibold">{title}</h2>
// //               <p className="mt-1 text-sm text-zinc-400">{desc}</p>
// //             </motion.article>
// //           ))}
// //         </section>

// //         <motion.section {...rise} className={`${wrap} relative py-16 text-center`}>
// //           <h2 className="text-2xl font-semibold sm:text-4xl">Ready when you are</h2>
// //           <button type="button" onClick={start} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-8 font-semibold text-black hover:bg-zinc-200 sm:w-auto">
// //             {loggedIn ? "Open dashboard" : "Get started free"} <ArrowRight className="h-4 w-4" />
// //           </button>
// //         </motion.section>
// //       </div>
// //     </MotionConfig>
// //   );
// // }


// "use client";

// import { useEffect, useLayoutEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { motion, MotionConfig } from "framer-motion";
// import { ArrowUp, ArrowRight, MessageSquare, Code2, FileText, History } from "lucide-react";

// const ideas = ["Explain React hooks", "Write a resume summary", "Debug my code", "Plan my study week"];
// const features = [
//   { icon: MessageSquare, title: "Smart chat", desc: "Ask anything and get clear, structured answers.", wide: true },
//   { icon: Code2, title: "Code help", desc: "Write, debug and explain code." },
//   { icon: FileText, title: "Images and PDFs", desc: "Attach a file and ask about it." },
//   { icon: History, title: "Saved chats", desc: "Search, rename and continue any conversation.", wide: true },
// ];
// const uses = [
//   { who: "Students", text: "Understand a topic in simple words, make notes and plan your study week." },
//   { who: "Developers", text: "Find bugs, understand unfamiliar code and draft new functions." },
//   { who: "Writers", text: "Draft emails, posts and resumes, then improve the tone." },
// ];
// const steps = [
//   { title: "Sign up", desc: "Use your email, Google or GitHub." },
//   { title: "Ask or attach", desc: "Type a question, or add an image or PDF." },
//   { title: "Keep going", desc: "Ask follow-ups, copy answers or export the chat." },
// ];
// const faqs = [
//   { q: "What is Friday AI?", a: "A chat assistant for learning, writing and coding." },
//   { q: "Can I upload files?", a: "Yes. You can attach images and PDFs and ask about them." },
//   { q: "Are my chats saved?", a: "Yes. You can search, rename, export and delete them." },
//   { q: "Can Friday be wrong?", a: "Yes. AI answers can contain mistakes, so check important facts." },
// ];
// const wrap = "mx-auto w-full max-w-5xl px-4 sm:px-6";
// const rise = {
//   initial: { opacity: 0, y: 20 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true },
// };

// // Types and erases the ideas inside the empty input
// function useTyped(words: string[]) {
//   const [text, setText] = useState("");
//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     let word = 0, length = 0, step = 1;
//     let timer: ReturnType<typeof setTimeout>;
//     const tick = () => {
//       length += step;
//       setText(words[word].slice(0, length));
//       let wait = step > 0 ? 70 : 35;
//       if (length === words[word].length) { step = -1; wait = 1400; }
//       if (length === 0) { step = 1; word = (word + 1) % words.length; }
//       timer = setTimeout(tick, wait);
//     };
//     timer = setTimeout(tick, 600);
//     return () => clearTimeout(timer);
//   }, [words]);
//   return text;
// }

// export default function FridayHomepage() {
//   const router = useRouter();
//   const { status } = useSession();
//   const [prompt, setPrompt] = useState("");
//   const loggedIn = status === "authenticated";
//   const typed = useTyped(ideas);
//   const root = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     gsap.registerPlugin(ScrollTrigger);
//     const media = gsap.matchMedia(root);
//     media.add("(prefers-reduced-motion: no-preference)", () => {
//       gsap.from(".word", { yPercent: 60, opacity: 0, filter: "blur(8px)", duration: 0.8, stagger: 0.07, ease: "power3.out" });
//       gsap.to(".orb", { x: 40, y: -30, scale: 1.15, duration: 6, yoyo: true, repeat: -1, ease: "sine.inOut" });
//       gsap.to(".glow", { yPercent: 120, ease: "none", scrollTrigger: { start: 0, end: 900, scrub: true } });
//       gsap.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
//       gsap.utils.toArray<HTMLElement>(".line").forEach((line) => {
//         gsap.from(line, { scaleX: 0, transformOrigin: "left", duration: 1, ease: "power2.out", scrollTrigger: { trigger: line, start: "top 85%" } });
//       });
//     });
//     return () => media.revert();
//   }, []);

//   const start = () => {
//     // The dashboard reads this and fills its input
//     try {
//       if (prompt.trim()) sessionStorage.setItem("friday:prompt", prompt.trim());
//     } catch {}
//     router.push(loggedIn ? "/dashboard" : "/register");
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <div ref={root} className="relative min-h-dvh overflow-x-hidden bg-[#050807] pt-16 text-zinc-100">
//         <div className="progress fixed inset-x-0 top-16 z-40 h-0.5 origin-left scale-x-0 bg-emerald-400" />
//         <div className="glow pointer-events-none absolute inset-x-0 top-0 flex justify-center">
//           <div className="orb h-96 w-full max-w-3xl rounded-full bg-emerald-500/20 blur-[120px]" />
//         </div>

//         <motion.section {...rise} className={`${wrap} relative pb-16 pt-14 text-center sm:pt-24`}>
//           <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
//             {"What can Friday do for you today?".split(" ").map((word, i) => (
//               <span key={i} className={`word mr-[0.25em] inline-block ${word === "Friday" ? "text-emerald-400" : ""}`}>
//                 {word}
//               </span>
//             ))}
//           </h1>
//           <p className="mx-auto mt-4 max-w-xl text-zinc-400 sm:text-lg">
//             Research, write, code and think in one simple chat.
//           </p>

//           <form
//             onSubmit={(e) => { e.preventDefault(); start(); }}
//             className="mx-auto mt-8 max-w-2xl rounded-3xl border border-white/10 bg-zinc-900/80 p-3 text-left shadow-2xl backdrop-blur focus-within:border-emerald-500/60"
//           >
//             <textarea
//               aria-label="Message Friday"
//               rows={2}
//               value={prompt}
//               onChange={(e) => setPrompt(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
//                   e.preventDefault();
//                   start();
//                 }
//               }}
//               placeholder={typed || "Ask Friday anything..."}
//               className="w-full resize-none !border-0 bg-transparent px-2 py-1 text-base !shadow-none !outline-none !ring-0 placeholder:text-zinc-500"
//             />
//             <div className="flex items-center justify-between">
//               <span className="px-2 text-xs text-zinc-500">
//                 {loggedIn ? "Opens your dashboard" : "Free to sign up"}
//               </span>
//               <button type="submit" aria-label="Start chatting" className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-black transition hover:bg-emerald-400 active:scale-95">
//                 <ArrowUp className="h-5 w-5" />
//               </button>
//             </div>
//           </form>

//           <div className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2">
//             {ideas.map((idea) => (
//               <button key={idea} type="button" onClick={() => setPrompt(idea)} className="min-h-10 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 hover:border-emerald-500/50">
//                 {idea}
//               </button>
//             ))}
//           </div>
//         </motion.section>

//         <section id="features" className={`${wrap} relative grid gap-3 py-12 sm:grid-cols-3 sm:gap-4`}>
//           {features.map(({ icon: Icon, title, desc, wide }) => (
//             <motion.article {...rise} key={title} whileHover={{ y: -6, scale: 1.01 }} className={`rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-emerald-500/40 ${wide ? "sm:col-span-2" : ""}`}>
//               <Icon className="mb-5 h-6 w-6 text-emerald-400" />
//               <h2 className="text-lg font-semibold">{title}</h2>
//               <p className="mt-1 text-sm text-zinc-400">{desc}</p>
//             </motion.article>
//           ))}
//         </section>

//         <section id="use-cases" className={`${wrap} relative py-12`}>
//           <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">Made for everyday work</h2>
//           <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
//             {uses.map((u) => (
//               <motion.article {...rise} key={u.who} whileHover={{ y: -6 }} className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
//                 <h3 className="font-semibold text-emerald-400">For {u.who}</h3>
//                 <p className="mt-2 text-sm leading-relaxed text-zinc-400">{u.text}</p>
//               </motion.article>
//             ))}
//           </div>
//         </section>

//         <section id="how-it-works" className={`${wrap} relative py-12`}>
//           <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">How Friday works</h2>
//           <ol className="grid gap-6 sm:grid-cols-3">
//             {steps.map((step, i) => (
//               <motion.li {...rise} key={step.title} >
//                 <span className="line mb-4 block h-px bg-emerald-500" />
//                 <h3 className="font-semibold">{i + 1}. {step.title}</h3>
//                 <p className="mt-1 text-sm text-zinc-400">{step.desc}</p>
//               </motion.li>
//             ))}
//           </ol>
//         </section>

//         <section id="faq" className="relative mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
//           <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">Common questions</h2>
//           <div className="space-y-2">
//             {faqs.map((f) => (
//               <details key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5">
//                 <summary className="cursor-pointer py-4 font-medium">{f.q}</summary>
//                 <p className="pb-4 text-sm text-zinc-400">{f.a}</p>
//               </details>
//             ))}
//           </div>
//         </section>

//         <motion.section {...rise} className={`${wrap} relative py-16 text-center`}>
//           <h2 className="text-2xl font-semibold sm:text-4xl">Ready when you are</h2>
//           <button type="button" onClick={start} className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-8 font-semibold text-black hover:bg-zinc-200 sm:w-auto">
//             {loggedIn ? "Open dashboard" : "Get started free"} <ArrowRight className="h-4 w-4" />
//           </button>
//         </motion.section>
//       </div>
//     </MotionConfig>
//   );
// }


"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUp,
  ArrowRight,
  MessageSquare,
  Code2,
  FileText,
  History,
} from "lucide-react";

const ideas = [
  "Explain React hooks",
  "Write a resume summary",
  "Debug my code",
  "Plan my study week",
];

const features = [
  {
    icon: MessageSquare,
    title: "Smart chat",
    desc: "Ask anything and get clear, structured answers.",
    wide: true,
  },
  {
    icon: Code2,
    title: "Code help",
    desc: "Write, debug and explain code.",
  },
  {
    icon: FileText,
    title: "Images and PDFs",
    desc: "Attach a file and ask about it.",
  },
  {
    icon: History,
    title: "Saved chats",
    desc: "Search, rename and continue any conversation.",
    wide: true,
  },
];

const uses = [
  {
    who: "Students",
    text: "Understand a topic in simple words, make notes and plan your study week.",
  },
  {
    who: "Developers",
    text: "Find bugs, understand unfamiliar code and draft new functions.",
  },
  {
    who: "Writers",
    text: "Draft emails, posts and resumes, then improve the tone.",
  },
];

const steps = [
  {
    title: "Sign up",
    desc: "Use your email, Google or GitHub.",
  },
  {
    title: "Ask or attach",
    desc: "Type a question, or add an image or PDF.",
  },
  {
    title: "Keep going",
    desc: "Ask follow-ups, copy answers or export the chat.",
  },
];

const faqs = [
  {
    q: "What is Friday AI?",
    a: "Friday AI is an AI chat assistant for learning, writing and coding.",
  },
  {
    q: "Can I upload files?",
    a: "Yes. You can attach images and PDFs and ask questions about them.",
  },
  {
    q: "Are my chats saved?",
    a: "Yes. You can search, rename, export and delete your conversations.",
  },
  {
    q: "Can Friday AI be wrong?",
    a: "Yes. AI answers can contain mistakes, so always check important facts.",
  },
];

const wrap = "mx-auto w-full max-w-5xl px-4 sm:px-6";

const rise = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

// Types and erases the ideas inside the empty input
function useTyped(words: string[]): string {
  const [text, setText] = useState("");

  useEffect(() => {
    if (
      words.length === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let wordIndex = 0;
    let length = 0;
    let step = 1;

    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      length += step;

      setText(words[wordIndex].slice(0, length));

      let wait = step > 0 ? 70 : 35;

      if (length === words[wordIndex].length) {
        step = -1;
        wait = 1400;
      }

      if (length === 0) {
        step = 1;
        wordIndex = (wordIndex + 1) % words.length;
      }

      timer = setTimeout(tick, wait);
    };

    timer = setTimeout(tick, 600);

    return () => clearTimeout(timer);
  }, [words]);

  return text;
}

export default function FridayHomepage() {
  const router = useRouter();
  const { status } = useSession();

  const [prompt, setPrompt] = useState("");

  const loggedIn = status === "authenticated";
  const typed = useTyped(ideas);

  const root = useRef<HTMLDivElement>(null);

  // GSAP animations
  useLayoutEffect(() => {
    const element = root.current;

    if (!element) return;

    gsap.registerPlugin(ScrollTrigger);

    // Pass the actual DOM element, not the React ref object.
    const media = gsap.matchMedia(element);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".word", {
        yPercent: 60,
        opacity: 0,
        filter: "blur(8px)",
        duration: 0.8,
        stagger: 0.07,
        ease: "power3.out",
      });

      gsap.to(".orb", {
        x: 40,
        y: -30,
        scale: 1.15,
        duration: 6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      gsap.to(".glow", {
        yPercent: 120,
        ease: "none",
        scrollTrigger: {
          start: 0,
          end: 900,
          scrub: true,
        },
      });

      gsap.fromTo(
        ".progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: 0.3,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".line").forEach((line) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left",
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
          },
        });
      });
    });

    return () => {
      media.revert();
    };
  }, []);

  const start = () => {
    try {
      if (prompt.trim()) {
        sessionStorage.setItem("friday:prompt", prompt.trim());
      }
    } catch {
      // Continue navigation if sessionStorage is unavailable.
    }

    router.push(loggedIn ? "/dashboard" : "/register");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={root}
        className="relative min-h-dvh overflow-x-hidden bg-[#050807] pt-16 text-zinc-100"
      >
        {/* Scroll progress */}
        <div className="progress fixed inset-x-0 top-16 z-40 h-0.5 origin-left scale-x-0 bg-emerald-400" />

        {/* Background glow */}
        <div className="glow pointer-events-none absolute inset-x-0 top-0 flex justify-center">
          <div className="orb h-96 w-full max-w-3xl rounded-full bg-emerald-500/20 blur-[120px]" />
        </div>

        {/* Hero section */}
        <motion.section
          {...rise}
          className={`${wrap} relative pb-16 pt-14 text-center sm:pt-24`}
        >
        
<h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
  {"Meet Friday AI – Your Intelligent AI Chat Assistant"
    .split(" ")
    .map((word, index) => (
      <span
        key={`${word}-${index}`}
        className={`word mr-[0.25em] inline-block ${
          word === "Friday" || word === "AI"
            ? "text-emerald-400"
            : ""
        }`}
      >
        {word}
      </span>
    ))}
</h1>


          <p className="mx-auto mt-4 max-w-xl text-zinc-400 sm:text-lg">
            Research, write, code and think with Friday AI. Your intelligent AI
            chat assistant, built by Dipak Vaja.
          </p>

          {/* Prompt form */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              start();
            }}
            className="mx-auto mt-8 max-w-2xl rounded-3xl border border-white/10 bg-zinc-900/80 p-3 text-left shadow-2xl backdrop-blur focus-within:border-emerald-500/60"
          >
            <textarea
              aria-label="Message Friday"
              rows={2}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  start();
                }
              }}
              placeholder={typed || "Ask Friday anything..."}
              className="w-full resize-none !border-0 bg-transparent px-2 py-1 text-base !shadow-none !outline-none !ring-0 placeholder:text-zinc-500"
            />

            <div className="flex items-center justify-between">
              <span className="px-2 text-xs text-zinc-500">
                {loggedIn ? "Opens your dashboard" : "Free to sign up"}
              </span>

              <button
                type="submit"
                aria-label="Start chatting"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-black transition hover:bg-emerald-400 active:scale-95"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
          </form>

          {/* Suggested prompts */}
          <div className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2">
            {ideas.map((idea) => (
              <button
                key={idea}
                type="button"
                onClick={() => setPrompt(idea)}
                className="min-h-10 rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm text-zinc-300 hover:border-emerald-500/50"
              >
                {idea}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Features */}
        <section
          id="features"
          className={`${wrap} relative grid gap-3 py-12 sm:grid-cols-3 sm:gap-4`}
        >
          {features.map(({ icon: Icon, title, desc, wide }) => (
            <motion.article
              {...rise}
              key={title}
              whileHover={{ y: -6, scale: 1.01 }}
              className={`rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-emerald-500/40 ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <Icon className="mb-5 h-6 w-6 text-emerald-400" />

              <h2 className="text-lg font-semibold">{title}</h2>

              <p className="mt-1 text-sm text-zinc-400">{desc}</p>
            </motion.article>
          ))}
        </section>

        {/* Use cases */}
        <section id="use-cases" className={`${wrap} relative py-12`}>
          <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">
            Made for everyday work
          </h2>

          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {uses.map((use) => (
              <motion.article
                {...rise}
                key={use.who}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-semibold text-emerald-400">
                  For {use.who}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {use.text}
                </p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className={`${wrap} relative py-12`}>
          <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">
            How Friday works
          </h2>

          <ol className="grid gap-6 sm:grid-cols-3">
            {steps.map((step, index) => (
              <motion.li {...rise} key={step.title}>
                <span className="line mb-4 block h-px bg-emerald-500" />

                <h3 className="font-semibold">
                  {index + 1}. {step.title}
                </h3>

                <p className="mt-1 text-sm text-zinc-400">{step.desc}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="relative mx-auto w-full max-w-3xl px-4 py-12 sm:px-6"
        >
          <h2 className="mb-6 text-center text-2xl font-semibold sm:text-4xl">
            Common questions
          </h2>

          <div className="space-y-2">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5"
              >
                <summary className="cursor-pointer py-4 font-medium">
                  {faq.q}
                </summary>

                <p className="pb-4 text-sm text-zinc-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <motion.section
          {...rise}
          className={`${wrap} relative py-16 text-center`}
        >
          <h2 className="text-2xl font-semibold sm:text-4xl">
            Ready when you are
          </h2>

          <button
            type="button"
            onClick={start}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-8 font-semibold text-black hover:bg-zinc-200 sm:w-auto"
          >
            {loggedIn ? "Open dashboard" : "Get started free"}

            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.section>
      </div>
    </MotionConfig>
  );
}
