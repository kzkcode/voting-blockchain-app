"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronRight, ShieldCheck } from "lucide-react";

interface Transaction {
  voter: string;
  vote: string;
  signature: string;
}

interface Block {
  index: number;
  previous_hash: string;
  timestamp: number;
  votes: Transaction[];
  nonce: number;
  hash: string;
}

export function BlockchainVisualizer() {
  const [chain, setChain] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedBlocks, setExpandedBlocks] = useState<number[]>([]);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  useEffect(() => {
    const controller = new AbortController();

    const fetchChain = async () => {
      if (!backendUrl) {
        setError("Backend URL is not configured.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${backendUrl}/chain/`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch blockchain");
        }

        const data: Block[] = await response.json();
        setChain(data);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error ? err.message : "Unknown error"
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchChain();

    return () => controller.abort();
  }, [backendUrl]);

  const toggleBlock = (blockIndex: number) => {
    setExpandedBlocks((current) =>
      current.includes(blockIndex)
        ? current.filter((index) => index !== blockIndex)
        : [...current, blockIndex]
    );
  };

  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-500">
        Loading blockchain data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
        Error: {error}
      </div>
    );
  }

  if (chain.length === 0) {
    return (
      <div className="rounded-xl border bg-slate-50 p-4 text-sm text-slate-500">
        No blockchain data available.
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {chain.map((block, index) => {
        const expanded = expandedBlocks.includes(block.index);

        return (
          <div key={block.index}>
            <article className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                    Block #{block.index}
                  </h2>

                  {block.index === 0 && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-100 bg-blue-50 px-2 py-0.5 text-[10px] font-medium text-blue-700">
                      <ShieldCheck size={12} />
                      Genesis
                    </span>
                  )}
                </div>

                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">
                  {block.votes.length} vote
                  {block.votes.length !== 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid min-w-0 grid-cols-2 gap-x-3 gap-y-3 text-xs">
                <InfoItem
                  label="Timestamp"
                  value={new Date(
                    block.timestamp * 1000
                  ).toLocaleString()}
                />

                <InfoItem label="Nonce" value={block.nonce} />

                <InfoItem
                  label="Hash"
                  mono
                  value={shortHash(block.hash)}
                />

                <InfoItem
                  label="Previous Hash"
                  mono
                  value={
                    block.index === 0
                      ? shortHash(block.previous_hash)
                      : shortHash(block.previous_hash)
                  }
                />
              </div>

              <div className="mt-3 border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={() => toggleBlock(block.index)}
                  aria-expanded={expanded}
                  className="flex min-h-9 w-full items-center justify-between gap-2 rounded-lg px-1 py-1 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <span>
                    Transactions
                    <span className="ml-2 text-xs font-normal text-slate-500">
                      ({block.votes.length})
                    </span>
                  </span>

                  {expanded ? (
                    <ChevronDown size={17} />
                  ) : (
                    <ChevronRight size={17} />
                  )}
                </button>

                {expanded && (
                  <div className="mt-2 space-y-2">
                    {block.votes.length === 0 ? (
                      <p className="rounded-lg bg-slate-50 p-3 text-xs text-slate-500">
                        No votes in this block.
                      </p>
                    ) : (
                      block.votes.map((vote, voteIndex) => (
                        <div
                          key={`${block.index}-${voteIndex}`}
                          className="min-w-0 space-y-2 rounded-lg border border-slate-100 bg-slate-50 p-3"
                        >
                          <InfoItem label="Vote" value={vote.vote} />

                          <InfoItem
                            label="Voter"
                            mono
                            value={shortAddress(vote.voter)}
                          />

                          <InfoItem
                            label="Signature"
                            mono
                            value={shortSignature(vote.signature)}
                          />
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </article>

            {index !== chain.length - 1 && (
              <div className="flex justify-center py-1.5">
                <div className="h-3 w-0.5 rounded-full bg-slate-300" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function shortHash(value: string) {
  if (value.length <= 20) return value;
  return `${value.slice(0, 8)}...${value.slice(-6)}`;
}

function shortAddress(value: string) {
  if (value.length <= 24) return value;
  return `${value.slice(0, 10)}...${value.slice(-8)}`;
}

function shortSignature(value: string) {
  if (value.length <= 24) return value;
  return `${value.slice(0, 12)}...${value.slice(-8)}`;
}

function InfoItem({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string | number;
  mono?: boolean;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[10px] font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p
        className={
          mono
            ? "break-all font-mono text-[11px] leading-4 text-slate-700"
            : "break-words text-xs leading-4 text-slate-700"
        }
      >
        {value}
      </p>
    </div>
  );
}