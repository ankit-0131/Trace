export const endpoints = [
  {
    id: "users",
    method: "GET",
    path: "/api/users",
    operationalLatency: 102,
    degradedLatency: 115,
    operationalErrorRate: "0.04%",
    degradedErrorRate: "0.08%",
    requests: "2.1k",
    status: "operational",
    description: "Fetches user profile information, preferences, and session data.",
  },
  {
    id: "payments",
    method: "POST",
    path: "/api/payments",
    operationalLatency: 142,
    degradedLatency: 386,
    operationalErrorRate: "0.12%",
    degradedErrorRate: "4.8%",
    requests: "8.4k",
    status: "operational",
    description: "Processes credit card transaction charges and gateway sync.",
  },
  {
    id: "orders",
    method: "GET",
    path: "/api/orders",
    operationalLatency: 84,
    degradedLatency: 210, // affected slightly by payment latency pool
    operationalErrorRate: "0.01%",
    degradedErrorRate: "0.75%",
    requests: "5.2k",
    status: "operational",
    description: "Lists active and historical client purchase invoices.",
  },
  {
    id: "auth",
    method: "GET",
    path: "/api/auth",
    operationalLatency: 61,
    degradedLatency: 65,
    operationalErrorRate: "0.00%",
    degradedErrorRate: "0.00%",
    requests: "12.8k",
    status: "operational",
    description: "Verifies client JSON Web Tokens and user authorization scopes.",
  },
];

export const operationalMetrics = {
  uptime: "99.98%",
  avgLatency: "142ms",
  endpointsCount: 24,
  requestsVolume: "8.4k",
  healthScore: 100,
};

export const degradedMetrics = {
  uptime: "98.15%",
  avgLatency: "386ms",
  endpointsCount: 24,
  requestsVolume: "8.4k",
  healthScore: 72,
};

export const timelineEvents = [
  { time: "14:28", event: "Deployment detected", type: "system" },
  { time: "14:31", event: "Latency begins rising on POST /api/payments", type: "warning" },
  { time: "14:32", event: "Error threshold crossed (4.8% error rate)", type: "error" },
  { time: "14:34", event: "Incident created (502 Bad Gateway)", type: "error" },
  { time: "14:38", event: "Response time recovering", type: "system" },
];
