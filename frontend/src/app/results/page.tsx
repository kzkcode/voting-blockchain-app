"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ResultsChart, {
  type ResultItem,
} from "@/components/results/ResultsChart";

export default function ResultsPage() {
  const [results, setResults] = useState<ResultItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  useEffect(() => {
    const controller = new AbortController();

    const fetchResults = async () => {
      if (!backendUrl) {
        setError("Backend URL is not configured.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${backendUrl}/chain/results`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch results (${response.status})`);
        }

        const json: unknown = await response.json();

        if (
          typeof json !== "object" ||
          json === null ||
          Array.isArray(json)
        ) {
          throw new Error("Unexpected results format.");
        }

        const formatted: ResultItem[] = Object.entries(json).map(
          ([name, votes]) => ({
            name,
            votes: Number(votes),
          })
        );

        setResults(formatted);
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error ? err.message : "Failed to load results."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchResults();

    return () => controller.abort();
  }, [backendUrl]);

  const totalVotes = useMemo(
    () => results.reduce((sum, item) => sum + item.votes, 0),
    [results]
  );

  const sortedResults = useMemo(
    () => [...results].sort((a, b) => b.votes - a.votes),
    [results]
  );

  const winner = sortedResults[0];

  return (
    <div className="w-full space-y-5 sm:space-y-8 pb-24">
      <div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
          Voting Results
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-500 leading-6">
          Real-time analytics powered by a custom blockchain implementation.
        </p>
      </div>

      {loading ? (
        <p className="py-12 text-center text-slate-500">
          Loading voting results...
        </p>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <>
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm p-3 sm:p-6 overflow-x-auto">
            <ResultsChart data={results} />
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <StatCard title="Total" value={totalVotes} />
            <StatCard title="Leader" value={winner?.name ?? "-"} />
            <StatCard title="Candidates" value={results.length} />
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6">
            <h2 className="text-lg sm:text-2xl font-bold mb-4">
              Language Ranking
            </h2>

            {sortedResults.length === 0 ? (
              <p className="text-sm text-slate-500">
                No voting results available yet.
              </p>
            ) : (
              <div className="space-y-3">
                {sortedResults.map((item, index) => (
                  <div
                    key={item.name}
                    className="flex justify-between items-center gap-3 p-3 sm:p-4 rounded-2xl bg-slate-50"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center text-slate-400 font-semibold">
                        {index + 1}
                      </span>
                      <span className="font-medium text-sm sm:text-base truncate">
                        {item.name}
                      </span>
                    </div>
                    <span className="font-bold text-sm sm:text-base whitespace-nowrap">
                      {item.votes}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:max-w-xl mx-auto">
        <Link
          href="/"
          className="w-full sm:flex-1 h-11 sm:h-12 flex items-center justify-center rounded-2xl bg-blue-600 text-white text-sm sm:text-base font-semibold shadow-sm"
        >
          Back to Voting
        </Link>

        <Link
          href="/blockchain"
          className="w-full sm:flex-1 h-11 sm:h-12 flex items-center justify-center rounded-2xl bg-emerald-600 text-white text-sm sm:text-base font-semibold shadow-sm"
        >
          Blockchain Explorer
        </Link>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="bg-white rounded-xl sm:rounded-3xl border border-slate-200 shadow-sm p-3 sm:p-6">
      <p className="text-xs sm:text-sm text-slate-500 truncate">{title}</p>
      <h2 className="mt-1 text-lg sm:text-4xl font-bold truncate">
        {value}
      </h2>
    </div>
  );
}
