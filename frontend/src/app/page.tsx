import GoogleLoginButton from "@/components/GoogleLoginButton";
import { VoteForm } from "@/components/VoteForm";

export default function Home() {
  return (
    <div className="w-full max-w-5xl mx-auto px-2 space-y-4 sm:space-y-6">
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold tracking-tight">
          Programming Language Poll
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-xl mx-auto leading-6">
          Cast your vote securely through digital signatures and blockchain.
        </p>
      </div>
      <GoogleLoginButton />
      <VoteForm />
    </div>
  );
}