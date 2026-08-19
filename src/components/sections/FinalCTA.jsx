import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const handleScrollToDemo = (e) => {
    e.preventDefault();
    const demoElement = document.getElementById("interactive-demo");
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-24 sm:py-32 bg-[#070707] text-center border-b border-trace-border relative overflow-hidden">
      
      {/* Background highlights */}
      <div className="absolute bottom-0 left-[50%] -translate-x-[50%] w-[350px] h-[350px] rounded-full bg-trace-accent/5 blur-[90px] pointer-events-none" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10 space-y-10">
        
        {/* Large Cinematic Statement */}
        <h2 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-trace-textPrimary uppercase leading-[0.95] max-w-3xl mx-auto">
          SEE THE FAILURE. <br />
          UNDERSTAND THE CAUSE. <br />
          <span className="text-trace-accent">SHIP WITH CONFIDENCE.</span>
        </h2>
        
        <p className="font-sans text-xs sm:text-sm text-trace-textSecondary max-w-sm mx-auto leading-relaxed">
          Experience observability without the noise. Try our interactive simulated workspace below.
        </p>

        <div className="pt-4">
          <a
            href="#interactive-demo"
            onClick={handleScrollToDemo}
            className="group inline-flex items-center justify-center gap-2 bg-trace-accent hover:bg-[#E54823] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-all duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded-sm shadow-md"
          >
            Explore the demo
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

      </div>
    </section>
  );
}
