"use client";

import { ArrowRight, Play, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useModal } from "@/lib/modal-provider";

function AnimatedCounter({ end, label, suffix = "" }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let triggered = false;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !triggered) {
        triggered = true;
        let start = 0;
        const duration = 1500;
        const steps = 30;
        const inc = end / steps;
        const timer = setInterval(() => {
          start += inc;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, duration / steps);
        obs.disconnect();
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl sm:text-3xl font-heading font-bold text-white">{count}{suffix}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

export default function Hero() {
  const { openAuth } = useModal();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-[#050505] pt-36 pb-28">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:5rem_5rem]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/[0.02] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/[0.04] px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-blue-300">🇮🇳 Built for Indian Manufacturing</span>
            </div>

            <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span className="gradient-text">Turn 45 Min</span><br />
              <span className="text-white">of Downtime into</span><br />
              <span className="text-blue-400">5 Min of Uptime.</span>
            </h1>

            <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-xl">
              AI-powered shift handover, predictive maintenance, and a mechanic copilot that digitizes your factory&apos;s tribal knowledge. <span className="text-gray-300">No new hardware. Just your phone.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => openAuth("signup")}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-8 py-4 text-base font-semibold text-white hover:from-blue-500 hover:to-blue-400 transition-all shadow-xl shadow-blue-600/20 hover:shadow-blue-500/30">
                Book a Free 7-Day Pilot
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollTo("how-it-works")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.02] px-8 py-4 text-base font-semibold text-white hover:bg-white/[0.04] transition-all">
                <Play className="w-5 h-5" /> Watch 2-Min Demo
              </button>
            </div>

            <div className="flex gap-10 mt-12 pt-8 border-t border-white/[0.06]">
              <AnimatedCounter end={98} label="Voice Accuracy" suffix="%" />
              <AnimatedCounter end={30} label="Seconds to Send" suffix="s" />
              <AnimatedCounter end={5000} label="Shifts Logged" suffix="+" />
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block">
            <div className="relative mx-auto w-[280px]">
              <div className="absolute -inset-[2px] rounded-[3rem] bg-gradient-to-b from-blue-500/40 via-blue-500/10 to-transparent opacity-50 blur-sm" />
              <div className="relative rounded-[2.8rem] border-2 border-white/[0.08] bg-[#0a0a0a] p-3 shadow-2xl">
                <div className="mx-auto w-24 h-6 bg-black rounded-b-2xl mb-4" />
                <div className="rounded-2xl bg-[#075E54] p-3 space-y-3 min-h-[400px]">
                  <div className="flex items-center gap-2 text-green-300/80 text-[10px]">
                    <Zap className="w-3 h-3" /> WhatsApp Business
                  </div>
                  <div className="bg-[#005c4b] rounded-xl p-3 text-xs text-white space-y-2">
                    <span className="font-semibold">🤖 Shift Handover Brief</span>
                    <p className="text-[11px] leading-relaxed text-gray-100">⚠️ <strong>Critical Actions:</strong><br/>• Check Machine 4 hydraulic pressure<br/>• Call DG set vendor</p>
                    <p className="text-[11px] leading-relaxed text-gray-100">🔧 <strong>Machine Issues:</strong><br/>• CNC-4: Hydraulic leak [E-99]</p>
                    <p className="text-[11px] text-green-300">📊 300 units produced | Line 2</p>
                    <p className="text-[11px] text-green-300 pt-1 border-t border-green-800/50 mt-1">✅ Have a safe shift!</p>
                  </div>
                  <div className="bg-[#005c4b]/60 rounded-xl p-2.5 text-[11px] text-white">
                    <span className="text-orange-300 font-semibold">⚠️ ALERT: </span>
                    CNC Machine 4 has had issues for 3 consecutive shifts. Maintenance review required.
                  </div>
                </div>
                <div className="mx-auto w-32 h-1 bg-white/20 rounded-full mt-3" />
              </div>
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-8 top-20 rounded-xl border border-green-500/20 bg-green-500/10 px-3 py-2 backdrop-blur-sm">
                <p className="text-[10px] font-semibold text-green-400">✓ WhatsApp Sent</p>
              </motion.div>
            </div>

            <div className="absolute -bottom-8 -left-8 w-64 rounded-xl border border-white/[0.06] bg-[#0a0a0a]/90 backdrop-blur-xl p-4 shadow-2xl">
              <div className="flex items-center gap-1.5 mb-3"><div className="w-2 h-2 rounded-full bg-red-400/60" /><div className="w-2 h-2 rounded-full bg-yellow-400/60" /><div className="w-2 h-2 rounded-full bg-green-400/60" /></div>
              <div className="h-1.5 w-20 bg-blue-500/20 rounded-full mb-3" />
              <div className="grid grid-cols-3 gap-2">
                {[1,2,3].map(i => <div key={i} className="h-16 rounded-lg bg-white/[0.03]" />)}
              </div>
              <div className="flex gap-1 mt-2">
                <div className="h-14 flex-1 rounded bg-blue-500/10" />
                <div className="h-20 flex-1 rounded bg-blue-500/15" />
                <div className="h-10 flex-1 rounded bg-orange-500/10" />
                <div className="h-24 flex-1 rounded bg-blue-500/10" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
