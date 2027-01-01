"use client";

import { Swords } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-purple-500" />
            <span className="font-bold gradient-text">RIFT CLANS</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://x.com/riftclans"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-white transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="https://github.com/pixelgamesite-maker/riftclan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>
          <p className="text-sm text-zinc-600">
            Built on Ink Chain
          </p>
        </div>
      </div>
    </footer>
  );
}
