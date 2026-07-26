import GoogleLoginButton from "../components/GoogleLoginButton";
import { VoteForm } from "../components/VoteForm";

export const App = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      <div
        className="
          max-w-7xl
          mx-auto
          px-4
          md:px-6
          py-6
          md:py-8
        "
      >

        <GoogleLoginButton />

        <VoteForm />

      </div>
    </main>
  );
};

export default App;