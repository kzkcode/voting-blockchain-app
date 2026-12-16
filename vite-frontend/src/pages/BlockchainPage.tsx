import { Link } from "react-router-dom";
import { BlockchainVisualizer } from "../components/BlockchainVisualizer";

export default function BlockchainPage() {
  return (
    <div
      className="
        w-full
        space-y-5
        sm:space-y-8
        pb-24
      "
    >
      {/* Header */}
      <div>
        <h1
          className="
            text-2xl
            sm:text-4xl
            font-bold
            tracking-tight
          "
        >
          Blockchain Explorer
        </h1>

        <p
          className="
            mt-2
            text-sm
            sm:text-base
            text-slate-500
            leading-6
          "
        >
          Inspect every immutable vote stored in the blockchain.
        </p>
      </div>

      {/* Blockchain */}
      <div
        className="
          bg-white
          rounded-2xl
          sm:rounded-3xl
          border
          border-slate-200
          shadow-sm
          p-3
          sm:p-6
          overflow-x-auto
        "
      >
        <BlockchainVisualizer />
      </div>

      {/* Navigation */}
      <div
        className="
          flex
          flex-col
          sm:flex-row
          justify-center
          gap-3
          max-w-xl
          mx-auto
        "
      >
        <Link
          to="/"
          className="
            w-full
            sm:flex-1
            h-11
            sm:h-12
            flex
            items-center
            justify-center
            rounded-2xl
            bg-blue-600
            text-white
            text-sm
            sm:text-base
            font-semibold
            hover:bg-blue-700
            transition
          "
        >
          Back to Voting
        </Link>

        <Link
          to="/results"
          className="
            w-full
            sm:flex-1
            h-11
            sm:h-12
            flex
            items-center
            justify-center
            rounded-2xl
            bg-orange-500
            text-white
            text-sm
            sm:text-base
            font-semibold
            hover:bg-orange-600
            transition
          "
        >
          View Results
        </Link>
      </div>
    </div>
  );
}