import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-provider";

export const metadata: Metadata = {
  title: "FactoryAI — Turn Downtime into Uptime",
  description: "AI-powered shift handover, predictive maintenance, and mechanic copilot for Indian manufacturing plants.",
  viewport: "width=device-width, initial-scale=1",
  openGraph: { title: "FactoryAI", description: "Voice-powered factory floor intelligence for Indian manufacturing." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
