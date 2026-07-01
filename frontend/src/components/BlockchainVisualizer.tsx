import { useEffect, useState } from "react";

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

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchChain = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/chain`);

        if (!res.ok) {
          throw new Error("Failed to fetch blockchain");
        }

        const data: Block[] = await res.json();

        setChain(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknown error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchChain();
  }, [BACKEND_URL]);

  if (loading) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-sm">
        Loading blockchain...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 rounded-3xl p-8">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {chain.map((block, index) => (
        <div key={block.index}>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Block #{block.index}
              </h2>

              {block.index === 0 && (
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  Genesis Block
                </span>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-sm">

              <div>
                <p className="text-slate-500 mb-1">
                  Timestamp
                </p>

                <p className="font-medium">
                  {new Date(
                    block.timestamp * 1000
                  ).toLocaleString()}
                </p>
              </div>

              <div>
                <p className="text-slate-500 mb-1">
                  Nonce
                </p>

                <p className="font-medium">
                  {block.nonce}
                </p>
              </div>

              <div>
                <p className="text-slate-500 mb-1">
                  Hash
                </p>

                <p className="font-mono text-xs break-all">
                  {block.hash}
                </p>
              </div>

              <div>
                <p className="text-slate-500 mb-1">
                  Previous Hash
                </p>

                <p className="font-mono text-xs break-all">
                  {block.previous_hash}
                </p>
              </div>

            </div>

            <div className="mt-8">

              <h3 className="text-lg font-bold mb-4">
                Transactions
              </h3>

              {block.votes.length === 0 ? (
                <div className="bg-slate-50 p-4 rounded-2xl text-slate-500">
                  No votes in this block
                </div>
              ) : (
                <div className="space-y-4">
                  {block.votes.map((vote, i) => (
                    <div
                      key={i}
                      className="
                        bg-slate-50
                        rounded-2xl
                        p-4
                        border
                        border-slate-100
                      "
                    >
                      <p>
                        <span className="font-semibold">
                          Vote:
                        </span>{" "}
                        {vote.vote}
                      </p>

                      <p className="mt-2">
                        <span className="font-semibold">
                          Voter:
                        </span>{" "}
                        <span className="font-mono text-xs">
                          {vote.voter.slice(0, 12)}...
                          {vote.voter.slice(-12)}
                        </span>
                      </p>

                      <p className="mt-2">
                        <span className="font-semibold">
                          Signature:
                        </span>{" "}
                        <span className="font-mono text-xs">
                          {vote.signature.slice(0, 20)}...
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </div>

          </div>

          {index !== chain.length - 1 && (
            <div className="flex justify-center py-4">
              <div className="w-1 h-12 bg-slate-300 rounded-full" />
            </div>
          )}

        </div>
      ))}
    </div>
  );
}