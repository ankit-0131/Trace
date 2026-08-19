import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar({ onLogoClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor page scroll to transition navbar transparency
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToDemo = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const demoElement = document.getElementById("interactive-demo");
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
      isScrolled 
        ? "bg-[#070707]/90 backdrop-blur-md border-b border-trace-border py-3" 
        : "bg-transparent border-transparent py-5"
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={onLogoClick}
              className="flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-trace-textPrimary select-none outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded px-1.5 py-0.5"
              aria-label="Trace Logo"
            >
              <span className="w-2.5 h-2.5 bg-trace-accent rounded-sm"></span>
              TRACE
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#incident-story"
              onClick={(e) => handleScrollToSection(e, "incident-story")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-trace-textSecondary hover:text-trace-textPrimary transition-colors outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded"
            >
              Product
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleScrollToSection(e, "how-it-works")}
              className="font-sans text-xs font-bold uppercase tracking-wider text-trace-textSecondary hover:text-trace-textPrimary transition-colors outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded"
            >
              How it works
            </a>
            <a
              href="#interactive-demo"
              onClick={handleScrollToDemo}
              className="group flex items-center gap-1.5 bg-trace-textPrimary text-[#070707] hover:bg-trace-accent hover:text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2 transition-all duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded-sm"
            >
              Explore demo
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-trace-textPrimary hover:text-trace-accent focus:outline-none p-1 rounded"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-trace-border bg-[#070707]/95 backdrop-blur-md px-4 py-6 space-y-4">
          <a
            href="#incident-story"
            onClick={(e) => handleScrollToSection(e, "incident-story")}
            className="block font-sans text-sm font-bold uppercase tracking-wider text-trace-textSecondary hover:text-trace-textPrimary"
          >
            Product
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => handleScrollToSection(e, "how-it-works")}
            className="block font-sans text-sm font-bold uppercase tracking-wider text-trace-textSecondary hover:text-trace-textPrimary"
          >
            How it works
          </a>
          <a
            href="#interactive-demo"
            onClick={handleScrollToDemo}
            className="flex items-center justify-between bg-trace-textPrimary text-[#070707] hover:bg-trace-accent hover:text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors duration-200 rounded-sm"
          >
            Explore demo
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </nav>
  );
}
