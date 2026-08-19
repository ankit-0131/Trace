# Trace --- Technical Stack & Implementation Plan

## 1. Technical Objective

Build Trace as a frontend-only React application that demonstrates
strong component architecture, state management, responsive engineering,
accessibility, animation, and visual polish.

The implementation should be intentionally simple.

The assignment is evaluating frontend/product execution, so
infrastructure that does not improve the homepage is unnecessary.

## 2. Final Stack

  Layer            Technology               Purpose
  ---------------- ------------------------ ----------------------------------
  Framework        React                    UI and component architecture
  Build tool       Vite                     Fast development/build workflow
  Language         JavaScript               Application logic
  Styling          Tailwind CSS             Utility-based responsive styling
  Animation        Framer Motion            Purposeful UI transitions
  Icons            Lucide React             Consistent interface icons
  Charts           SVG                      Custom latency visualization
  State            React useState/useMemo   Local interactive state
  Backend          None                     Not required
  Database         None                     Not required
  Authentication   None                     Not required
  Deployment       Vercel                   Static frontend deployment

## 3. Why This Stack

### React

React matches the project's interaction model.

The demo contains local UI state such as:

-   Active tab
-   Selected endpoint
-   Incident state
-   Selected incident
-   Easter egg visibility

Component-based architecture also makes the product demo easier to
reason about and maintain.

### Vite

Vite provides a fast development environment and a small production
build without introducing unnecessary application infrastructure.

### JavaScript

JavaScript is sufficient for this scope and matches the intended
frontend workflow.

### Tailwind CSS

Tailwind allows rapid iteration over:

-   spacing
-   typography
-   responsive layouts
-   borders
-   states
-   design tokens

It is useful under the assignment's time constraint.

### Framer Motion

Use Framer Motion only where motion communicates:

-   state changes
-   section hierarchy
-   product transitions
-   incident activation/resolution

Do not use it for decorative motion everywhere.

### Lucide React

Use Lucide for small interface icons rather than introducing multiple
icon libraries.

### SVG

Use SVG for the primary latency chart because the chart is intentionally
simple and needs custom control over:

-   line path
-   incident marker
-   transitions
-   hover state
-   responsive scaling

A chart library is unnecessary unless the visualization becomes
substantially more complex.

## 4. Project Structure

``` text
trace/
├── public/
│   ├── favicon.svg
│   └── og-image.png
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── hero/
│   │   │   ├── Hero.jsx
│   │   │   └── HeroDashboard.jsx
│   │   │
│   │   ├── incident/
│   │   │   └── IncidentStory.jsx
│   │   │
│   │   ├── demo/
│   │   │   ├── ProductDemo.jsx
│   │   │   ├── DemoTabs.jsx
│   │   │   ├── Overview.jsx
│   │   │   ├── Endpoints.jsx
│   │   │   ├── Incidents.jsx
│   │   │   ├── IncidentTimeline.jsx
│   │   │   ├── EndpointDetail.jsx
│   │   │   └── LatencyChart.jsx
│   │   │
│   │   └── sections/
│   │       ├── HowItWorks.jsx
│   │       └── FinalCTA.jsx
│   │
│   ├── data/
│   │   └── demoData.js
│   │
│   ├── hooks/
│   │   └── useDemoIncident.js
│   │
│   ├── utils/
│   │   └── formatMetrics.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── README.md
└── DECISIONS.md
```

## 5. Component Responsibilities

### App.jsx

Responsible for:

-   Page composition
-   Section order
-   Global page-level state only if required

Do not place the entire application logic here.

### Navbar.jsx

Responsible for:

-   Logo
-   Navigation
-   Demo CTA
-   Mobile navigation if required

### Hero.jsx

Responsible for:

-   Hero copy
-   CTA
-   Hero layout

### HeroDashboard.jsx

Responsible for:

-   Compact incident visualization
-   Hero-specific product state
-   Visual product proof

### IncidentStory.jsx

Responsible for:

-   Production failure timeline
-   Timeline animation
-   Incident storytelling

### ProductDemo.jsx

Responsible for:

-   Demo workspace container
-   Shared demo state
-   Tab switching
-   Endpoint selection
-   Incident simulation

### DemoTabs.jsx

Responsible for:

-   Overview/Endpoints/Incidents navigation
-   Active state
-   Keyboard interaction

### Overview.jsx

Responsible for:

-   Product metrics
-   Latency chart
-   Health state

### Endpoints.jsx

Responsible for:

-   Endpoint list
-   Endpoint selection

### EndpointDetail.jsx

Responsible for:

-   Selected endpoint information
-   Status
-   Latency
-   Request/error data
-   View incident action

