import { useEffect, useState } from "react";
import { useKeys } from "../hooks/useKeys";
import { signMessage } from "../utils/crypto";
import { LanguageCard } from "./LanguageCard";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import pythonIcon from "../assets/icons/python.svg";
import javascriptIcon from "../assets/icons/javascript.svg";
import javaIcon from "../assets/icons/java.svg";
import rubyIcon from "../assets/icons/ruby.svg";
import goIcon from "../assets/icons/go.svg";
import rustIcon from "../assets/icons/rust.svg";
import cppIcon from "../assets/icons/cpp.svg";
import csharpIcon from "../assets/icons/csharp.svg";
import phpIcon from "../assets/icons/php.svg";
import swiftIcon from "../assets/icons/swift.svg";
import kotlinIcon from "../assets/icons/kotlin.svg";
import typescriptIcon from "../assets/icons/typescript.svg";


const languages = [
  { name: "Python", icon: pythonIcon },
  { name: "JavaScript", icon: javascriptIcon },
  { name: "Java", icon: javaIcon },
  { name: "Ruby", icon: rubyIcon },
  { name: "Go", icon: goIcon },
  { name: "Rust", icon: rustIcon },
  { name: "C++", icon: cppIcon },
  { name: "C#", icon: csharpIcon },
  { name: "PHP", icon: phpIcon },
  { name: "Swift", icon: swiftIcon },
  { name: "Kotlin", icon: kotlinIcon },
  { name: "TypeScript", icon: typescriptIcon },
];

export const VoteForm = () => {
  const { getKeys, saveKeys } = useKeys();
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const [hasVoted, setHasVoted] = useState(() => {
    const publicKey = localStorage.getItem("publicKey");

    if (!publicKey) return false;

    return !!localStorage.getItem(`voted_${publicKey}`);
  });

  const navigate = useNavigate();
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

  // Generate and save keys if they don't exist
  useEffect(() => {
    const { privateKey, publicKey } = getKeys();

    if (!privateKey || !publicKey) {
      saveKeys();
    }
  }, [getKeys, saveKeys]);

  const handleVote = async () => {
    const { privateKey, publicKey } = getKeys();

    if (!privateKey || !publicKey || !selected) {
      setStatus("⚠️ Key pair is missing or no language selected.");
      return;
    }

    const signature = signMessage(privateKey, selected);

    try {
      await axios.post(`${BACKEND_URL}/vote`, {
        vote_data: selected,
        voter_public_key: publicKey,
        signature: signature,
      });

      setStatus("✅ Vote submitted successfully!");
      localStorage.setItem(`voted_${publicKey}`, "true");
      setHasVoted(true);

      setTimeout(() => {
        navigate("/results");
      }, 1000);

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setStatus(`❌ Vote failed: ${err.response?.data?.detail || err.message}`);
      } else if (err instanceof Error) {
        setStatus(`❌ Vote failed: ${err.message}`);
      } else {
        setStatus("❌ Vote failed (unknown error).");
      }
    }
  };

  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-xl
        p-10
        max-w-5xl
        mx-auto
        text-center
      "
    >
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Programming Language Poll
        </h1>

        <p className="text-slate-500">
          Vote securely using blockchain technology and digital signatures.
        </p>
      </div>

      {/* Language Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mb-10">
        {languages.map((lang) => (
          <LanguageCard
            key={lang.name}
            name={lang.name}
            icon={lang.icon}
            selected={selected === lang.name}
            disabled={hasVoted}
            onClick={() =>
              setSelected((prev) =>
                prev === lang.name ? null : lang.name
              )
            }
          />
        ))}
      </div>

      {/* Selected Language */}
      {selected && (
        <div className="mb-8">
          <span className="text-slate-500">
            Selected Language:
          </span>

          <span className="ml-2 text-xl font-bold text-blue-600">
            {selected}
          </span>
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button
          onClick={handleVote}
          disabled={!selected || hasVoted}
          className={`
            px-8 py-3
            rounded-xl
            font-semibold
            transition-all

            ${
              !selected || hasVoted
                ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg"
            }
          `}
        >
          {hasVoted ? "✅ Already Voted" : "Submit Vote"}
        </button>

        <button
          onClick={() => navigate("/results")}
          disabled={!hasVoted}
          className={`
            px-8 py-3
            rounded-xl
            font-semibold
            transition-all

            ${
              hasVoted
                ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }
          `}
        >
          View Results
        </button>
      </div>

      {/* Status Message */}
      {status && (
        <div className="mt-8">
          <p className="text-sm text-slate-600">
            {status}
          </p>
        </div>
      )}
    </div>
  );
};