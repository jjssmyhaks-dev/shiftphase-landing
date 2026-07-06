"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { ModalProvider } from "@/lib/modal-provider";

export default function Home() {
  return (
    <ModalProvider>
      <main>
        <Navbar />
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Pricing />
        <Testimonial />
        <CTA />
        <Footer />
      </main>
    </ModalProvider>
  );
}
