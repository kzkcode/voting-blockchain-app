import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";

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
  const [error, setError] =
    useState<string | null>(null);

  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchChain = async () => {
      try {
        const res = await fetch(
          `${BACKEND_URL}/chain/`
        );

        if (!res.ok) {
          throw new Error(
            "Failed to fetch blockchain"
          );
        }

        const data: Block[] =
          await res.json();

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
      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          p-8
          shadow-sm
          text-slate-500
        "
      >
        Loading blockchain data...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="
          bg-red-50
          border
          border-red-200
          text-red-600
          rounded-3xl
          p-8
        "
      >
        Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {chain.map((block, index) => (
        <div key={block.index}>

          <div
            className="
              bg-white
              rounded-3xl
              p-8
              shadow-sm
              border
              border-slate-200
            "
          >

            {/* Block Header */}

            <div
              className="
                flex
                justify-between
                items-center
                mb-8
              "
            >
              <h2 className="text-2xl font-bold">
                Block #{block.index}
              </h2>

              {block.index === 0 && (
                <span
                  className="
                    flex
                    items-center
                    gap-2
                    bg-blue-50
                    text-blue-700
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    border
                    border-blue-100
                  "
                >
                  <ShieldCheck size={14} />

                  Genesis Block
                </span>
              )}
            </div>

            {/* Block Info */}

            <div
              className="
                grid
                md:grid-cols-2
                gap-6
                text-sm
              "
            >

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

                <p className="font-mono text-xs">
                  {block.hash.slice(0, 16)}
                  ...
                  {block.hash.slice(-16)}
                </p>
              </div>

              <div>
                <p className="text-slate-500 mb-1">
                  Previous Hash
                </p>

                <p className="font-mono text-xs">
                  {block.index === 0
                    ? block.previous_hash
                    : `${block.previous_hash.slice(
                        0,
                        16
                      )}...${block.previous_hash.slice(
                        -16
                      )}`}
                </p>
              </div>

            </div>

            {/* Transactions */}

            <div className="mt-10">

              <h3 className="text-xl font-bold mb-6">
                Transactions
              </h3>

              {block.votes.length === 0 ? (
                <div
                  className="
                    bg-slate-50
                    p-5
                    rounded-2xl
                    text-slate-500
                  "
                >
                  No votes in this block.
                </div>
              ) : (
                <div className="space-y-4">

                  {block.votes.map(
                    (vote, i) => (
                      <div
                        key={i}
                        className="
                          bg-slate-50
                          rounded-2xl
                          p-5
                          border
                          border-slate-100
                          space-y-4
                        "
                      >

                        <div>
                          <p
                            className="
                              text-xs
                              text-slate-500
                            "
                          >
                            Vote
                          </p>

                          <p
                            className="
                              mt-1
                              font-semibold
                            "
                          >
                            {vote.vote}
                          </p>
                        </div>

                        <div>
                          <p
                            className="
                              text-xs
                              text-slate-500
                            "
                          >
                            Voter
                          </p>

                          <p
                            className="
                              mt-1
                              font-mono
                              text-xs
                            "
                          >
                            {vote.voter.slice(
                              0,
                              12
                            )}
                            ...
                            {vote.voter.slice(
                              -12
                            )}
                          </p>
                        </div>

                        <div>
                          <p
                            className="
                              text-xs
                              text-slate-500
                            "
                          >
                            Signature
                          </p>

                          <p
                            className="
                              mt-1
                              font-mono
                              text-xs
                            "
                          >
                            {vote.signature.slice(
                              0,
                              20
                            )}
                            ...
                          </p>
                        </div>

                      </div>
                    )
                  )}

                </div>
              )}

            </div>

          </div>

          {/* Connection Line */}

          {index !== chain.length - 1 && (
            <div className="flex justify-center py-4">
              <div
                className="
                  w-1
                  h-12
                  bg-slate-300
                  rounded-full
                "
              />
            </div>
          )}

        </div>
      ))}

    </div>
  );
}