### Incidents.jsx

Responsible for:

-   Incident list
-   Incident status
-   Selected incident

### IncidentTimeline.jsx

Responsible for:

-   Timeline events
-   Technical incident details
-   State-driven rendering

### LatencyChart.jsx

Responsible for:

-   SVG chart
-   Data visualization
-   Incident marker
-   Animation
-   Responsive scaling

### HowItWorks.jsx

Responsible for:

-   Connect
-   Monitor
-   Understand

### FinalCTA.jsx

Responsible for:

-   Final product statement
-   Scroll-to-demo action

## 6. Data Model

Create `src/data/demoData.js`.

Example structure:

``` js
export const endpoints = [
  {
    id: "users",
    method: "GET",
    path: "/api/users",
    status: "operational",
    latency: 102,
    requests: "2.1k",
    errorRate: "0.04%",
  },
  {
    id: "payments",
    method: "POST",
    path: "/api/payments",
    status: "operational",
    latency: 142,
    requests: "8.4k",
    errorRate: "0.12%",
  },
];
```

Keep data static and deterministic.

The application does not need an API.

## 7. Incident State

Use a simple local state model.

Conceptually:

``` text
incidentActive
    |
    ├── false
    │     └── Operational state
    |
    └── true
          └── Degraded state
```

When `incidentActive` changes:

-   Metrics change
-   Endpoint status changes
-   Chart changes
-   Timeline becomes visible
-   Incident details update

This creates a single source of truth for the demo interaction.

## 8. React State

Use `useState` for local interaction.

Example conceptual state:

``` js
const [activeTab, setActiveTab] = useState("overview");
const [selectedEndpoint, setSelectedEndpoint] = useState(null);
const [incidentActive, setIncidentActive] = useState(false);
const [debugOpen, setDebugOpen] = useState(false);
```

Use `useMemo` only where derived data actually benefits from
memoization.

Do not introduce Redux or Zustand.

The state scope is small enough that global state management would add
complexity without value.

## 9. Custom Hook

`useDemoIncident.js` can centralize incident transitions.

Responsibilities:

-   Activate incident
-   Resolve incident
-   Expose current status
-   Expose current metric values
-   Expose current timeline

Conceptually:

``` js
const {
  incidentActive,
  simulateIncident,
  resolveIncident,
  metrics,
  timeline,
} = useDemoIncident();
```

Keep the hook simple enough to explain line-by-line during the
interview.

## 10. Animation Architecture

Use Framer Motion for:

-   Tab content transitions
-   Endpoint panel transitions
-   Incident activation
-   Incident resolution
-   Timeline reveals
-   Hero/product entrance

Do not create a global animation system.

Each component should own the animation related to its interaction.

## 11. Reduced Motion

Implement reduced-motion support.

At the CSS level:

``` css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
  }
}
```

Framer Motion transitions should also respect reduced-motion preferences
where appropriate.

## 12. Chart Implementation

Use SVG.

Required elements:

``` text
SVG
├── grid/baseline
├── latency path
├── incident marker
├── current value
└── optional hover point
```

The chart receives data based on incident state.

Example:

``` text
Normal:
142 → 148 → 139 → 144

Incident:
142 → 151 → 218 → 386
```

The chart should communicate the transition visually while also exposing
numeric values in text.

## 13. Styling Architecture

Use Tailwind for:

-   layout
-   spacing
-   typography
-   responsive behavior
-   borders
-   state styling

Use `index.css` for:

-   font declarations
-   global styles
-   CSS variables/design tokens
-   reduced-motion behavior
-   small global utility rules

Avoid writing large custom CSS files unless Tailwind becomes unsuitable
for a specific component.

## 14. Design Tokens

Define CSS variables where useful:

``` css
:root {
  --trace-bg: #F7F7F5;
  --trace-surface: #FFFFFF;
  --trace-ink: #111111;
  --trace-muted: #6B6B67;
  --trace-border: #DFDFD8;
  --trace-accent: #FF5A36;
  --trace-success: #2F7D5B;
  --trace-warning: #D58A24;
  --trace-error: #D64545;
  --trace-dark: #171717;
}
```

Tailwind utilities can then consume these values as needed.

## 15. Responsive Strategy

Use mobile-first CSS.

Breakpoints should be chosen around layout requirements rather than
device-name assumptions.

### Mobile

Primary target:

**390px**

Requirements:

-   Single column
-   No horizontal overflow
-   Compact metrics
-   Usable tabs
-   Touch-friendly buttons
-   Readable endpoint list
-   Product demo remains interactive

### Tablet

Target around:

