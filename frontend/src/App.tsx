import { Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";

import VotePage from "./pages/VotePage";
import ResultsPage from "./pages/ResultsPage";
import BlockchainPage from "./pages/BlockchainPage";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<VotePage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/blockchain" element={<BlockchainPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </MainLayout>
  );
}

export default App;