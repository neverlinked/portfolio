"use client";

import { useState } from "react";
import { Logo } from "@/components/Logo";
import { Hero } from "@/components/Hero";
import { InfoSection } from "@/components/InfoSection";
import { Footer } from "@/components/Footer";
import { TerminalModal } from "@/components/terminal/TerminalModal";

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <>
      <Logo />
      <main>
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <InfoSection />
        <Footer />
      </main>
      <TerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </>
  );
}
