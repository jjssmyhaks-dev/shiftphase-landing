"use client";

import { Mic, BarChart3, Wrench, Check, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useModal } from "@/lib/modal-provider";

const FEATURES = [
  {
    tag: "Shift Handover (V1)", tagColor: "text-blue-400", bgGlow: "from-blue-500/10",
    title: "Voice to WhatsApp in 30 Seconds",
    desc: "Supervisors speak into their phone — in English, Hindi, or Hinglish. AI structures it and WhatsApps the incoming shift instantly.",
    bullets: ["Whisper AI transcription", "Hinglish & regional accent support", "Auto-WhatsApp to next supervisor", "Zero typing required"],
    icon: Mic, color: "text-blue-400", bg: "bg-blue-500/10",
    visual: () => (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-48 h-96 rounded-3xl border-2 border-white/[0.06] bg-[#0a0a0a] p-2 shadow-2xl">
          <div className="rounded-2xl bg-[#075E54] p-3 h-full space-y-2">
            <div className="text-[9px] text-green-300/60">WhatsApp</div>
            <div className="bg-[#005c4b] rounded-xl p-2.5 text-[10px] text-white space-y-1">
              <span className="font-semibold">🤖 Shift Handover</span>
              <p className="leading-relaxed text-green-100">⚠️ Check Machine 4<br/>📊 300 units Line 2<br/>✅ Have a safe shift!</p>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-2 right-0 w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center animate-float">
          <Mic className="w-6 h-6 text-blue-400" />
        </div>
      </div>
    ),
  },
  {
    tag: "Predictive Dashboard (V2)", tagColor: "text-purple-400", bgGlow: "from-purple-500/10",
    title: "Catch Breakdowns Before They Happen",
    desc: "If Machine 4 has issues for 3 consecutive shifts, the manager gets an alert. Auto-generates maintenance tickets. Tracks downtime trends.",
    bullets: ["3-shift trend analysis", "Auto-ticketing via Celery", "Real-time WebSocket dashboard", "Production bar charts"],
    icon: BarChart3, color: "text-purple-400", bg: "bg-purple-500/10",
    visual: () => (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-64 rounded-xl border border-white/[0.06] bg-[#0a0a0a] p-4 shadow-2xl">
          <div className="flex items-center gap-1.5 mb-4"><div className="w-2 h-2 rounded-full bg-red-400/40" /><div className="w-2 h-2 rounded-full bg-yellow-400/40" /><div className="w-2 h-2 rounded-full bg-green-400/40" /></div>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[1,2,3,4].map(i => <div key={i} className="h-14 rounded bg-white/[0.03] flex items-end"><div className="w-full rounded-sm bg-purple-500/20" style={{height:`${30+i*10}%`}} /></div>)}
          </div>
          <div className="h-2 w-24 bg-purple-500/20 rounded-full" />
          <div className="mt-3 p-2 rounded-lg bg-orange-500/10 border border-orange-500/10">
            <p className="text-[10px] text-orange-400">⚠️ Machine 4: 3-shift alert triggered</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    tag: "Mechanic Copilot (V3)", tagColor: "text-orange-400", bgGlow: "from-orange-500/10",
    title: "Your Senior Mechanic's Brain. Digitized.",
    desc: '"Error 409 on CNC 4?" → AI searches manuals & past logs → "Check Valve 4B. Manual Page 42. Fixed Oct 12 by replacing filter."',
    bullets: ["pgvector RAG search", "PDF manual ingestion", "Page-level citations", "Voice query on mobile"],
    icon: Wrench, color: "text-orange-400", bg: "bg-orange-500/10",
    visual: () => (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-56 rounded-xl border border-white/[0.06] bg-[#0a0a0a] p-3 shadow-2xl space-y-2">
          <div className="flex items-center gap-2 text-[10px] text-gray-500"><Wrench className="w-3 h-3 text-orange-400" /> Maintenance Copilot</div>
          <div className="rounded-lg bg-orange-500/5 border border-orange-500/10 p-2 text-[11px]">
            <p className="text-white font-medium mb-1">Error 409 — CNC Machine 4</p>
            <p className="text-gray-400 leading-relaxed">Check <span className="text-orange-400">Valve 4B</span>. See <span className="text-blue-400">Manual p.42</span>. Fixed Oct 12 by replacing filter.</p>
          </div>
          <div className="text-[9px] text-gray-600">Sources: CNC Manual, p.42 | Shift log Oct 12</div>
        </div>
      </div>
    ),
  },
];

export default function Features() {
  const { openAuth } = useModal();

  return (
    <section id="features" className="relative py-32 px-6 bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1e3a5f08,transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-24">
          <span className="inline-block text-xs font-semibold text-blue-400 uppercase tracking-[0.2em] mb-4">The Solution</span>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">One Platform.<br /><span className="gradient-text-blue">Total Floor Control.</span></h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">Three modules working together to eliminate downtime from shift change to machine repair.</p>
        </motion.div>

        {FEATURES.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-center mb-32 last:mb-0`}>
            <div className="flex-1">
              <span className={`inline-block text-xs font-semibold ${f.tagColor} uppercase tracking-wider mb-4`}>{f.tag}</span>
              <h3 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-8 text-lg">{f.desc}</p>
              <ul className="space-y-3 mb-8">
                {f.bullets.map((b, bi) => (
                  <li key={bi} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-green-500" />
                    </div>
                    {b}
                  </li>
                ))}
              </ul>
              <button onClick={() => openAuth("signup")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                Try it free <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center relative">
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${f.bgGlow} to-transparent opacity-30 blur-xl`} />
              <div className="relative h-[380px] flex items-center justify-center">
                <f.visual />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
