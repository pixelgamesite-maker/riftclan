"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import Link from "next/link";
import { Swords } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Swords className="h-6 w-6 text-purple-500" />
            <span className="text-lg font-bold gradient-text">RIFT CLANS</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#wrapped"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Ink Wrapped
            </Link>
            <Link
              href="#characters"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Characters
            </Link>
            <Link
              href="#game"
              className="text-sm text-zinc-400 hover:text-white transition-colors"
            >
              Card Game
            </Link>
          </div>

          <ConnectButton
            accountStatus="avatar"
            chainStatus="icon"
            showBalance={false}
          />
        </div>
      </div>
    </nav>
  );
}
