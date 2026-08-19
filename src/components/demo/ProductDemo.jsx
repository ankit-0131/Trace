import { useState } from "react";
import TraceDashboard from "./TraceDashboard";
import useDemoIncident from "../../hooks/useDemoIncident";
import { AlertCircle, RefreshCcw } from "lucide-react";

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedEndpointId, setSelectedEndpointId] = useState("payments");

  const {
    incidentActive,
    simulateIncident,
    resolveIncident,
    metrics,
    endpointsData,
    timeline,
  } = useDemoIncident();

  const handleNavigateToIncidents = () => {
    setActiveTab("incidents");
  };

  const handleNavigateToEndpoints = (epId) => {
    setSelectedEndpointId(epId);
    setActiveTab("endpoints");
  };

  // Find diagnostic info for payments if degraded
  const diagInfo = incidentActive
    ? {
        method: "POST",
        path: "/api/payments",
        error: "502 Bad Gateway",
        cause: "Upstream connection reset. Handshake timeout occurred after 15000ms.",
      }
    : null;

  return (
    <section id="interactive-demo" className="py-20 sm:py-28 bg-[#070707]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Header / Controller */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-trace-accent rounded-sm"></span>
              <h2 className="font-sans text-2xl font-bold tracking-tight text-trace-textPrimary uppercase">
                TRACE WORKSPACE
              </h2>
            </div>
            <p className="font-mono text-[9px] text-trace-textSecondary flex items-center gap-2 uppercase tracking-widest font-bold">
              <span>Demo workspace</span>
              <span className="text-trace-border">•</span>
              <span>simulated data</span>
            </p>
          </div>

          {/* Simulation Toggle Trigger */}
          <div className="flex items-center gap-4 bg-trace-surface border border-trace-border p-3 rounded-sm">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-sm ${
                incidentActive ? "bg-trace-error animate-pulse" : "bg-trace-success"
              }`} />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-trace-textPrimary">
                {incidentActive ? "SYSTEM DEGRADED" : "SYSTEM OPERATIONAL"}
              </span>
            </div>

            <div className="h-4 w-[1px] bg-trace-border" />

            {incidentActive ? (
              <button
                onClick={resolveIncident}
                className="flex items-center gap-1.5 bg-trace-success hover:bg-[#32855D] text-white text-[10px] font-semibold uppercase tracking-wider px-3.5 py-1.5 transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-success rounded-sm"
              >
                <RefreshCcw className="w-3 h-3" />
                Resolve incident
              </button>
            ) : (
              <button
                onClick={simulateIncident}
                className="flex items-center gap-1.5 bg-trace-error hover:bg-[#C23C3C] text-white text-[10px] font-semibold uppercase tracking-wider px-3.5 py-1.5 transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-error rounded-sm"
              >
                <AlertCircle className="w-3 h-3" />
                Simulate incident
              </button>
            )}
          </div>
        </div>

        {/* Unified Dashboard in Interactive Tab Mode */}
        <TraceDashboard
          latency={incidentActive ? 386 : 142}
          uptime={incidentActive ? "98.15%" : "99.98%"}
          errorRate={incidentActive ? "4.80%" : "0.12%"}
          status={incidentActive ? "incident" : "operational"}
          timelineLogs={incidentActive ? timeline : []}
          diagInfo={diagInfo}
          interactive={true}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          endpointsData={endpointsData}
          selectedEndpointId={selectedEndpointId}
          onSelectEndpoint={setSelectedEndpointId}
          onNavigateToEndpoints={handleNavigateToEndpoints}
          onNavigateToIncidents={handleNavigateToIncidents}
        />

      </div>
    </section>
  );
}
