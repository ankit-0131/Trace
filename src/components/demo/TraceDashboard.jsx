import { useState } from "react";
import LatencyChart from "./LatencyChart";
import { AlertCircle, CheckCircle, Info, Activity, Clock, Server } from "lucide-react";

export default function TraceDashboard({
  latency,
  uptime,
  errorRate,
  status,
  timelineLogs = [],
  diagInfo = null,
  highlightSource = false,
  interactive = false,
  activeTab = "overview",
  onTabChange,
  endpointsData = [],
  selectedEndpointId = "payments",
  onSelectEndpoint,
  onNavigateToEndpoints,
  onNavigateToIncidents,
}) {
  const isWarning = latency > 200 && status !== "incident";
  const isError = status === "incident";

  // Reusable metric cards
  const metrics = [
    { label: "Uptime", value: uptime, status: "operational" },
    {
      label: "Avg Latency",
      value: `${latency}ms`,
      status: isError ? "error" : isWarning ? "warning" : "operational",
    },
    { label: "Endpoints", value: "24" },
    { label: "Requests", value: "8.4k" },
  ];

  return (
    <div className="w-full bg-trace-secondary border border-trace-border rounded shadow-2xl text-trace-textPrimary overflow-hidden font-sans">
      
      {/* Header bar */}
      <div className="bg-trace-surface px-6 py-4 border-b border-trace-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2.5 h-2.5 bg-trace-accent rounded-sm"></span>
          <div>
            <span className="font-bold tracking-tight text-sm">Trace Observer</span>
            <span className="text-[9px] font-mono text-trace-textSecondary uppercase tracking-widest ml-3 bg-trace-elevated px-2 py-0.5 border border-trace-border rounded-sm">
              workspace_prod_01
            </span>
          </div>
        </div>

        {/* Global status pill */}
        <div className="flex items-center gap-2 border border-trace-border bg-trace-bg px-3.5 py-1 rounded-sm">
          <span className={`w-2 h-2 rounded-sm ${
            isError ? "bg-trace-error animate-pulse" : isWarning ? "bg-trace-warning" : "bg-trace-success"
          }`} />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
            {isError ? "Critical Outage" : isWarning ? "System Degraded" : "Systems Operational"}
          </span>
        </div>
      </div>

      {/* Tabs list (only visible in interactive mode) */}
      {interactive && (
        <div className="flex border-b border-trace-border bg-trace-surface/40 px-4" role="tablist" aria-label="Dashboard views">
          {["overview", "endpoints", "incidents"].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab)}
                className={`font-sans text-xs font-bold uppercase tracking-wider px-4 py-3 border-b-2 -mb-[2px] transition-all outline-none focus-visible:ring-1 focus-visible:ring-trace-accent ${
                  isActive ? "border-trace-accent text-trace-accent" : "border-transparent text-trace-textSecondary hover:text-trace-textPrimary"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}

      {/* Main dashboard space */}
      <div className="p-6">
        
        {/* Render Overview (Static or Interactive) */}
        {(!interactive || activeTab === "overview") && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main view (Metrics + Chart) */}
            <div className={`${(timelineLogs && timelineLogs.length > 0) || diagInfo ? "lg:col-span-8" : "lg:col-span-12"} space-y-6`}>
              
              {/* Metric grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {metrics.map((card, idx) => (
                  <div key={idx} className="bg-trace-surface border border-trace-border rounded p-4 flex flex-col justify-between">
                    <div className="text-[9px] uppercase font-bold tracking-wider text-trace-textSecondary mb-2">
                      {card.label}
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-lg font-bold">
                        {card.value}
                      </span>
                      {card.status && (
                        <span className={`w-1.5 h-1.5 rounded-sm ${
                          card.status === "error" ? "bg-trace-error animate-pulse" :
                          card.status === "warning" ? "bg-trace-warning" :
                          "bg-trace-success"
                        }`} />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Latency curve */}
              <div className="space-y-2">
                <div className="text-[10px] uppercase font-bold tracking-wider text-trace-textSecondary">
                  Latency Curve (20m window)
                </div>
                <LatencyChart latency={latency} status={status} />
              </div>

            </div>

            {/* Side view: Timeline Logs & Diagnostics */}
            {((timelineLogs && timelineLogs.length > 0) || diagInfo) && (
              <div className="lg:col-span-4 space-y-6 flex flex-col justify-between">
                
                {/* Simulated log sequence */}
                {timelineLogs && timelineLogs.length > 0 && (
                  <div className="bg-trace-surface border border-trace-border rounded p-4 space-y-3">
                    <div className="text-[9px] uppercase font-bold tracking-wider text-trace-textSecondary border-b border-trace-border pb-2 mb-1">
                      Correlated Incident Logs
                    </div>
                    <div className="relative border-l border-trace-border pl-4 ml-1 space-y-3">
                      {timelineLogs.map((item, idx) => (
                        <div key={idx} className="relative text-[11px] font-mono leading-tight">
                          <span className={`absolute -left-[20.5px] top-1 w-2 h-2 rounded-sm border bg-[#070707] ${
                            item.type === "error" ? "border-trace-error bg-trace-error" :
                            item.type === "warning" ? "border-trace-warning bg-trace-warning" :
                            "border-trace-border bg-trace-secondary"
                          }`} />
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-trace-textSecondary font-medium">{item.time}</span>
                            <span className={item.type === "error" ? "text-trace-error" : item.type === "warning" ? "text-trace-warning" : "text-trace-textPrimary"}>
                              {item.event}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Diagnostics details */}
                {diagInfo && (
                  <div className={`border rounded p-4 font-mono text-xs space-y-3 transition-colors ${
                    highlightSource ? "border-trace-accent bg-trace-accent/5 shadow-[0_0_12px_rgba(255,90,54,0.1)]" : "border-trace-error/20 bg-trace-error/5"
                  }`}>
                    <div className="flex justify-between items-center text-[9px] uppercase font-sans font-bold tracking-wider text-trace-textSecondary border-b border-trace-border/40 pb-2">
                      <span>Diagnostics</span>
                      <span className={highlightSource ? "text-trace-accent font-bold" : "text-trace-error font-bold"}>
                        {highlightSource ? "ROOT CAUSE" : "CRITICAL"}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className={highlightSource ? "text-trace-accent font-bold" : "text-trace-error font-bold"}>
                        {diagInfo.method} {diagInfo.path}
                      </div>
                      <div className="text-trace-textPrimary font-semibold">{diagInfo.error}</div>
                      <div className="text-trace-textSecondary text-[10px] leading-relaxed">
                        {diagInfo.cause}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

        {/* Render Endpoints list (only interactive) */}
        {interactive && activeTab === "endpoints" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* List column */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-wider text-trace-textSecondary">Endpoint Catalog</div>
              <div className="border border-trace-border bg-trace-surface rounded overflow-hidden divide-y divide-trace-border">
                {endpointsData.map((ep) => {
                  const isSelected = selectedEndpointId === ep.id;
                  const isEpDegraded = ep.status === "degraded";
                  return (
                    <button
                      key={ep.id}
                      onClick={() => onSelectEndpoint(ep.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors outline-none focus-visible:bg-trace-bg ${
                        isSelected ? "bg-trace-bg" : "hover:bg-trace-bg/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`font-mono text-[9px] font-bold px-1.5 py-0.5 rounded-sm border ${
                          ep.method === "POST" ? "bg-blue-950/40 border-blue-900/50 text-blue-400" : "bg-neutral-900/60 border-neutral-800 text-neutral-400"
                        }`}>
                          {ep.method}
                        </span>
                        <span className="font-mono text-xs font-semibold">{ep.path}</span>
                      </div>

                      <div className="flex items-center gap-10">
                        <span className="font-mono text-xs text-trace-textSecondary">{ep.latency}ms</span>
                        <span className="w-16 flex items-center justify-end gap-1.5 font-mono text-[10px] font-bold uppercase">
                          <span className={`w-1.5 h-1.5 rounded-sm ${isEpDegraded ? "bg-trace-error animate-pulse" : "bg-trace-success"}`} />
                          {ep.status}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detail column */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-wider text-trace-textSecondary">Diagnostic Panel</div>
              {(() => {
                const ep = endpointsData.find((e) => e.id === selectedEndpointId);
                if (!ep) return null;
                const isEpDegraded = ep.status === "degraded";
                return (
                  <div className="bg-trace-surface border border-trace-border rounded p-5 space-y-5 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-[9px] font-mono font-bold uppercase text-trace-textSecondary">
                        <span>Telemetry</span>
                        <span className={`flex items-center gap-1 px-1.5 py-0.5 border rounded-sm ${
                          isEpDegraded ? "border-trace-error/20 text-trace-error bg-trace-error/5" : "border-trace-success/20 text-trace-success bg-trace-success/5"
                        }`}>
                          <span className={`w-1 h-1 rounded-sm ${isEpDegraded ? "bg-trace-error animate-pulse" : "bg-trace-success"}`} />
                          {ep.status}
                        </span>
                      </div>
                      <h4 className="font-mono text-sm font-bold text-trace-textPrimary break-all">
                        <span className="text-trace-textSecondary mr-2">{ep.method}</span>
                        {ep.path}
                      </h4>
                      <p className="text-xs text-trace-textSecondary leading-relaxed">{ep.description}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-trace-border/50">
                      <div>
                        <div className="text-[8px] uppercase font-bold tracking-wider text-trace-textSecondary">Latency</div>
                        <div className={`font-mono text-xs font-bold ${isEpDegraded ? "text-trace-error" : "text-trace-textPrimary"}`}>{ep.latency}ms</div>
                      </div>
                      <div>
                        <div className="text-[8px] uppercase font-bold tracking-wider text-trace-textSecondary">Requests</div>
                        <div className="font-mono text-xs font-bold text-trace-textPrimary">{ep.requests}</div>
                      </div>
                      <div>
                        <div className="text-[8px] uppercase font-bold tracking-wider text-trace-textSecondary">Errors</div>
                        <div className={`font-mono text-xs font-bold ${isEpDegraded ? "text-trace-error" : "text-trace-textPrimary"}`}>{ep.errorRate}</div>
                      </div>
                    </div>

                    {isEpDegraded && (
                      <div className="mt-4 p-4 border border-trace-error/20 bg-trace-error/5 rounded space-y-3">
                        <div className="font-mono text-[10px] font-bold text-trace-error uppercase tracking-wider">Alert Active</div>
                        <p className="text-[10px] text-trace-textSecondary leading-relaxed">
                          This endpoint has breached the average latency threshold (386ms vs 200ms limit).
                        </p>
                        <button
                          onClick={onNavigateToIncidents}
                          className="w-full bg-trace-error hover:bg-[#C23C3C] text-white text-[10px] font-semibold uppercase tracking-wider py-2 rounded-sm transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-trace-accent"
                        >
                          View Incident Trace
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

          </div>
        )}

        {/* Render Incidents list (only interactive) */}
        {interactive && activeTab === "incidents" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* List column */}
            <div className="lg:col-span-4 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-wider text-trace-textSecondary">Active Alerts</div>
              {isError ? (
                <button
                  onClick={() => onNavigateToEndpoints("payments")}
                  className="w-full text-left bg-trace-surface border border-trace-error/30 hover:border-trace-error p-4 rounded space-y-2 block transition-all shadow-sm outline-none focus-visible:ring-1 focus-visible:ring-trace-accent"
                >
                  <div className="flex justify-between items-center text-[9px] uppercase font-mono font-bold text-trace-error">
                    <span>ACTIVE ALERT</span>
                    <span>14:32</span>
                  </div>
                  <div className="font-mono text-xs font-semibold">POST /api/payments</div>
                  <div className="font-mono text-[10px] text-trace-textSecondary flex justify-between">
                    <span>LATENCY: 386ms</span>
                    <span className="text-trace-error font-bold">502 GATEWAY</span>
                  </div>
                </button>
              ) : (
                <div className="bg-trace-surface border border-trace-border rounded p-6 text-center text-trace-textSecondary text-xs">
                  No active incidents detected.
                </div>
              )}
            </div>

            {/* Trace column */}
            <div className="lg:col-span-8 space-y-3">
              <div className="text-[10px] uppercase font-bold tracking-wider text-trace-textSecondary">Correlated Outage Timeline</div>
              <div className="bg-trace-surface border border-trace-border rounded p-5 space-y-5">
                {isError ? (
                  <div className="space-y-5">
                    {/* timeline logs */}
                    <div className="relative border-l border-trace-border pl-4 ml-1 space-y-3">
                      {timelineLogs.map((item, idx) => (
                        <div key={idx} className="relative text-[11px] font-mono leading-tight">
                          <span className={`absolute -left-[20.5px] top-1 w-2 h-2 rounded-sm border bg-[#070707] ${
                            item.type === "error" ? "border-trace-error bg-trace-error" :
                            item.type === "warning" ? "border-trace-warning bg-trace-warning" :
                            "border-trace-border bg-trace-secondary"
                          }`} />
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-trace-textSecondary font-medium">{item.time}</span>
                            <span className={item.type === "error" ? "text-trace-error" : item.type === "warning" ? "text-trace-warning" : "text-trace-textPrimary"}>
                              {item.event}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* diag block */}
                    <div className="border border-trace-error/20 bg-trace-error/5 rounded p-4 font-mono text-xs space-y-2">
                      <div className="text-[8px] font-sans font-bold tracking-wider text-trace-textSecondary border-b border-trace-border/30 pb-2">
                        DIAGNOSTIC SNAPSHOT
                      </div>
                      <div className="text-trace-error font-bold">POST /api/payments</div>
                      <div className="text-trace-textPrimary font-semibold">502 Bad Gateway</div>
                      <p className="text-[10px] text-trace-textSecondary leading-relaxed">
                        Upstream connection reset. Handshake timeout occurred after 15000ms. Rollback recommended.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-10 space-y-3">
                    <CheckCircle className="w-8 h-8 text-trace-success" />
                    <div>
                      <p className="text-xs font-bold text-trace-textPrimary">All Systems Operational</p>
                      <p className="text-[10px] text-trace-textSecondary max-w-xs mx-auto mt-0.5">
                        Trace observer is active. No threshold alerts triggered in the current window.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
