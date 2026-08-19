import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { incidentStages } from "../../data/incidentStages";
import TraceDashboard from "../demo/TraceDashboard";

export default function IncidentStory() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [stageIndex, setStageIndex] = useState(0);

  // Track scroll progress of the entire sticky container height
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate current stage dynamically on scroll progress changes
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const matchedIndex = incidentStages.findIndex(
      (stage) => latest >= stage.progressRange[0] && latest <= stage.progressRange[1]
    );
    if (matchedIndex !== -1 && matchedIndex !== stageIndex) {
      setStageIndex(matchedIndex);
    }
  });

  const currentStage = incidentStages[stageIndex] || incidentStages[0];

  return (
    <section
      ref={containerRef}
      className="relative h-[400vh] bg-trace-bg"
    >
      {/* Sticky page wrapper */}
      <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden border-b border-trace-border bg-gradient-to-b from-[#070707] via-[#0D0D0D]/20 to-[#070707]">
        
        <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-5 space-y-6 text-left relative z-20">
              
              <div className="font-mono text-[10px] font-bold text-trace-accent tracking-widest uppercase">
                STAGE 0{stageIndex + 1} / 06
              </div>

              <h2 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-trace-textPrimary uppercase leading-[0.95] max-w-md">
                PRODUCTION <br />
                DOESN'T FAIL <br />
                <span className="text-trace-error">ALL AT ONCE.</span>
              </h2>

              {/* Stage description overlay with key-based fade-in transition */}
              <div className="h-32">
                <motion.div
                  key={stageIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <h3 className="font-sans text-base font-bold text-trace-textPrimary">
                    {currentStage.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-trace-textSecondary leading-relaxed">
                    {currentStage.desc}
                  </p>
                </motion.div>
              </div>

              {/* Scroll progress dots */}
              <div className="flex items-center gap-2 pt-4">
                {incidentStages.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-1.5 rounded-sm transition-all duration-300 ${
                      idx === stageIndex ? "bg-trace-accent w-5" : "bg-trace-border"
                    }`}
                  />
                ))}
              </div>

            </div>

            {/* Right Dashboard Screen Column */}
            <div className="lg:col-span-7 relative z-10 w-full">
              <div className="relative">
                {/* Visual frame anchor lines */}
                <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-trace-border/30 pointer-events-none" />
                <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-trace-border/30 pointer-events-none" />
                
                {/* Dynamically configured product trace board */}
                <TraceDashboard
                  latency={currentStage.metrics.latency}
                  uptime={currentStage.metrics.uptime}
                  errorRate={currentStage.metrics.errorRate}
                  status={currentStage.status}
                  timelineLogs={currentStage.timelineLogs}
                  diagInfo={currentStage.diagInfo}
                  highlightSource={currentStage.highlightSource}
                  interactive={false}
                />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
