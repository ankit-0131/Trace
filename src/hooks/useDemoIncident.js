import { useState, useCallback, useMemo } from "react";
import {
  endpoints,
  operationalMetrics,
  degradedMetrics,
  timelineEvents,
} from "../data/demoData";

export default function useDemoIncident() {
  const [incidentActive, setIncidentActive] = useState(false);

  const simulateIncident = useCallback(() => {
    setIncidentActive(true);
  }, []);

  const resolveIncident = useCallback(() => {
    setIncidentActive(false);
  }, []);

  const metrics = useMemo(() => {
    return incidentActive ? degradedMetrics : operationalMetrics;
  }, [incidentActive]);

  const endpointsData = useMemo(() => {
    return endpoints.map((ep) => {
      if (incidentActive) {
        if (ep.id === "payments") {
          return {
            ...ep,
            status: "degraded",
            latency: ep.degradedLatency,
            errorRate: ep.degradedErrorRate,
          };
        } else if (ep.id === "orders") {
          return {
            ...ep,
            status: "operational",
            latency: ep.degradedLatency, // slightly slower due to payment timeout
            errorRate: ep.degradedErrorRate,
          };
        }
      }
      return {
        ...ep,
        status: "operational",
        latency: ep.operationalLatency,
        errorRate: ep.operationalErrorRate,
      };
    });
  }, [incidentActive]);

  const timeline = useMemo(() => {
    return incidentActive ? timelineEvents : [];
  }, [incidentActive]);

  return {
    incidentActive,
    simulateIncident,
    resolveIncident,
    metrics,
    endpointsData,
    timeline,
  };
}
