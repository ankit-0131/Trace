import { useMemo } from "react";
import { motion } from "framer-motion";

export default function LatencyChart({ latency, status, activePoints }) {
  // SVG coordinates: viewBox 0 0 500 180
  // Y coordinate maps: 0ms -> 160 (bottom), 400ms -> 20 (top)
  
  const points = useMemo(() => {
    // Interpolate curve values based on the target latency
    const base = [142, 135, 148, 139];
    if (latency <= 150) {
      return [...base, 144, 141, 145, latency];
    } else if (latency <= 230) {
      // Stage 2: Latency warning
      return [...base, 158, 178, 195, latency];
    } else if (latency <= 300) {
      // Stage 3: Cascade
      return [...base, 172, 215, 248, latency];
    } else {
      // Stage 4/5: Critical Outage
      return [...base, 185, 260, 340, latency];
    }
  }, [latency]);

  const pathD = useMemo(() => {
    const coords = points.map((val, idx) => {
      const x = (idx / (points.length - 1)) * 460 + 20; // 20 to 480
      const y = 160 - (val / 400) * 140; // 20 to 160
      return { x, y };
    });

    let d = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 0; i < coords.length - 1; i++) {
      const curr = coords[i];
      const next = coords[i + 1];
      const cpX1 = curr.x + (next.x - curr.x) / 2;
      const cpY1 = curr.y;
      const cpX2 = curr.x + (next.x - curr.x) / 2;
      const cpY2 = next.y;
      d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${next.x} ${next.y}`;
    }
    return d;
  }, [points]);

  const markerPos = useMemo(() => {
    const lastIdx = points.length - 1;
    const val = points[lastIdx];
    const x = 480;
    const y = 160 - (val / 400) * 140;
    return { x, y, val };
  }, [points]);

  const isWarning = latency > 200 && status !== "incident";
  const isError = status === "incident";

  return (
    <div className="w-full relative">
      <div className="h-48 w-full border border-trace-border bg-trace-surface rounded p-4 relative">
        {/* Metric metadata indicators inside chart */}
        <div className="absolute top-3 left-4 flex gap-6 z-10 font-mono text-[10px] text-trace-textSecondary">
          <div>
            <div className="uppercase tracking-wider font-sans font-bold text-[8px] mb-0.5">CURRENT</div>
            <div className={`text-xs font-bold ${isError ? "text-trace-error" : isWarning ? "text-trace-warning" : "text-trace-success"}`}>
              {latency}ms
            </div>
          </div>
          <div>
            <div className="uppercase tracking-wider font-sans font-bold text-[8px] mb-0.5">LIMIT</div>
            <div className="text-xs font-bold">200ms</div>
          </div>
        </div>

        {/* SVG Curve */}
        <svg className="w-full h-full pt-6" viewBox="0 0 500 180" preserveAspectRatio="none">
          {/* Gridlines */}
          <line x1="20" y1="20" x2="480" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="20" y1="90" x2="480" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="20" y1="160" x2="480" y2="160" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Threshold breach danger fill */}
          {isError && (
            <rect x="20" y="20" width="460" height="70" fill="rgba(224,82,82,0.02)" />
          )}

          {/* Threshold alarm line */}
          <line
            x1="20"
            y1="90"
            x2="480"
            y2="90"
            stroke={isError ? "var(--trace-error)" : isWarning ? "var(--trace-warning)" : "rgba(255,255,255,0.15)"}
            strokeDasharray={isError ? "none" : "3,3"}
            strokeWidth="0.75"
            className="transition-colors duration-300"
          />

          {/* Dynamic bezier path */}
          <motion.path
            d={pathD}
            fill="none"
            stroke={isError ? "var(--trace-error)" : isWarning ? "var(--trace-warning)" : "var(--trace-success)"}
            strokeWidth="1.5"
            transition={{ type: "spring", damping: 30, stiffness: 80 }}
          />

          {/* Highlight marker dot */}
          <circle
            cx={markerPos.x}
            cy={markerPos.y}
            r="3.5"
            fill="#FFFFFF"
            stroke={isError ? "var(--trace-error)" : isWarning ? "var(--trace-warning)" : "var(--trace-success)"}
            strokeWidth="2"
          />
        </svg>

        {/* X Axis Timestamps */}
        <div className="absolute bottom-1 inset-x-8 flex justify-between font-mono text-[8px] text-trace-textSecondary">
          <span>14:20</span>
          <span>14:25</span>
          <span>14:30</span>
          <span>14:35</span>
          <span>14:40 (NOW)</span>
        </div>
      </div>
      
      {/* Screen reader content */}
      <div className="sr-only">
        Trace latency curve showing active telemetry measurements. 
        Current value is {latency}ms. Status is {status}.
      </div>
    </div>
  );
}
