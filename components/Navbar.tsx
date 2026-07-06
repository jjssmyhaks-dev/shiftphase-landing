"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { useModal } from "@/lib/modal-provider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openAuth } = useModal();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-500 ${scrolled ? "bg-[#050505]/80 backdrop-blur-2xl border-b border-white/[0.06]" : ""}`}>
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-bold text-sm">F</span>
          </div>
          <span className="text-lg font-heading font-bold tracking-tight text-white">Factory<span className="text-blue-400">AI</span></span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {[
            { label: "Features", id: "features" },
            { label: "How It Works", id: "how-it-works" },
            { label: "Pricing", id: "pricing" },
          ].map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/[0.04] transition-all">
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <button onClick={() => openAuth("login")} className="text-sm text-gray-400 hover:text-white transition-colors px-3 py-2">
            Login
          </button>
          <button onClick={() => openAuth("signup")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
            Book a Pilot <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-gray-400 hover:text-white">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#080808]/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-6 space-y-4">
          {["Features","How It Works","Pricing"].map(l => (
            <button key={l} onClick={() => scrollTo(l.toLowerCase().replace(/\s/g,"-"))}
              className="block text-gray-400 hover:text-white py-2 w-full text-left">{l}</button>
          ))}
          <button onClick={() => { setOpen(false); openAuth("login"); }}
            className="block text-gray-400 hover:text-white py-2 w-full text-left">Login</button>
          <button onClick={() => { setOpen(false); openAuth("signup"); }}
            className="block w-full rounded-xl bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white">Book a Pilot</button>
        </div>
      )}
    </nav>
  );
}
