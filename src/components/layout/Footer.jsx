export default function Footer() {
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-trace-border bg-[#0D0D0D] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2 font-sans text-lg font-bold tracking-tight text-trace-textPrimary select-none">
              <span className="w-2.5 h-2.5 bg-trace-accent rounded-sm"></span>
              TRACE
            </div>
            <p className="font-sans text-sm text-trace-textSecondary max-w-sm">
              API observability without the noise. Trace turns complicated API failures into simple, structured timelines.
            </p>
          </div>

          {/* Links Column */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-trace-textPrimary mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#incident-story"
                  onClick={(e) => handleScrollToSection(e, "incident-story")}
                  className="font-sans text-sm text-trace-textSecondary hover:text-trace-textPrimary transition-colors"
                >
                  Features
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleScrollToSection(e, "how-it-works")}
                  className="font-sans text-sm text-trace-textSecondary hover:text-trace-textPrimary transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#interactive-demo"
                  onClick={(e) => handleScrollToSection(e, "interactive-demo")}
                  className="font-sans text-sm text-trace-textSecondary hover:text-trace-textPrimary transition-colors"
                >
                  Interactive Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Legal / Notes Column */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-trace-textPrimary mb-4">Note</h4>
            <div className="space-y-2">
              <span className="inline-block bg-trace-elevated text-trace-textSecondary text-[11px] font-mono font-medium uppercase tracking-wider px-2 py-0.5 rounded-sm border border-trace-border">
                Simulated Environment
              </span>
              <p className="font-sans text-xs text-trace-textSecondary">
                Trace is a conceptual developer tool. All metrics, endpoints, logs, and incidents displayed are simulated for demonstration purposes.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-trace-border/60 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-trace-textSecondary">
            &copy; {new Date().getFullYear()} Trace. All rights reserved.
          </p>
          <p className="font-sans text-xs text-trace-textSecondary">
            Designed for technical clarity.
          </p>
        </div>
      </div>
    </footer>
  );
}
