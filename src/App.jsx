import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/hero/Hero";
import IncidentStory from "./components/incident/IncidentStory";
import ProductDemo from "./components/demo/ProductDemo";
import HowItWorks from "./components/sections/HowItWorks";
import FinalCTA from "./components/sections/FinalCTA";

export default function App() {
  const [logoClicks, setLogoClicks] = useState(0);
  const [debugOpen, setDebugOpen] = useState(false);

  // Logo Easter Egg Trigger
  const handleLogoClick = () => {
    setLogoClicks((prev) => {
      const newClicks = prev + 1;
      if (newClicks >= 5) {
        setDebugOpen(true);
        return 0; // reset
      }
      return newClicks;
    });
  };

  // Close debug screen on Escape keypress
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") {
      setDebugOpen(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5]">
      
      {/* Navigation */}
      <Navbar onLogoClick={handleLogoClick} />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero />
        <IncidentStory />
        <ProductDemo />
        <HowItWorks />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Debug Easter Egg Overlay */}
      {debugOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Trace Debug Terminal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070707]/90 p-4"
        >
          <div className="w-full max-w-md border border-neutral-800 bg-[#0F0F0E] text-trace-success p-6 font-mono text-xs rounded shadow-2xl relative space-y-4">
            
            {/* Header info */}
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3 text-neutral-500">
              <span className="font-bold tracking-wider uppercase">TRACE DEBUG</span>
              <button
                onClick={() => setDebugOpen(false)}
                className="hover:text-trace-accent font-sans text-sm font-semibold select-none outline-none focus:ring-1 focus:ring-trace-accent px-1.5 py-0.5 rounded"
                aria-label="Close Debug Screen"
              >
                [ ESC ]
              </button>
            </div>

            {/* Terminal Outputs */}
            <div className="space-y-2 py-2">
              <div>&gt; checking production...</div>
              <div>&gt; no incidents found.</div>
              <div>&gt; suspiciously quiet.</div>
              <div className="text-white">&gt; nice work.</div>
            </div>

            {/* Hint */}
            <div className="text-[10px] text-neutral-600 border-t border-neutral-900 pt-3 flex justify-between">
              <span>AGNT_VERSION: 1.4.0</span>
              <span>STATE: IDLE</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