**768--1024px**

Requirements:

-   Compressed spacing
-   Flexible product layout
-   Avoid overly narrow columns

### Desktop

Primary target:

**1440px**

Requirements:

-   Full hero composition
-   Large typography
-   Product UI prominence
-   Generous whitespace

## 16. Accessibility Implementation

### Buttons

Use actual:

``` html
<button>
```

for interactive controls.

### Tabs

Implement keyboard-accessible tab behavior where appropriate.

### Focus

Provide a visible focus style.

### Icons

Decorative icons should be hidden from assistive technology when
appropriate.

### Status

Do not communicate operational/degraded states through color alone.

Use:

-   Text
-   Icon
-   Status label

### Chart

Show key numeric values outside the SVG.

## 17. SEO Implementation

Update `index.html` with:

-   Title
-   Description
-   Viewport
-   Open Graph metadata
-   Favicon

Title:

``` text
Trace — API observability without the noise
```

Description:

``` text
Monitor API health, understand incidents, and see what changed before your users do.
```

## 18. Performance Strategy

Priorities:

1.  Keep dependencies minimal.
2.  Avoid unnecessary animation.
3.  Avoid continuously running JavaScript loops.
4.  Avoid large images.
5.  Keep components reasonably isolated.
6.  Use SVG instead of heavy chart libraries.
7.  Test production build.
8.  Test on mobile.

Do not optimize prematurely.

First make the experience correct, then measure and fix actual issues.

## 19. Testing Checklist

### Functional

-   [ ] Navigation links work.
-   [ ] Explore demo scrolls to the demo.
-   [ ] Tabs switch.
-   [ ] Endpoint selection works.
-   [ ] Endpoint details update.
-   [ ] Simulate incident works.
-   [ ] Metrics update.
-   [ ] Chart updates.
-   [ ] Incident timeline appears.
-   [ ] Resolve incident works.
-   [ ] Easter egg works.
-   [ ] Escape closes debug overlay.

### Responsive

-   [ ] 390px
-   [ ] 768px
-   [ ] 1024px
-   [ ] 1440px
-   [ ] No horizontal overflow.

### Accessibility

-   [ ] Keyboard navigation.
-   [ ] Visible focus.
-   [ ] Buttons are semantic.
-   [ ] Tabs are accessible.
-   [ ] Status isn't color-only.
-   [ ] Reduced motion works.

### Visual

-   [ ] Typography hierarchy is consistent.
-   [ ] Spacing is consistent.
-   [ ] Orange accent is restrained.
-   [ ] Product UI is visually dominant.
-   [ ] No accidental template-like card repetition.

## 20. Deployment

Recommended deployment:

**Vercel**

Process:

1.  Push repository to GitHub.
2.  Import repository into Vercel.
3.  Build command: `npm run build`
4.  Output directory: Vite's `dist`
5.  Deploy.
6.  Test the production URL on desktop and mobile.

## 21. Repository Quality

Repository should contain:

``` text
README.md
DECISIONS.md
```

README should include:

-   Product overview
-   Features
-   Tech stack
-   Local setup
-   Deployment
-   Demo URL

Do not write an excessively long README.

## 22. AI Usage

AI tools are allowed by the assignment, but every implementation
decision must remain explainable.

AI may be used for:

-   Brainstorming
-   Copy alternatives
-   Debugging assistance
-   API/documentation lookup
-   Refactoring suggestions
-   Accessibility review
-   Code review

Personally verify:

-   Component behavior
-   State transitions
-   Responsive behavior
-   Accessibility
-   Animation behavior
-   Dependencies
-   Production build
-   Final visual output

Do not submit generated code that cannot be explained line-by-line.

## 23. Engineering Principles

### Principle 1

**Build only what the assignment needs.**

### Principle 2

**Prefer local state over global state when the problem is local.**

### Principle 3

**Use motion to explain interaction.**

### Principle 4

**Use the product UI as proof instead of unsupported marketing claims.**

### Principle 5

**Optimize for clarity before complexity.**

### Principle 6

**Make mobile a deliberate layout, not a compressed desktop.**

## 24. Definition of Done

The technical implementation is finished when:

-   React/Vite application builds successfully.
-   All planned sections are implemented.
-   Product demo is fully interactive.
-   Incident simulation works.
-   Responsive layouts work at 390px and 1440px.
-   Accessibility requirements are implemented.
-   Reduced-motion behavior is supported.
-   Metadata and favicon are present.
-   No unnecessary dependencies remain.
-   Production build passes.
-   GitHub repository is clean.
-   Live deployment works.
-   DECISIONS.md is ready for submission.
