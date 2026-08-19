# Trace — API observability without the noise

Trace is an interactive conceptual developer dashboard showing API telemetry logs. It provides a visual, state-driven model to help engineers understand cascades in production failures.

## Features

- **Integrated Hero Observability Board:** Establishes the technical, editorial design system of Trace immediately without generic screenshot templates.
- ** chronological Failure Timeline:** Simulates baseline latency spikes cascading into gateway resets and critical outages.
- **Interactive Trace Workspace:** Contains operational overview dashboard metrics, dynamic endpoint telemetry cards, and active incident response systems.
- **State-driven Latency Graph:** Renders real-time latency thresholds and warning states on dynamic SVG paths.
- **Diagnostic Timeline Correlator:** Maps correlated timestamps, endpoints, status codes, and potential upstream failures in a singular trace panel.
- **Debug Easter Egg Terminal:** Dimissable interactive debug dashboard, accessed by clicking the TRACE logo 5 times.
- **Keyboard Navigation & ARIA Accessibility:** Full focus-ring support, keyboard arrow controls on tab lists, and standard screen-reader context readouts.

## Tech Stack

- **Framework:** React 19 (Component modularity)
- **Vite:** High performance bundler & HMR environment
- **Tailwind CSS v3:** Custom theme utility variables and responsive grids
- **Framer Motion:** Reversible transition states for cards and alerts
- **Lucide React:** Editorial interface iconography
- **Custom SVG:** Latency curve visualization

## Local Setup

1. Clone or navigate to the repository directory.
2. Install packages:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
