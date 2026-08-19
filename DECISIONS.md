# Architecture & Interaction Decisions — Trace Cinematic Rebuild

This document outlines the engineering and product decisions made during the rebuilding of the Trace homepage.

## 1. Visual & Editorial Layout Decisions
* **Dark Technical Palette:** We transitioned the application to an immersive dark design system (background `#070707`, secondary `#0D0D0D`, surfaces `#111111`/`#171717`) with an orange (`#FF5A36`) signature accent.
* **Typographic Hierarchy:** We utilized `Space Grotesk` for editorial headings and display elements to create visual weight, and `IBM Plex Mono` for raw data readouts, logs, endpoints, and timestamps to emphasize tool authenticity.

## 2. Scroll Animation & Continuity Strategy
* **Coordinated Hero Layers:** The hero is split into four distinct layers (Product Frame, Parallax Background grid, metrics cards, and progressive dashboard internals) which animate in sync using custom spring parameters.
* **Sticky Narrative Viewport (`IncidentStory`):** The viewport is locked vertically using `position: sticky` on a `400vh` scroll track. 
* **Normalized Scroll Hook:** We implemented a unified `useScrollProgress` hook returning a spring-smoothed Framer Motion value. Using a single coordinate mapping prevents separate components from creating competing listeners and causing page frame drops.

## 3. Data-Driven Incident State Engine
* **Incident Stages Configuration:** Rather than hardcoding separate screens, we separated data from visual representation. `incidentStages.js` maps raw metrics and timeline logs directly to normalized scroll intervals `[0.0, 1.0]`. 
* **State Cascades:** When the calculated stage updates on scroll, it propagates state values to the reusable `TraceDashboard`, updating latency, error rates, and warning alerts in real-time.

## 4. telemetries & SVG Path Morphing
* **Lightweight SVGs:** Instead of using heavy charting packages, we custom-plotted SVG coordinates with `<motion.path>` to compute bezier curves on coordinate changes.
* **Warning States:** Anomaly threshold lines, glowing highlight indicators, and warn/error fills morph and fade in based on current latency.

## 5. Mobile & Accessibility Engineering
* **Mobile Transform Reductions:** Under `390px` viewports, complex 3D perspectives (`rotateX`, `rotateY`) are disabled, collapsing into simpler translations (`translateY`, `scale`) to avoid screen bounding collision.
* **Reduced Motion:** If a user’s system specifies `prefers-reduced-motion: reduce`, the Framer Motion `useReducedMotion` hook disables all rotation/translation values, rendering immediate visual updates instead.
* **Semantic Interactions:** Tab controls utilize semantic buttons with logical tab focus ordering, visible state outlines, and standard keyboard event mappings.
