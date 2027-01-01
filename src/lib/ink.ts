import { createPublicClient, http, formatEther, formatGwei, type Address } from "viem";
import { ink } from "@/config/wagmi";

export const EXPLORER = "https://explorer.inkonchain.com";

export const inkClient = createPublicClient({
  chain: ink,
  transport: http("https://rpc-gel.inkonchain.com"),
});

export interface WalletStats {
  address: Address;
  transactions: number;
  tokenTransfers: number | null;
  gasUsed: number | null;
  balanceEth: number;
  lastActive: string | null;
  source: "explorer" | "rpc";
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.json() as Promise<T>;
}

/**
 * Reads wallet activity from Ink's Blockscout explorer.
 * Falls back to plain RPC (nonce + balance) if the explorer is unreachable.
 */
export async function getWalletStats(address: Address): Promise<WalletStats> {
  try {
    const [info, counters, txs] = await Promise.all([
      getJson<{ coin_balance: string | null }>(`${EXPLORER}/api/v2/addresses/${address}`),
      getJson<{
        transactions_count: string;
        token_transfers_count: string;
        gas_usage_count: string;
      }>(`${EXPLORER}/api/v2/addresses/${address}/counters`),
      getJson<{ items: { timestamp: string }[] }>(
        `${EXPLORER}/api/v2/addresses/${address}/transactions`
      ).catch(() => ({ items: [] })),
    ]);
    return {
      address,
      transactions: Number(counters.transactions_count ?? 0),
      tokenTransfers: Number(counters.token_transfers_count ?? 0),
      gasUsed: Number(counters.gas_usage_count ?? 0),
      balanceEth: Number(formatEther(BigInt(info.coin_balance ?? "0"))),
      lastActive: txs.items[0]?.timestamp ?? null,
      source: "explorer",
    };
  } catch {
    const [nonce, balance] = await Promise.all([
      inkClient.getTransactionCount({ address }),
      inkClient.getBalance({ address }),
    ]);
    return {
      address,
      transactions: nonce,
      tokenTransfers: null,
      gasUsed: null,
      balanceEth: Number(formatEther(balance)),
      lastActive: null,
      source: "rpc",
    };
  }
}

export async function getChainPulse() {
  const [block, gasPrice] = await Promise.all([
    inkClient.getBlockNumber(),
    inkClient.getGasPrice(),
  ]);
  return { block: Number(block), gasGwei: Number(formatGwei(gasPrice)) };
}

/** Log-scaled 1–10 rank, the way a card's edge number reads. */
export function edgeRank(value: number | null, ceiling: number): number {
  if (!value || value <= 0) return 1;
  const r = 1 + Math.round((9 * Math.log10(1 + value)) / Math.log10(1 + ceiling));
  return Math.max(1, Math.min(10, r));
}

export function edgeLabel(rank: number) {
  return rank === 10 ? "A" : String(rank);
}

export function compact(n: number | null, digits = 1): string {
  if (n === null) return "n/a";
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: digits,
  }).format(n);
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

/** Stable pick from an address so the same wallet always draws the same character. */
export function pickIndex(address: string, length: number) {
  let h = 0;
  for (const c of address.toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % length;
}
