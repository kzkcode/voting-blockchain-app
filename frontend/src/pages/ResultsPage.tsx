import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import ResultsChart, {
  type ResultItem,
} from "../components/ResultsChart";

export default function ResultsPage() {
  const [results, setResults] = useState<ResultItem[]>([]);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const fetchResults = async () => {
      const res = await fetch(
        `${BACKEND_URL}/chain/results`
      );

      const json = await res.json();

      const formatted: ResultItem[] =
        Object.entries(json).map(
          ([name, votes]) => ({
            name,
            votes: Number(votes),
          })
        );

      setResults(formatted);
    };

    fetchResults();
  }, [BACKEND_URL]);

  const totalVotes = useMemo(() => {
    return results.reduce(
      (sum, item) => sum + item.votes,
      0
    );
  }, [results]);

  const winner = useMemo(() => {
    return [...results].sort(
      (a, b) => b.votes - a.votes
    )[0];
  }, [results]);

  const sortedResults = useMemo(() => {
    return [...results].sort(
      (a, b) => b.votes - a.votes
    );
  }, [results]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Header */}

      <div>
        <h1 className="text-4xl font-bold">
          Voting Results
        </h1>

        <p className="text-slate-500 mt-2">
          Real-time analytics powered by a
          custom blockchain implementation.
        </p>
      </div>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-slate-500">
            Total Votes
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {totalVotes}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-slate-500">
            Leading Language
          </p>

          <h2 className="text-3xl font-bold mt-2">
            🏆 {winner?.name ?? "-"}
          </h2>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <p className="text-slate-500">
            Candidates
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {results.length}
          </h2>
        </div>

      </div>

      {/* Chart */}

      <ResultsChart data={results} />

      {/* Ranking */}

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">

        <h2 className="text-2xl font-bold mb-6">
          Language Ranking
        </h2>

        <div className="space-y-4">

          {sortedResults.map((item, index) => (
            <div
              key={item.name}
              className="
                flex
                justify-between
                items-center
                p-4
                rounded-2xl
                bg-slate-50
                hover:bg-slate-100
                transition
              "
            >
              <span className="font-medium">
                {index === 0 && "🥇 "}
                {index === 1 && "🥈 "}
                {index === 2 && "🥉 "}
                {item.name}
              </span>

              <span className="font-bold">
                {item.votes} votes
              </span>
            </div>
          ))}

        </div>

      </div>

      {/* Buttons */}

      <div className="flex gap-4">

        <Link
          to="/"
          className="
            px-6
            py-3
            rounded-2xl
            bg-blue-600
            text-white
            hover:bg-blue-700
            transition
          "
        >
          Back to Voting
        </Link>

        <Link
          to="/blockchain"
          className="
            px-6
            py-3
            rounded-2xl
            bg-emerald-600
            text-white
            hover:bg-emerald-700
            transition
          "
        >
          Open Blockchain Explorer
        </Link>

      </div>

    </div>
  );
}