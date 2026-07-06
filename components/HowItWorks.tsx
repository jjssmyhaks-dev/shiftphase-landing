"use client";

import { Mic, Brain, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = [
  { num: "01", icon: Mic, title: "Talk to It", desc: "Supervisors and mechanics use their voice on their personal phones — in English, Hindi, or Hinglish.", color: "from-blue-500 to-blue-600", glow: "shadow-blue-500/10" },
  { num: "02", icon: Brain, title: "AI Structures It", desc: "We extract machines, error codes, and production numbers automatically. No manual entry.", color: "from-purple-500 to-purple-600", glow: "shadow-purple-500/10" },
  { num: "03", icon: MessageSquare, title: "WhatsApp & Dashboards", desc: "Data lands where your team works: WhatsApp for the floor, dashboards for management.", color: "from-green-500 to-green-600", glow: "shadow-green-500/10" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1e3a5f08,transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-20">
          <span className="inline-block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-4">Simple Setup</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-500 text-lg">From voice to action in three steps. Zero IT team required.</p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-[15%] right-[15%] h-0.5">
            <div className="h-full bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-green-500/30 rounded-full" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {STEPS.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }}
                className="relative text-center group">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.color} bg-opacity-10 flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg ${s.glow} group-hover:scale-110 transition-transform duration-500`}>
                  <s.icon className="w-9 h-9 text-white" />
                </div>
                <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-heading font-bold text-gray-600 hidden lg:block">{s.num}</span>

                <div className="glass-card p-6 mt-4 group-hover:border-white/[0.1] transition-all duration-500">
                  <h3 className="font-heading text-xl font-bold text-white mb-3">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>

                {i < 2 && <ArrowRight className="hidden lg:block absolute top-8 -right-5 w-5 h-5 text-gray-700" />}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
