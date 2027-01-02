"use client";

import { useRef, useState } from "react";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { isAddress, type Address } from "viem";
import { toPng } from "html-to-image";
import { Download, ExternalLink, Loader2 } from "lucide-react";
import { characters } from "@/lib/characters";
import {
  EXPLORER,
  compact,
  edgeLabel,
  edgeRank,
  getWalletStats,
  pickIndex,
  shortenAddress,
  type WalletStats,
} from "@/lib/ink";
import { RiftCard, type Edges } from "./RiftCard";
import { Status } from "./Status";

function toEdges(s: WalletStats): Edges {
  return {
    top: edgeRank(s.transactions, 10_000),
    left: edgeRank(s.tokenTransfers, 20_000),
    right: edgeRank(s.gasUsed, 50_000_000),
    bottom: edgeRank(s.balanceEth * 1000, 10_000), // 10 ETH reads as A
  };
}

export function InkWrapped() {
  const { address: connected, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [input, setInput] = useState("");
  const [stats, setStats] = useState<WalletStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const read = async (addr: string) => {
    const a = addr.trim();
    if (!isAddress(a)) {
      setError("That isn't an Ink address. Addresses start with 0x and are 42 characters long.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      setStats(await getWalletStats(a as Address));
    } catch {
      setError("Couldn't reach Ink's explorer or RPC. Check your connection and read the wallet again.");
    } finally {
      setLoading(false);
    }
  };

  const character = stats ? characters[pickIndex(stats.address, characters.length)] : characters[0];
  const edges = stats ? toEdges(stats) : null;

  const download = async () => {
    if (!cardRef.current || !stats) return;
    setSaving(true);
    try {
      const url = await toPng(cardRef.current, { pixelRatio: 3, cacheBust: true });
      const a = document.createElement("a");
      a.download = `rift-card-${stats.address.slice(2, 8)}.png`;
      a.href = url;
      a.click();
    } finally {
      setSaving(false);
    }
  };

  const post = () => {
    if (!stats || !edges) return;
    const e = [edges.top, edges.left, edges.right, edges.bottom].map(edgeLabel).join(" ");
    const text = `My Rift Card on @inkonchain drew ${character.name} of ${character.clan}.\n\nEdges ${e} from ${stats.transactions.toLocaleString("en")} transactions.\n\nRead yours: ${window.location.origin}\n@riftclans`;
    window.open(`https://x.com/intent/post?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const rows = [
    { edge: "Top", label: "Transactions", value: stats ? stats.transactions.toLocaleString("en") : "Sent from this wallet", rank: edges?.top },
    { edge: "Left", label: "Token transfers", value: stats ? compact(stats.tokenTransfers) : "Tokens and NFTs moved in or out", rank: edges?.left },
    { edge: "Right", label: "Gas used", value: stats ? (stats.gasUsed === null ? "n/a" : `${compact(stats.gasUsed)} units`) : "Total gas the wallet has burned", rank: edges?.right },
    { edge: "Bottom", label: "ETH balance", value: stats ? stats.balanceEth.toFixed(4) : "ETH held on Ink right now", rank: edges?.bottom },
  ];

  return (
    <section id="wrapped" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div className="max-w-xl" data-reveal="left">
          <Status kind="live" />
          <h2 className="display mt-5 text-[clamp(2.8rem,6vw,4.75rem)]">Read any wallet on Ink</h2>
          <p className="mt-6 text-lg text-muted">
            Paste an address and we draw its Rift Card. The four numbers on the card come from what the
            wallet has actually done on Ink. More activity, higher numbers. In Duels, those numbers are
            your card&apos;s power.
          </p>

          <form
            className="mt-10"
            onSubmit={(e) => {
              e.preventDefault();
              read(input);
            }}
          >
            <label htmlFor="addr" className="mb-2 block text-sm font-semibold text-muted">
              Wallet address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="addr"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="0x…"
                spellCheck={false}
                autoComplete="off"
                className="num min-w-0 flex-1 border-2 border-paper/30 bg-abyss px-4 py-3.5 text-paper placeholder:text-muted/60 focus:border-brass focus:outline-none"
              />
              <button type="submit" disabled={loading || !input} className="btn btn-brass">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
                {loading ? "Reading" : "Read wallet"}
              </button>
            </div>
            <div className="mt-4 text-[0.95rem] text-muted">
              {isConnected && connected ? (
                <button
                  type="button"
                  onClick={() => {
                    setInput(connected);
                    read(connected);
                  }}
                  className="font-semibold text-violet underline decoration-2 underline-offset-4 hover:text-paper"
                >
                  Read my connected wallet ({shortenAddress(connected)})
                </button>
              ) : (
                <>
                  Or{" "}
                  <button
                    type="button"
                    onClick={openConnectModal}
                    className="font-semibold text-violet underline decoration-2 underline-offset-4 hover:text-paper"
                  >
                    connect a wallet
                  </button>{" "}
                  to read your own.
                </>
              )}
            </div>
            {error && (
              <p role="alert" className="mt-4 border-l-4 border-[#ff7a3d] bg-abyss px-4 py-3 text-[0.95rem]">
                {error}
              </p>
            )}
          </form>

          <div className="mt-12">
              <dl className="panel panel-sm halftone divide-y-2 divide-abyss">
                {rows.map((r) => (
                  <div key={r.label} className="flex items-center gap-4 px-5 py-3.5">
                    <dt className="grid flex-1 grid-cols-[4.5rem_1fr] items-center gap-4">
                      <span className="text-sm text-muted">{r.edge} edge</span>
                      <span>
                        <span className="block font-semibold">{r.label}</span>
                        <span className="num text-[0.95rem] text-muted">{r.value}</span>
                      </span>
                    </dt>
                    <dd
                      className={`display num grid h-11 w-11 place-items-center border-2 text-2xl ${
                        r.rank ? "border-abyss bg-brass text-abyss" : "border-paper/30 text-muted"
                      }`}
                    >
                      {r.rank ? edgeLabel(r.rank) : "?"}
                    </dd>
                  </div>
                ))}
              </dl>
              {stats && (<p className="mt-4 text-sm text-muted">
                {stats.source === "explorer"
                  ? "Read from Ink's public explorer."
                  : "The explorer didn't answer, so this was read straight from the Ink RPC. Transfers and gas aren't available that way."}{" "}
                <a
                  href={`${EXPLORER}/address/${stats.address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-violet hover:text-paper"
                >
                  View on explorer <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              </p>)}
            </div>
        </div>

        <div className="relative flex flex-col items-center gap-8 lg:sticky lg:top-28 lg:self-start" data-reveal="right">
          <div
            aria-hidden
            className="halftone pointer-events-none absolute left-1/2 top-[42%] -z-10 h-[min(620px,100vw)] w-[min(620px,100vw)] -translate-x-1/2 -translate-y-1/2 rounded-full [mask-image:radial-gradient(closest-side,black_30%,transparent)]"
            style={{ backgroundColor: "rgb(139 92 255 / 0.18)" }}
          />
          <RiftCard
            ref={cardRef}
            character={character}
            edges={edges}
            title={stats ? shortenAddress(stats.address) : "Your wallet goes here"}
            footer={
              stats
                ? `Read on Ink ${new Date().toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}${
                    stats.lastActive
                      ? `. Last active ${new Date(stats.lastActive).toLocaleDateString("en", { month: "short", day: "numeric" })}`
                      : ""
                  }`
                : "Every wallet draws one of seven heroes."
            }
          />
          <div className="flex gap-3">
            <button onClick={download} disabled={!stats || saving} className="btn btn-brass">
              <Download className="h-4 w-4" aria-hidden />
              {saving ? "Saving" : "Download card"}
            </button>
            <button onClick={post} disabled={!stats} className="btn btn-ghost">
              Post on X
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
        <div className="panel panel-sm halftone bg-night p-6 sm:p-8" data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="display text-[2.2rem]">Coming to your Rift Card</h3>
            <Status kind="building" />
          </div>
          <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Trading volume", "Your total across supported Ink DEXs and NFT markets."],
              ["Apps you've used", "How many Ink apps you've touched, with activity and volume per app."],
              ["Active days and wallet age", "How often you show up, and how long you've been on Ink."],
              ["Monthly and yearly reports", "Your all-time card, or just this month or this year."],
              ["More card designs", "Trading, gas, identity and explorer cards to pick from."],
              ["A public link", "Share your report as a page, not only as an image."],
            ].map(([t, d], i) => (
              <li key={t} data-reveal style={{ ["--d" as string]: `${i * 70}ms`, ["--r" as string]: "0deg" }}>
                <p className="font-bold">{t}</p>
                <p className="mt-1 text-[0.95rem] text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
