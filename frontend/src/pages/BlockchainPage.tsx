import { Link } from "react-router-dom";
import { BlockchainVisualizer } from "../components/BlockchainVisualizer";

export default function BlockchainPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Blockchain Explorer
        </h1>

        <p className="text-slate-500 mt-2">
          Inspect every immutable vote stored in the blockchain.
        </p>
      </div>

      <BlockchainVisualizer />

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
          to="/results"
          className="
            px-6
            py-3
            rounded-2xl
            bg-orange-500
            text-white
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