"use client";

import { Check, Zap, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useModal } from "@/lib/modal-provider";

const PLANS = [
  {
    name: "Starter", tagline: "For small factories", price: "2,000",
    features: ["Up to 30 shifts/month", "Voice-to-WhatsApp handover", "English & Hindi support", "Basic shift dashboard", "Email support"],
    ctaLabel: "Start Free Trial", accent: "border-white/[0.06]", btnStyle: "border border-white/10 bg-transparent hover:bg-white/[0.03] text-white",
  },
  {
    name: "Pro", tagline: "For growing plants", price: "5,000", popular: true,
    features: ["Unlimited shifts", "Auto-maintenance ticketing", "3-shift trend analysis", "Manager analytics dashboard", "WebSocket real-time updates", "Priority WhatsApp support"],
    ctaLabel: "Book a Pilot", accent: "border-blue-500/30 bg-blue-500/[0.03]", btnStyle: "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/20",
  },
  {
    name: "Copilot", tagline: "Enterprise intelligence", price: "15,000",
    features: ["Everything in Pro", "AI Maintenance Copilot (RAG)", "PDF manual ingestion + embeddings", "Auto-suggest fixes from history", "Page-level citation engine", "Dedicated account manager"],
    ctaLabel: "Contact Sales", accent: "border-orange-500/20 bg-orange-500/[0.02]", btnStyle: "border border-orange-500/30 bg-transparent hover:bg-orange-500/[0.05] text-white",
  },
];

export default function Pricing() {
  const { openAuth } = useModal();

  return (
    <section id="pricing" className="relative py-32 px-6 bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block text-xs font-semibold text-green-400 uppercase tracking-[0.2em] mb-4">Simple Pricing</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">Pays for itself in <span className="gradient-text-blue">one prevented breakdown.</span></h2>
          <p className="text-gray-500 text-lg">Prices in INR. GST applicable. Cancel anytime.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              className={`relative rounded-2xl border ${p.accent} bg-[#0a0a0a] p-8 flex flex-col ${p.popular ? "scale-[1.03] shadow-2xl shadow-blue-500/5 z-10" : ""}`}>
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20">
                  <Zap className="w-3 h-3" /> Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-heading text-xl font-bold text-white">{p.name}</h3>
                  {p.name === "Copilot" && <Sparkles className="w-4 h-4 text-orange-400" />}
                </div>
                <p className="text-sm text-gray-500">{p.tagline}</p>
              </div>

              <div className="mb-8">
                <span className="text-sm text-gray-500 align-top">₹</span>
                <span className="text-5xl font-heading font-bold text-white">{p.price}</span>
                <span className="text-sm text-gray-500">/mo per factory</span>
              </div>

              <ul className="space-y-3.5 mb-10 flex-1">
                {p.features.map((f, fi) => (
                  <li key={fi} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>

              <button onClick={() => openAuth("signup")}
                className={`block text-center rounded-xl py-3.5 text-sm font-semibold transition-all ${p.btnStyle}`}>
                {p.ctaLabel}
              </button>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-600 mt-10">All plans include 7-day free trial. No credit card required.</p>
      </div>
    </section>
  );
}
