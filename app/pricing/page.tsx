"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { Check, Sparkles, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Starter", icon: Sparkles, monthly: 0, yearly: 0, tagline: "For trying Friday out",
    features: ["50 messages / day", "Standard response speed", "Basic chat memory", "Community support"],
    cta: "Start Free", highlight: false, route: "/register",
  },
  {
    name: "Pro", icon: Zap, monthly: 19, yearly: 15, tagline: "For everyday power users",
    features: ["Unlimited messages", "Priority response speed", "Extended chat memory", "Code generation & debugging", "File & document analysis", "Email support"],
    cta: "Upgrade to Pro", highlight: true, route: "/register",
  },
  {
    name: "Team", icon: Crown, monthly: 49, yearly: 39, tagline: "For teams that ship together",
    features: ["Everything in Pro", "Shared team workspace", "Admin & usage controls", "Custom integrations", "Dedicated onboarding", "Priority 24/7 support"],
    cta: "Contact Sales", highlight: false, route: "/contact",
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const router = useRouter();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#030303] text-zinc-100">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-full max-w-4xl -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]" />

        <motion.header
          className="relative mx-auto max-w-4xl px-4 pb-12 pt-24 text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" /> Simple, Transparent Pricing
          </span>
          <h1 className="mb-5 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Plans That <span className="text-emerald-400">Grow With You</span>
          </h1>
          <p className="mb-8 text-base text-zinc-400 sm:text-xl">
            Start free, upgrade when you need more power. Cancel anytime.
          </p>

          <div className="inline-flex gap-1 rounded-full border border-zinc-800 bg-zinc-900/60 p-1.5">
            {[false, true].map((isYearly) => (
              <button
                key={String(isYearly)}
                type="button"
                aria-pressed={yearly === isYearly}
                onClick={() => setYearly(isYearly)}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium ${
                  yearly === isYearly ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                {isYearly ? "Yearly" : "Monthly"}
                {isYearly && (
                  <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-500">Save 20%</span>
                )}
              </button>
            ))}
          </div>
        </motion.header>

        <section className="relative mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 pb-24 sm:px-6 lg:grid-cols-3 lg:gap-6">
          {plans.map(({ icon: Icon, ...plan }, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className={`relative mx-auto flex w-full max-w-md flex-col rounded-3xl border p-6 sm:p-8 ${
                plan.highlight
                  ? "border-emerald-500/50 bg-zinc-900/60 shadow-[0_0_40px_rgba(16,185,129,0.15)]"
                  : "border-zinc-800 bg-zinc-900/20 hover:border-emerald-500/40"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-black">
                  Most Popular
                </span>
              )}
              <Icon className="mb-5 h-8 w-8 text-emerald-400" />
              <h2 className="text-xl font-semibold">{plan.name}</h2>
              <p className="mb-6 mt-1 text-sm text-zinc-400">{plan.tagline}</p>
              <p className="mb-6">
                <span className="text-4xl font-bold">${yearly ? plan.yearly : plan.monthly}</span>
                <span className="text-sm text-zinc-500"> / month</span>
              </p>
              <button
                type="button"
                onClick={() => router.push(plan.route)}
                className={`mb-8 w-full rounded-full py-3 text-sm font-semibold ${
                  plan.highlight ? "bg-emerald-500 text-black hover:bg-emerald-400" : "bg-zinc-800 hover:bg-zinc-700"
                }`}
              >
                {plan.cta}
              </button>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </section>

        <section className="relative mx-auto max-w-3xl border-t border-zinc-900 px-4 pb-28 pt-16 text-center">
          <h2 className="mb-3 font-serif text-2xl font-bold sm:text-3xl">Still have questions?</h2>
          <p className="mb-8 text-zinc-400">We&apos;re happy to help you pick the right plan for your team.</p>
          <button
            type="button"
            onClick={() => router.push("/contact")}
            className="rounded-full border border-emerald-500/50 px-8 py-3 text-sm font-semibold hover:bg-emerald-500/10"
          >
            Contact Support
          </button>
        </section>
      </div>
    </MotionConfig>
  );
}