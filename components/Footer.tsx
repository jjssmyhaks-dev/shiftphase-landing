import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] bg-[#050505] pt-20 pb-10 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 pb-16 border-b border-white/[0.04]">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <span className="text-lg font-heading font-bold text-white">Factory<span className="text-blue-400">AI</span></span>
            </a>
            <p className="text-sm text-gray-500 mt-4 leading-relaxed max-w-xs">
              AI-powered factory floor intelligence for Indian manufacturing. Voice to WhatsApp. Zero hardware.
            </p>
            <p className="text-sm text-gray-600 mt-4">🇮🇳 Made in India for Bharat</p>
          </div>
          {[
            { title: "Product", links: ["Features", "Pricing", "Documentation", "Changelog"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "GDPR"] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-semibold text-white mb-4 text-sm">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l}><a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <p className="text-sm text-gray-600">&copy; 2024 FactoryAI. All rights reserved.</p>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Zap className="w-3 h-3 text-blue-400" /> Powered by Whisper + GPT-4o + pgvector
          </div>
        </div>
      </div>
    </footer>
  );
}
