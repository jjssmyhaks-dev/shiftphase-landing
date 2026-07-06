"use client";

import { createContext, useContext, useState } from "react";
import AuthModal from "@/components/AuthModal";

interface ModalCtx {
  openAuth: (tab?: "login" | "signup") => void;
  closeAuth: () => void;
}

const ModalContext = createContext<ModalCtx>({ openAuth: () => {}, closeAuth: () => {} });

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authTab, setAuthTab] = useState<"login" | "signup">("signup");

  const openAuth = (tab: "login" | "signup" = "signup") => { setAuthTab(tab); setAuthOpen(true); };
  const closeAuth = () => setAuthOpen(false);

  return (
    <ModalContext.Provider value={{ openAuth, closeAuth }}>
      {children}
      <AuthModal open={authOpen} onClose={closeAuth} defaultTab={authTab} />
    </ModalContext.Provider>
  );
}

export function useModal() { return useContext(ModalContext); }
