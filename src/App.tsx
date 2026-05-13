import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Navigation from "./components/Navigation";
import Landing from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Recommendations from "./pages/Recommendations";
import AdminDashboard from "./pages/AdminDashboard";
import AIChat from "./pages/AIChat";
import Marketplace from "./pages/Marketplace";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen selection:bg-sky-500/30 font-sans">
        <Navigation />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/chat" element={<AIChat />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}
