import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Motion } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Rift Clans: your trades on Ink, drawn as a card",
  description:
    "Five clans, one rift. Read any Ink wallet as a Rift Card, earn a Volume Pass, grow an evolving hero, and battle in Duels, all on Ink.",
};

// Adds `motion` before first paint so scroll reveals start hidden without a flash.
const motionFlag = `document.documentElement.classList.add('motion')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="min-h-full pb-[72px] md:pb-0">
        <Providers>{children}</Providers>
        <Motion />
      </body>
    </html>
  );
}
