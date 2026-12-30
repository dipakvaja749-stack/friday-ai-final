"use client";

import { useRouter } from "next/navigation";
import { motion, MotionConfig, type Variants } from "framer-motion";
import {
  ArrowRight, MessageSquare, Zap, FileText, Code2, Sparkles,
  UserPlus, Upload, Rocket,
} from "lucide-react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const reveal = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, margin: "-40px" },
  variants: stagger,
} as const;

const tags = ["Intelligent Conversations", "Code Generation", "Document Upload", "Creative Writing"];

const features = [
  { icon: MessageSquare, title: "Smart AI Chat", desc: "Ask questions and get clear answers in a simple chat." },
  { icon: Code2, title: "Code Generation", desc: "Write, debug and explain code in many languages." },
  { icon: FileText, title: "Images and PDFs", desc: "Upload a file and ask questions about it." },
  { icon: Zap, title: "Saved Chats", desc: "Search, rename and return to your conversations." },
];

const steps = [
  { icon: UserPlus, title: "Create your account", desc: "Sign up with your email, Google or GitHub." },
  { icon: Upload, title: "Ask or upload", desc: "Type a question, or attach an image or PDF." },
  { icon: Rocket, title: "Get things done", desc: "Use the answers to learn, write and build." },
];

const section = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const heading = "font-serif text-2xl font-bold tracking-tight sm:text-4xl";

export default function FridayHomepage() {
  const router = useRouter();

  const start = (e?: React.FormEvent) => {
    e?.preventDefault();
    router.push("/register");
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#020b08] text-zinc-100">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-full max-w-4xl -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />
        <div className="h-16" />

        {/* HERO */}
        <motion.section
          id="home"
          className={`${section} relative py-16 text-center sm:py-24 lg:py-32`}
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.span variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" /> AI Workspace
          </motion.span>
          <motion.h1 variants={fadeInUp} className="mx-auto max-w-4xl text-balance font-serif text-4xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Your Intelligent <span className="text-emerald-400">AI</span> Companion
          </motion.h1>
          <motion.p variants={fadeInUp} className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-xl">
            Research, write, code and think with Friday.
          </motion.p>

          <motion.form
            variants={fadeInUp}
            onSubmit={start}
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-2 focus-within:border-emerald-500/60 sm:flex-row sm:rounded-full"
          >
            <input
              aria-label="Ask Friday"
              placeholder="Ask Friday anything..."
              className="h-12 min-w-0 flex-1 bg-transparent px-4 text-base text-white outline-none placeholder:text-zinc-500"
            />
            <button type="submit" className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-black hover:bg-zinc-200 sm:rounded-full">
              Start Chatting <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.ul variants={fadeInUp} className="mt-6 flex flex-wrap justify-center gap-2 text-xs text-zinc-400">
            {tags.map((tag) => (
              <li key={tag} className="rounded-full border border-zinc-800 bg-zinc-900/40 px-3 py-1.5">{tag}</li>
            ))}
          </motion.ul>
        </motion.section>

        {/* FEATURES */}
        <motion.section id="features" {...reveal} className={`${section} relative scroll-mt-20 border-t border-zinc-900 py-16 sm:py-20`}>
          <motion.h2 variants={fadeInUp} className={`${heading} mb-10 text-center`}>What Friday can do</motion.h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.article key={title} variants={fadeInUp} whileHover={{ y: -5 }} className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:border-emerald-500/40">
                <Icon className="mb-4 h-7 w-7 text-emerald-400" />
                <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* HOW IT WORKS */}
        <motion.section id="how-it-works" {...reveal} className={`${section} relative scroll-mt-20 border-t border-zinc-900 py-16 sm:py-20`}>
          <motion.h2 variants={fadeInUp} className={`${heading} mb-10 text-center`}>How it works</motion.h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <motion.li key={title} variants={fadeInUp} className="flex gap-4 md:flex-col md:items-center md:text-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
                  <Icon className="h-6 w-6 text-emerald-400" />
                </span>
                <div>
                  <h3 className="mb-1 text-lg font-semibold">{i + 1}. {title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{desc}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </motion.section>

        {/* FINAL CTA */}
        <motion.section {...reveal} className={`${section} relative border-t border-zinc-900 py-20 text-center`}>
          <motion.h2 variants={fadeInUp} className={heading}>Start building with Friday today</motion.h2>
          <motion.button
            variants={fadeInUp}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => start()}
            className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-8 font-semibold text-black hover:bg-emerald-400 sm:w-auto"
          >
            Get Started Free <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.section>
      </div>
    </MotionConfig>
  );
}