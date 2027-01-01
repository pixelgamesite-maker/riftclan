"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { RainbowKitProvider, darkTheme } from "@rainbow-me/rainbowkit";
import { config } from "@/config/wagmi";
import "@rainbow-me/rainbowkit/styles.css";
import { useState } from "react";

const theme = darkTheme({
  accentColor: "#e0b25a",
  accentColorForeground: "#0c0a1a",
  borderRadius: "small",
  fontStack: "system",
});
theme.colors.modalBackground = "#211c3d";
theme.colors.modalBorder = "#f1ece2";
theme.fonts.body = '"Archivo Variable", system-ui, sans-serif';

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={theme}>{children}</RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
