export function formatLatency(latency) {
  if (typeof latency === "number") {
    return `${latency}ms`;
  }
  return latency;
}

export function formatErrorRate(rate) {
  return rate;
}
