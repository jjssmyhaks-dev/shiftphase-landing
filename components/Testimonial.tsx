"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Testimonial() {
  return (
    <section className="relative py-32 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#3b82f608,transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-500/20 text-yellow-500/40" />)}
          </div>

          <blockquote className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-white leading-relaxed mb-10">
            &ldquo;Earlier, my morning shift wasted 30 minutes just figuring out what broke last night. Now they get a <span className="text-green-400">WhatsApp message before they even park their scooty</span>. This is magic.&rdquo;
          </blockquote>

          <div className="flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-lg font-bold text-white mb-3">RK</div>
            <p className="font-semibold text-white">Rajesh Kumar</p>
            <p className="text-sm text-gray-500">Plant Manager, Auto Parts Ltd., Pune</p>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-16 pt-12 border-t border-white/[0.04]">
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-gray-400">98%</div>
              <div className="text-xs text-gray-600 mt-1">Voice Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-gray-400">30s</div>
              <div className="text-xs text-gray-600 mt-1">Avg. Handover Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-gray-400">₹0</div>
              <div className="text-xs text-gray-600 mt-1">Hardware Cost</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-heading font-bold text-gray-400">24/7</div>
              <div className="text-xs text-gray-600 mt-1">WhatsApp Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
