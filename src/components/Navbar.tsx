"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "#wrapped", label: "Rift Card" },
  { href: "#pass", label: "Volume Pass" },
  { href: "#evolution", label: "Evolution" },
  { href: "#duels", label: "Duels" },
  { href: "#clans", label: "Clans" },
  { href: "#roadmap", label: "Roadmap" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled ? "border-b-2 border-abyss bg-ink/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#top" aria-label="Rift Clans home">
          <Logo size={42} />
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[0.95rem] font-semibold text-muted transition-colors hover:text-paper"
              style={{ fontStretch: "88%" }}
            >
              {l.label}
            </a>
          ))}
        </div>

        <ConnectButton.Custom>
          {({ account, chain, openAccountModal, openChainModal, openConnectModal, mounted }) => {
            const ready = mounted;
            if (!ready) return <div className="h-11 w-36" aria-hidden />;
            if (!account || !chain)
              return (
                <button onClick={openConnectModal} className="btn btn-brass !py-2.5 !text-[0.95rem]">
                  Connect wallet
                </button>
              );
            if (chain.unsupported)
              return (
                <button onClick={openChainModal} className="btn btn-brass !py-2.5">
                  Switch to Ink
                </button>
              );
            return (
              <button onClick={openAccountModal} className="btn btn-ghost num !py-2.5 !text-[0.95rem]">
                <span className="live-dot" aria-hidden />
                {account.displayName}
              </button>
            );
          }}
        </ConnectButton.Custom>
      </nav>
      <span aria-hidden className="page-progress absolute inset-x-0 bottom-0 h-[3px] bg-brass" />
    </header>
  );
}
