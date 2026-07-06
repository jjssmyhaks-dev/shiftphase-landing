"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useModal } from "@/lib/modal-provider";

export default function CTA() {
  const { openAuth } = useModal();

  return (
    <section id="cta" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#050505]">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-[#050505] to-[#050505]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/[0.03] rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to stop<br /><span className="gradient-text">the downtime?</span>
        </h2>
        <p className="text-lg text-gray-400 mb-12 max-w-lg mx-auto">
          Setup takes 10 minutes. No IT team required. Try it free for 7 days.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => openAuth("signup")}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-10 py-4 text-base font-semibold text-white hover:from-orange-400 hover:to-orange-500 transition-all shadow-2xl shadow-orange-500/20">
            Book Your Free Pilot Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <a href="https://wa.me/91" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-10 py-4 text-base font-semibold text-white hover:bg-white/[0.04] transition-all">
            <MessageCircle className="w-5 h-5 text-green-400" /> Chat on WhatsApp
          </a>
        </div>

        <p className="text-sm text-gray-600 mt-6">🔒 No credit card required. No lock-in contracts.</p>
      </motion.div>
    </section>
  );
}
