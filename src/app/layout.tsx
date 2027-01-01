import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Rift Clans | Your Ink Chain Footprint",
  description:
    "Track your trading volume, generate shareable activity cards, and battle in the Rift Clans card game — all on the Ink blockchain.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
