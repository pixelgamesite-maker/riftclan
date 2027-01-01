import { createPublicClient, http, formatEther, type Address } from "viem";
import { ink } from "@/config/wagmi";

const client = createPublicClient({
  chain: ink,
  transport: http("https://rpc-gel.inkonchain.com"),
});

export interface WalletStats {
  address: string;
  transactionCount: number;
  balance: string;
  estimatedGasSpent: string;
  firstActivityDate: string | null;
  activeDays: number;
}

export async function getWalletStats(
  address: Address
): Promise<WalletStats> {
  const [txCount, balance] = await Promise.all([
    client.getTransactionCount({ address }),
    client.getBalance({ address }),
  ]);

  // Estimate gas spent (rough: avg 0.000005 ETH per tx on L2)
  const estimatedGas = Number(txCount) * 0.000005;

  return {
    address,
    transactionCount: txCount,
    balance: formatEther(balance),
    estimatedGasSpent: estimatedGas.toFixed(6),
    firstActivityDate: null, // Would need indexer
    activeDays: Math.min(txCount, 365), // Placeholder estimate
  };
}

export function formatVolume(value: number): string {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
  return `$${value.toFixed(2)}`;
}

export function shortenAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
