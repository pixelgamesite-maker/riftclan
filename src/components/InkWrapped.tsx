"use client";

import { useState, useRef } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  Activity,
  TrendingUp,
  Fuel,
  Layers,
  Calendar,
  Download,
  Share2,
  Loader2,
  Search,
} from "lucide-react";
import { getWalletStats, shortenAddress, type WalletStats } from "@/lib/ink";
import { type Address, isAddress } from "viem";
import { toPng } from "html-to-image";

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  accent?: string;
}) {
  return (
    <div className="bg-[#111119] border border-white/5 rounded-xl p-5 card-hover">
      <div className="flex items-center gap-3 mb-2">
        <Icon className={`h-5 w-5 ${accent || "text-purple-400"}`} />
        <span className="text-sm text-zinc-500">{label}</span>
      </div>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

export function InkWrapped() {
  const { address, isConnected } = useAccount();
  const [searchAddress, setSearchAddress] = useState("");
  const [stats, setStats] = useState<WalletStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  const fetchStats = async (addr: string) => {
    if (!isAddress(addr)) {
      setError("Invalid address");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const data = await getWalletStats(addr as Address);
      setStats(data);
    } catch {
      setError("Failed to fetch wallet data");
    }
    setLoading(false);
  };

  const handleSearch = () => {
    if (searchAddress) fetchStats(searchAddress);
  };

  const handleConnectedWallet = () => {
    if (address) fetchStats(address);
  };

  const downloadCard = async () => {
    if (!cardRef.current) return;
    try {
      const dataUrl = await toPng(cardRef.current, {
        backgroundColor: "#0a0a0f",
        pixelRatio: 2,
      });
      const link = document.createElement("a");
      link.download = `rift-clans-${shortenAddress(stats?.address || "")}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      console.error("Failed to generate image");
    }
  };

  const shareToX = () => {
    const text = `I've made ${stats?.transactionCount} transactions on @inaborchain!\n\nCheck your Ink footprint at riftclans.xyz\n\n#RiftClans #InkChain #InkWrapped`;
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <section id="wrapped" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="gradient-text">Ink Wrapped</span>
          </h2>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Connect your wallet or search any address to discover your on-chain
            footprint on Ink.
          </p>
        </div>

        {/* Search / Connect */}
        <div className="flex flex-col gap-4 mb-12">
          {/* Search bar */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search any Ink wallet address (0x...)"
                value={searchAddress}
                onChange={(e) => setSearchAddress(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pl-11 pr-4 py-3 bg-[#111119] border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 transition-colors"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading || !searchAddress}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 rounded-xl font-medium transition-colors"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                "Search"
              )}
            </button>
          </div>

          {/* Or connect */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-sm text-zinc-600">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {isConnected ? (
            <button
              onClick={handleConnectedWallet}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              Analyze My Wallet ({shortenAddress(address!)})
            </button>
          ) : (
            <div className="flex justify-center">
              <ConnectButton label="Connect Wallet to Analyze" />
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-400 text-center mb-8">{error}</p>
        )}

        {/* Stats Dashboard */}
        {stats && (
          <div className="space-y-8">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              <StatCard
                icon={Activity}
                label="Transactions"
                value={stats.transactionCount.toLocaleString()}
                accent="text-purple-400"
              />
              <StatCard
                icon={TrendingUp}
                label="Balance"
                value={`${Number(stats.balance).toFixed(4)} ETH`}
                accent="text-cyan-400"
              />
              <StatCard
                icon={Fuel}
                label="Est. Gas Spent"
                value={`${stats.estimatedGasSpent} ETH`}
                accent="text-orange-400"
              />
              <StatCard
                icon={Calendar}
                label="Est. Active Days"
                value={stats.activeDays}
                accent="text-green-400"
              />
            </div>

            {/* Shareable Card */}
            <div
              ref={cardRef}
              className="relative overflow-hidden rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#0f0a1e] via-[#111119] to-[#0a1a1f] p-8"
            >
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-600/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <Layers className="h-5 w-5 text-purple-400" />
                  <span className="text-sm font-medium gradient-text">
                    RIFT CLANS — INK WRAPPED
                  </span>
                </div>

                <p className="text-zinc-500 text-sm font-mono mb-2">
                  {shortenAddress(stats.address)}
                </p>

                <p className="text-3xl font-bold mb-1">
                  {stats.transactionCount.toLocaleString()}{" "}
                  <span className="text-lg text-zinc-400">transactions</span>
                </p>

                <p className="text-zinc-400 mb-6">
                  on the Ink blockchain
                </p>

                <div className="flex gap-6 text-sm">
                  <div>
                    <span className="text-zinc-500">Balance</span>
                    <p className="font-semibold">
                      {Number(stats.balance).toFixed(4)} ETH
                    </p>
                  </div>
                  <div>
                    <span className="text-zinc-500">Gas Spent</span>
                    <p className="font-semibold">{stats.estimatedGasSpent} ETH</p>
                  </div>
                  <div>
                    <span className="text-zinc-500">Active Days</span>
                    <p className="font-semibold">{stats.activeDays}</p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-zinc-600">riftclans.xyz</span>
                  <span className="text-xs text-zinc-600">
                    Powered by Ink Chain
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button
                onClick={downloadCard}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#111119] border border-white/10 rounded-xl hover:bg-white/5 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download Card
              </button>
              <button
                onClick={shareToX}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl font-medium hover:opacity-90 transition-opacity"
              >
                <Share2 className="h-4 w-4" />
                Share to X
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
