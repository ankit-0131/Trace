import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from "framer-motion";
import { Link, Search, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const containerRef = useRef(null);

  // Track scroll position of the section relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    damping: 20,
    stiffness: 85,
    mass: 0.25,
  });

  // Grow progress line based on scroll
  const progressPercent = useTransform(smoothProgress, [0.15, 0.75], ["0%", "100%"]);
  
  // Stagger opacity highlights for each step card
  const opacityStep1 = useTransform(smoothProgress, [0.15, 0.35], [0.35, 1.0]);
  const opacityStep2 = useTransform(smoothProgress, [0.35, 0.55], [0.35, 1.0]);
  const opacityStep3 = useTransform(smoothProgress, [0.55, 0.75], [0.35, 1.0]);

  const steps = [
    {
      num: "01",
      title: "CONNECT",
      desc: "Integrate our light SDK or configure our API Gateway proxy in minutes. Zero performance overhead on your live servers.",
      icon: Link,
      opacity: opacityStep1,
    },
    {
      num: "02",
      title: "MONITOR",
      desc: "Trace monitors request flows, response rates, and endpoint latency patterns in real-time without ingesting sensitive payloads.",
      icon: Search,
      opacity: opacityStep2,
    },
    {
      num: "03",
      title: "UNDERSTAND",
      desc: "When a threshold is breached, Trace correlates errors and latency anomalies into structured incident timelines instantly.",
      icon: CheckCircle,
      opacity: opacityStep3,
    },
  ];

  return (
    <section
      ref={containerRef}
      id="how-it-works"
      className="py-20 sm:py-28 bg-[#0D0D0D] border-b border-trace-border overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-block font-mono text-[10px] font-bold tracking-widest text-trace-accent uppercase bg-trace-accent/5 border border-trace-border px-3 py-1 rounded-sm">
            FLOW INTERCEPTOR
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-black text-trace-textPrimary uppercase tracking-tighter">
            HOW IT WORKS
          </h2>
          <p className="font-sans text-xs sm:text-sm text-trace-textSecondary max-w-md mx-auto leading-relaxed">
            API monitoring with zero payload ingestion. From connection to correlation in three steps.
          </p>
        </div>

        {/* Progress Tracker Line & Steps */}
        <div className="relative pt-6">
          
          {/* Progress Line (Desktop only) */}
          <div className="hidden md:block absolute top-[52px] left-[12%] right-[12%] h-[1px] bg-trace-border">
            <motion.div
              style={{ width: progressPercent }}
              className="h-full bg-trace-accent origin-left"
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              
              return (
                <motion.div
                  key={idx}
                  style={{ opacity: step.opacity }}
                  className="bg-trace-surface border border-trace-border rounded p-6 sm:p-8 flex flex-col justify-between min-h-[220px] transition-all hover:border-trace-border/80"
                >
                  <div className="space-y-4">
                    {/* Step Indicator Header */}
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm font-bold text-trace-accent">
                        {step.num}
                      </span>
                      <span className="p-2 bg-trace-bg border border-trace-border rounded-sm">
                        <Icon className="w-4 h-4 text-trace-textSecondary" />
                      </span>
                    </div>

                    {/* Step content */}
                    <div className="space-y-2">
                      <h3 className="font-sans text-base font-bold tracking-tight text-trace-textPrimary uppercase">
                        {step.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-trace-textSecondary leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
