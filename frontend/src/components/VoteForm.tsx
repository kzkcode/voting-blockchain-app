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

  const [selected, setSelected] =
    useState<string | null>(null);

  const [status, setStatus] =
    useState<string | null>(null);

  const [hasVoted, setHasVoted] =
    useState(() => {
      const publicKey =
        localStorage.getItem("publicKey");

      if (!publicKey) return false;

      return !!localStorage.getItem(
        `voted_${publicKey}`
      );
    });

  const navigate = useNavigate();

  const BACKEND_URL =
    import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    const { privateKey, publicKey } =
      getKeys();

    if (!privateKey || !publicKey) {
      saveKeys();
    }
  }, [getKeys, saveKeys]);

  const handleVote = async () => {
    const { privateKey, publicKey } =
      getKeys();

    const token = localStorage.getItem(
      "access_token"
    );

    if (!token) {
      setStatus("Please login with Google first.");
      return;
    }

    if (!privateKey || !publicKey || !selected) {
      setStatus(
        "Key pair is missing or no language selected."
      );

      return;
    }

    const signature = signMessage(
      privateKey,
      selected
    );

    try {
      await axios.post(
        `${BACKEND_URL}/vote/`,
        {
          vote_data: selected,
          voter_public_key: publicKey,
          signature,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setStatus(
        "Vote submitted successfully."
      );

      localStorage.setItem(
        `voted_${publicKey}`,
        "true"
      );

      setHasVoted(true);

      setTimeout(() => {
        navigate("/results");
      }, 1000);

    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setStatus(
          `Vote failed: ${
            err.response?.data?.detail ||
            err.message
          }`
        );

      } else if (err instanceof Error) {
        setStatus(
          `Vote failed: ${err.message}`
        );

      } else {
        setStatus(
          "Vote failed (unknown error)."
        );
      }
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 md:space-y-8">

      {/* Header */}

      <div className="text-center px-2">
        <h1
          className="
            text-2xl
            sm:text-3xl
            lg:text-5xl
            font-bold
            tracking-tight
            leading-tight
          "
        >
          Programming Language Poll
        </h1>

        <p
          className="
            mt-4
            text-base
            sm:text-lg
            text-slate-500
            max-w-2xl
            mx-auto
            leading-7
          "
        >
          Cast your vote securely through
          digital signatures and a custom
          blockchain implementation.
        </p>
      </div>

      {/* Main Card */}

      <div
        className="
          bg-white
          rounded-3xl
          border
          border-slate-200
          shadow-sm
          p-4
          sm:p-6
          lg:p-10
        "
      >
        <div
          className="
            grid
            grid-cols-3
            sm:grid-cols-3
            md:grid-cols-3
            lg:grid-cols-4
            gap-3
            sm:gap-4
            md:gap-5
          "
        >
          {languages.map((lang) => (
            <LanguageCard
              key={lang.name}
              name={lang.name}
              icon={lang.icon}
              selected={selected === lang.name}
              disabled={hasVoted}
              onClick={() =>
                setSelected((prev) =>
                  prev === lang.name
                    ? null
                    : lang.name
                )
              }
            />
          ))}
        </div>
      </div>

      {/* Selected Language */}

      {selected && (
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            shadow-sm
            p-4
            sm:p-6
            text-center
          "
        >
          <p className="text-sm text-slate-500">
            Selected Language
          </p>

          <p
            className="
              mt-2
              text-xl
              sm:text-2xl
              font-bold
              text-blue-600
            "
          >
            {selected}
          </p>
        </div>
      )}

      {/* Buttons */}

      <div
        className="
          flex
          flex-col
          md:flex-row
          gap-4
          w-full
          max-w-xl
          mx-auto
        "
      >
        <button
          onClick={handleVote}
          disabled={!selected || hasVoted}
          className={`
            flex-1
            h-11
            sm:h-12
            rounded-2xl
            text-sm
            sm:text-base
            font-semibold
            transition-all
            shadow-sm

            ${
              !selected || hasVoted
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }
          `}
        >
          {hasVoted
            ? "Already Voted"
            : "Submit Vote"}
        </button>

        <button
          onClick={() => navigate("/results")}
          disabled={!hasVoted}
          className={`
            flex-1
            h-11
            sm:h-12
            rounded-2xl
            text-sm
            sm:text-base
            font-semibold
            transition-all

            ${
              hasVoted
                ? "bg-orange-500 text-white hover:bg-orange-600"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }
          `}
        >
          View Results
        </button>
      </div>

      {/* Status */}

      {status && (
        <div
          className="
            bg-white
            rounded-3xl
            border
            border-slate-200
            shadow-sm
            p-4
            sm:p-6
            text-center
            w-full
            max-w-xl
            mx-auto
          "
        >
          <p
            className="
              text-sm
              sm:text-base
              text-slate-600
            "
          >
            {status}
          </p>
        </div>
      )}

    </div>
  );
};