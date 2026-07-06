"use client";

import { useState } from "react";
import { X, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { motion, AnimatePresence } from "framer-motion";

const V3_DASHBOARD = process.env.NEXT_PUBLIC_V3_DASHBOARD_URL || "http://localhost:3000/dashboard";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: "login" | "signup";
}

export default function AuthModal({ open, onClose, defaultTab = "signup" }: AuthModalProps) {
  const [tab, setTab] = useState<"login" | "signup">(defaultTab);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [factoryName, setFactoryName] = useState("");
  const [phone, setPhone] = useState("");

  const reset = () => {
    setError(""); setEmail(""); setPassword(""); setFullName(""); setFactoryName(""); setPhone("");
    setTab(defaultTab);
  };

  const handleClose = () => { reset(); onClose(); };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    const { error: e2 } = await supabase.auth.signInWithPassword({ email, password });
    if (e2) { setError(e2.message); setLoading(false); return; }
    setLoading(false);
    window.location.href = V3_DASHBOARD;
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    const { data, error: e2 } = await supabase.auth.signUp({
      email, password,
      options: {
        data: { full_name: fullName, factory_name: factoryName, phone },
      },
    });
    if (e2) { setError(e2.message); setLoading(false); return; }

    // Create profile via API
    if (data.user) {
      try {
        await fetch(`${process.env.NEXT_PUBLIC_V3_BACKEND_URL || "http://localhost:8000"}/api/v1/profile`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: data.user.id, email, full_name: fullName,
            role: "plant_manager", factory_name: factoryName, phone,
          }),
        });
      } catch { /* non-critical */ }
    }

    setLoading(false);
    window.location.href = V3_DASHBOARD;
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

          <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-8 shadow-2xl">
            <button onClick={handleClose} className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/[0.05] transition-colors">
              <X className="w-5 h-5" />
            </button>

            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-lg font-heading font-bold text-white">Factory<span className="text-blue-400">AI</span></span>
            </div>

            {/* Tabs */}
            <div className="flex rounded-xl bg-white/[0.03] p-1 mb-6">
              {(["signup", "login"] as const).map(t => (
                <button key={t} onClick={() => { setTab(t); setError(""); }}
                  className={`flex-1 rounded-lg py-2.5 text-sm font-semibold transition-all ${tab === t ? "bg-white text-black shadow-sm" : "text-gray-400 hover:text-white"}`}>
                  {t === "signup" ? "Start Free Trial" : "Login"}
                </button>
              ))}
            </div>

            <form onSubmit={tab === "login" ? handleLogin : handleSignup} className="space-y-4">
              {tab === "signup" && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Full Name</label>
                    <input type="text" value={fullName} onChange={e => setFullName(e.target.value)} required
                      className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
                      placeholder="Rajesh Kumar" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Factory / Company Name</label>
                    <input type="text" value={factoryName} onChange={e => setFactoryName(e.target.value)} required
                      className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
                      placeholder="Auto Parts Ltd." />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5">Phone (WhatsApp)</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
                      placeholder="+91 98765 43210" />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Email</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
                  placeholder="manager@factory.com" />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5">Password</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required minLength={6}
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 pr-10 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/50 focus:bg-white/[0.04] transition-all"
                    placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-red-400 bg-red-500/5 border border-red-500/10 rounded-lg px-3 py-2">{error}</p>}

              <button type="submit" disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 py-3.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-blue-400 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {tab === "signup" ? "Start 7-Day Free Trial" : "Sign In"}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>

            <p className="text-center text-xs text-gray-600 mt-6">
              {tab === "signup" ? "Already have an account? " : "Don't have an account? "}
              <button onClick={() => { setTab(tab === "login" ? "signup" : "login"); setError(""); }}
                className="text-blue-400 hover:text-blue-300 font-medium">
                {tab === "signup" ? "Login" : "Start free trial"}
              </button>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
