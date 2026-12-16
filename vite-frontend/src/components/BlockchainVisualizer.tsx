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
  const [error, setError] = useState<string | null>(null);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchChain = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/chain/`);

        if (!res.ok) {
          throw new Error("Failed to fetch blockchain");
        }

        const data: Block[] = await res.json();

        setChain(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unknown error"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchChain();
  }, [BACKEND_URL]);

  if (loading) {
    return (
      <div className="
        bg-white
        rounded-2xl
        border
        p-5
        text-slate-500
      ">
        Loading blockchain data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="
        bg-red-50
        border
        border-red-200
        text-red-600
        rounded-2xl
        p-5
      ">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="space-y-5 sm:space-y-8">
      {chain.map((block, index) => (
        <div key={block.index}>
          <div className="
            bg-white
            rounded-2xl
            sm:rounded-3xl
            p-4
            sm:p-8
            shadow-sm
            border
            border-slate-200
          ">
            {/* Header */}
            <div className="
              flex
              justify-between
              items-center
              mb-5
              sm:mb-8
              gap-3
            ">
              <h2 className="
                text-xl
                sm:text-2xl
                font-bold
              ">
                Block #{block.index}
              </h2>

              {block.index === 0 && (
                <span className="
                  flex
                  items-center
                  gap-1
                  bg-blue-50
                  text-blue-700
                  px-2
                  py-1
                  rounded-full
                  text-xs
                  border
                  border-blue-100
                ">
                  <ShieldCheck size={13} />
                  Genesis
                </span>
              )}
            </div>

            {/* Block Info */}
            <div className="
              grid
              grid-cols-1
              sm:grid-cols-2
              gap-4
              text-sm
            ">
              <InfoItem
                label="Timestamp"
                value={
                  new Date(
                    block.timestamp * 1000
                  ).toLocaleString()
                }
              />

              <InfoItem
                label="Nonce"
                value={block.nonce}
              />

              <InfoItem
                label="Hash"
                mono
                value={`${block.hash.slice(0, 12)}...${block.hash.slice(-12)}`}
              />

              <InfoItem
                label="Previous Hash"
                mono
                value={
                  block.index === 0
                    ? block.previous_hash
                    : `${block.previous_hash.slice(0, 12)}...${block.previous_hash.slice(-12)}`
                }
              />
            </div>

            {/* Transactions */}
            <div className="mt-6 sm:mt-10">
              <h3 className="
                text-lg
                sm:text-xl
                font-bold
                mb-4
              ">
                Transactions
              </h3>

              {block.votes.length === 0 ? (
                <div className="
                  bg-slate-50
                  p-4
                  rounded-xl
                  text-sm
                  text-slate-500
                ">
                  No votes in this block.
                </div>
              ) : (
                <div className="space-y-3">
                  {block.votes.map((vote, i) => (
                    <div
                      key={i}
                      className="
                        bg-slate-50
                        rounded-xl
                        p-4
                        border
                        border-slate-100
                        space-y-3
                      "
                    >
                      <InfoItem
                        label="Vote"
                        value={vote.vote}
                      />

                      <InfoItem
                        label="Voter"
                        mono
                        value={`${vote.voter.slice(0, 10)}...${vote.voter.slice(-10)}`}
                      />

                      <InfoItem
                        label="Signature"
                        mono
                        value={`${vote.signature.slice(0, 16)}...`}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {index !== chain.length - 1 && (
            <div className="
              flex
              justify-center
              py-3
              sm:py-4
            ">
              <div className="
                w-1
                h-8
                sm:h-12
                bg-slate-300
                rounded-full
              " />
            </div>
          )}
        </div>
      ))}
    </div>
  );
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
    <div>
      <p className="
        text-xs
        text-slate-500
        mb-1
      ">
        {label}
      </p>

      <p
        className={
          mono
            ? "font-mono text-xs break-all"
            : "font-medium text-sm"
        }
      >
        {value}
      </p>
    </div>
  );
}