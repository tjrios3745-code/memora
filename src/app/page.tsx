"use client";

import { useEffect, useRef, useState } from "react";

import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import IASection from "@/components/landing/IASection";
import HowItWorks from "@/components/landing/HowItWorks";

import AuthPanel, {
  type AuthMode,
} from "@/components/landing/AuthPanel";

export default function Home() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);

  const authSectionRef = useRef<HTMLDivElement | null>(null);

  function scrollToAuthPanel() {
    window.setTimeout(() => {
      authSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  }

  function handleOpenAuth(mode: AuthMode) {
    setAuthMode(mode);
    scrollToAuthPanel();
  }

  function handleCloseAuth() {
    setAuthMode(null);
  }

  function handleChangeAuthMode(mode: AuthMode) {
    setAuthMode(mode);
    scrollToAuthPanel();
  }

  useEffect(() => {
    if (!authMode) {
      return;
    }

    scrollToAuthPanel();
  }, [authMode]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <Navbar onOpenAuth={handleOpenAuth} />

      <Hero onOpenAuth={handleOpenAuth} />

      <Features />

      <IASection />

      <HowItWorks />

      {authMode && (
        <div
          ref={authSectionRef}
          id="auth-section"
          className="scroll-mt-24 border-t border-slate-800 bg-slate-950 px-6 py-12"
        >
          <AuthPanel
            mode={authMode}
            onClose={handleCloseAuth}
            onChangeMode={handleChangeAuthMode}
          />
        </div>
      )}
    </main>
  );
}