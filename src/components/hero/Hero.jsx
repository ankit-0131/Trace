import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import TraceDashboard from "../demo/TraceDashboard";
import { ArrowRight, Server, Terminal, Shield } from "lucide-react";

export default function Hero() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Track scroll relative to hero container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 80,
    mass: 0.3,
  });

  // Layer 1 Transforms: Frame tilt & scale
  const rotateX = useTransform(smoothProgress, [0, 1], [14, 0]);
  const rotateY = useTransform(smoothProgress, [0, 1], [-8, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.88, 1]);
  const translateY = useTransform(smoothProgress, [0, 1], [60, 0]);
  const opacity = useTransform(smoothProgress, [0, 1], [0.9, 1]);

  const handleScrollToDemo = (e) => {
    e.preventDefault();
    const demoElement = document.getElementById("interactive-demo");
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden py-16 sm:py-24 bg-trace-bg tech-grid"
    >
      {/* Layer 2: Background Environment details */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D0D0D]/40 to-[#070707] pointer-events-none" />

      {/* Subtle radial ambient spotlight */}
      <div className="absolute top-[20%] left-[50%] -translate-x-[50%] -translate-y-[50%] w-[500px] h-[500px] rounded-full bg-trace-accent/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Layer 3: Editorial Typography and technical highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Headline and CTAs */}
          <div className="lg:col-span-7 text-left space-y-8 pt-6">
            
            {/* Tech tag metadata row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-widest text-trace-accent uppercase bg-trace-accent/5 border border-trace-border/80 px-3 py-1 rounded-sm">
                <span className="w-1.5 h-1.5 bg-trace-accent rounded-sm animate-pulse"></span>
                SYSTEMS ONLINE
              </span>
              <span className="font-mono text-[9px] text-trace-textSecondary hidden sm:inline-block">
                LOGGING ACTIVE
              </span>
            </div>

            {/* Cinematic Headings */}
            <h1 className="font-sans text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-trace-textPrimary uppercase leading-[0.95] max-w-2xl">
              WHEN YOUR API <br />
              <span className="text-trace-accent">BREAKS,</span> <br />
              TRACE TELLS YOU WHY.
            </h1>

            <p className="font-sans text-sm sm:text-base text-trace-textSecondary max-w-lg leading-relaxed">
              Trace maps cascades in performance latency, deployment events, and network connection timeouts. Observability without the noise.
            </p>

            <div className="pt-2">
              <a
                href="#interactive-demo"
                onClick={handleScrollToDemo}
                className="group inline-flex items-center justify-center gap-2.5 bg-trace-accent hover:bg-[#E54823] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-all duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-accent rounded-sm shadow-md"
              >
                Explore the demo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

          </div>

          {/* Independent metrics metadata column */}
          <div className="lg:col-span-5 hidden lg:grid grid-cols-2 gap-4 pt-16">
            <div className="border border-trace-border bg-trace-surface/40 p-4 rounded-sm space-y-1">
              <div className="flex items-center gap-2 text-trace-textSecondary text-[9px] font-mono">
                <Server className="w-3.5 h-3.5" />
                ENDPOINTS
              </div>
              <div className="font-mono text-base font-bold">24 MONITORED</div>
            </div>
            <div className="border border-trace-border bg-trace-surface/40 p-4 rounded-sm space-y-1">
              <div className="flex items-center gap-2 text-trace-textSecondary text-[9px] font-mono">
                <Terminal className="w-3.5 h-3.5" />
                POOLS
              </div>
              <div className="font-mono text-base font-bold">8.4k REQ/S</div>
            </div>
          </div>

        </div>

        {/* Layer 1: Transforming Product Frame */}
        <div style={{ perspective: "1400px" }} className="w-full flex justify-center pt-8">
          <motion.div
            style={
              shouldReduceMotion
                ? {}
                : {
                    rotateX,
                    rotateY,
                    scale,
                    y: translateY,
                    opacity,
                  }
            }
            className="w-full max-w-5xl"
          >
            {/* Locked-in visual representation of the TraceDashboard */}
            <TraceDashboard
              latency={142}
              uptime="99.98%"
              errorRate="0.12%"
              status="operational"
              timelineLogs={[]}
              diagInfo={null}
              interactive={false}
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
