"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useKeys } from "@/hooks/useKeys";
import { signMessage } from "@/utils/crypto";
import { LanguageCard } from "@/components/LanguageCard";
import { useRouter } from "next/navigation";

const languages = [
  { name: "Python", icon: "/icons/python.svg" },
  { name: "JavaScript", icon: "/icons/javascript.svg" },
  { name: "Java", icon: "/icons/java.svg" },
  { name: "Ruby", icon: "/icons/ruby.svg" },
  { name: "Go", icon: "/icons/go.svg" },
  { name: "Rust", icon: "/icons/rust.svg" },
  { name: "C++", icon: "/icons/cpp.svg" },
  { name: "C#", icon: "/icons/csharp.svg" },
  { name: "PHP", icon: "/icons/php.svg" },
  { name: "Swift", icon: "/icons/swift.svg" },
  { name: "Kotlin", icon: "/icons/kotlin.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
];

function getHasVoted(): boolean {
  if (typeof window === "undefined") return false;

  const publicKey = window.localStorage.getItem("publicKey");

  return publicKey
    ? window.localStorage.getItem(`voted_${publicKey}`) === "true"
    : false;
}

export const VoteForm = () => {
  const { getKeys, saveKeys } = useKeys();

  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL;

  useEffect(() => {
    const { privateKey, publicKey } = getKeys();

    if (!privateKey || !publicKey) {
      saveKeys();
    }
  }, [getKeys, saveKeys]);

  const handleLanguageClick = (language: string) => {
    if (getHasVoted() || hasVoted) {
      setHasVoted(true);
      setStatus("You have already voted on this browser.");
      return;
    }

    setStatus(null);
    setSelected((current) =>
      current === language ? null : language
    );
  };

  const handleVote = async () => {
    if (isSubmitting) return;

    if (getHasVoted()) {
      setHasVoted(true);
      setStatus("You have already voted on this browser.");
      return;
    }

    const { privateKey, publicKey } = getKeys();
    const token = window.localStorage.getItem("access_token");

    if (!token) {
      setStatus("Please login with Google first.");
      return;
    }

    if (!backendUrl) {
      setStatus("Backend URL is not configured.");
      return;
    }

    if (!privateKey || !publicKey || !selected) {
      setStatus("Key pair is missing or no language selected.");
      return;
    }

    const signature = signMessage(privateKey, selected);

    setIsSubmitting(true);
    setStatus("Submitting your vote...");

    try {
      await axios.post(
        `${backendUrl}/vote/`,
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

      window.localStorage.setItem(`voted_${publicKey}`, "true");
      setHasVoted(true);
      setStatus("Vote submitted successfully.");
      setSelected(null);
      setTimeout(() => {
        router.push("/results");
        }, 1000);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const detail = error.response?.data?.detail;
        const message =
          typeof detail === "string" ? detail : error.message;

        setStatus(`Vote failed: ${message}`);
      } else if (error instanceof Error) {
        setStatus(`Vote failed: ${error.message}`);
      } else {
        setStatus("Vote failed.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-6">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-3 sm:p-6">
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-4">
          {languages.map((lang) => (
            <LanguageCard
              key={lang.name}
              name={lang.name}
              icon={lang.icon}
              selected={selected === lang.name}
              disabled={hasVoted || isSubmitting}
              onClick={() => handleLanguageClick(lang.name)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 text-center">
          <p className="text-xs text-slate-500">Selected Language</p>
          <p className="mt-1 text-xl font-bold text-blue-600">
            {selected}
          </p>
        </div>
      )}

      <div className="max-w-xl mx-auto">
        <button
          type="button"
          onClick={handleVote}
          disabled={!selected || hasVoted || isSubmitting}
          className={`w-full h-11 rounded-2xl text-sm font-semibold ${
            !selected || hasVoted || isSubmitting
              ? "bg-gray-200 text-gray-500"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {hasVoted
            ? "Already Voted"
            : isSubmitting
              ? "Submitting..."
              : "Submit Vote"}
        </button>
      </div>

      {hasVoted && (
        <p className="text-center text-sm text-slate-600">
          You have already voted on this browser.
        </p>
      )}

      {status && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-4 text-center max-w-xl mx-auto">
          <p className="text-sm text-slate-600">{status}</p>
        </div>
      )}
    </div>
  );
};
