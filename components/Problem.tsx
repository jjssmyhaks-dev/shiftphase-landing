"use client";

import { ClipboardX, UserMinus, MessageCircleWarning } from "lucide-react";
import { motion } from "framer-motion";

const PROBLEMS = [
  { icon: ClipboardX, title: "The Morning Shitshow", desc: "Night shift leaves messy logbooks. Morning shift walks in blind. Machine 4 is broken — and nobody knows why.", stat: "30 min", statLabel: "wasted every morning" },
  { icon: UserMinus, title: "The Retiring Expert", desc: "Your senior mechanic is retiring. 30 years of tribal knowledge walks out. Junior guys spend hours flipping through 500-page manuals.", stat: "45 min", statLabel: "to find the right page" },
  { icon: MessageCircleWarning, title: "WhatsApp Chaos", desc: "Critical production data is buried in 50 different WhatsApp groups. No traceability. No trend analysis. No accountability.", stat: "50+", statLabel: "WhatsApp groups per factory" },
];

export default function Problem() {
  return (
    <section className="relative py-32 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#1a1a2e10,transparent_70%)]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block text-xs font-semibold text-orange-400 uppercase tracking-[0.2em] mb-4">The Reality</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">The Factory Floor<br /><span className="text-red-400">is Losing Time.</span></h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">Every shift change bleeds precious minutes into paper logs and WhatsApp chaos.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {PROBLEMS.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="relative group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative glass-card p-8 h-full">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 group-hover:bg-red-500/15 transition-colors">
                  <p.icon className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white mb-3">{p.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm mb-6">{p.desc}</p>
                <div className="pt-4 border-t border-white/[0.04] flex items-baseline gap-2">
                  <span className="text-3xl font-heading font-bold text-red-400">{p.stat}</span>
                  <span className="text-xs text-gray-600">{p.statLabel}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
