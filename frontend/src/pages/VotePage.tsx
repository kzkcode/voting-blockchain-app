import GoogleLoginButton from "../components/GoogleLoginButton";
import { VoteForm } from "../components/VoteForm";

export const App = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <div
        className="
          max-w-5xl
          mx-auto
          px-4
          sm:px-6
          py-4
          sm:py-8
        "
      >
        <div className="space-y-4 sm:space-y-6">
          <GoogleLoginButton />
          <VoteForm />
        </div>
      </div>
    </main>
  );
};

export default App;