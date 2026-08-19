# Trace --- Design System & Art Direction

## 1. Design Direction

Trace should feel like a **precise developer tool**, not a generic SaaS
marketing page.

The visual language is:

-   Editorial
-   Technical
-   Calm
-   Precise
-   Restrained
-   Product-first
-   Slightly industrial

The design should communicate confidence through typography, spacing,
hierarchy, and product behavior rather than gradients, excessive
effects, or decorative complexity.

## 2. Core Design Principle

> **The product UI is the proof.**

Do not fill the page with claims about how good Trace is. Show the
interface doing something.

The interactive incident timeline and demo workspace are the visual
center of the homepage.

## 3. Visual Identity

### Color Palette

  Token          Value       Usage
  -------------- ----------- -------------------------------------------
  Background     `#F7F7F5`   Main page background
  Surface        `#FFFFFF`   Product panels/cards
  Ink            `#111111`   Primary text
  Muted          `#6B6B67`   Secondary text
  Border         `#DFDFD8`   Dividers and surfaces
  Accent         `#FF5A36`   Trace identity and primary actions
  Success        `#2F7D5B`   Operational state
  Warning        `#D58A24`   Warning state
  Error          `#D64545`   Error state
  Dark surface   `#171717`   High-contrast product panels where needed

### Color Rules

-   Orange is an accent, not a background color.
-   Orange should identify actions, important state changes, and Trace
    branding.
-   Success, warning, and error colors are semantic.
-   Avoid gradients as a primary visual identity.
-   Avoid purple/blue developer-SaaS conventions.
-   Avoid using color as the only method of communicating state.

## 4. Typography

### Primary Typeface

**Space Grotesk**

Use for:

-   Headlines
-   Navigation
-   Section headings
-   Product labels
-   Marketing copy

### Technical Typeface

**IBM Plex Mono**

Use selectively for:

-   HTTP methods
-   API endpoints
-   Status codes
-   Timestamps
-   Metrics
-   Technical metadata
-   Small technical labels

Do not use the mono font for entire paragraphs or large marketing
headings.

## 5. Type Hierarchy

### Hero

Large, confident headline with tight line-height.

Suggested scale:

-   Desktop: approximately `64–80px`
-   Tablet: approximately `52–64px`
-   Mobile: approximately `42–48px`

### Section heading

Approximately:

-   Desktop: `48–64px`
-   Mobile: `36–42px`

### Body

Approximately:

-   Desktop: `17–19px`
-   Mobile: `16–17px`

### Technical labels

Approximately:

-   `11–14px`
-   Mono font
-   Increased letter spacing where appropriate

Exact sizes can be adjusted during implementation based on visual
balance.

## 6. Shape Language

Use:

-   0--12px border radius
-   Thin borders
-   Rectangular product surfaces
-   Subtle corners
-   Occasional asymmetric clipping

Avoid:

-   Everything being `rounded-2xl`
-   Excessive pill-shaped elements
-   Floating glass cards everywhere
-   Large soft blobs
-   Decorative 3D objects

The product should feel engineered rather than ornamental.

## 7. Layout Philosophy

Use an editorial grid.

The page should not feel like:

``` text
Hero
Cards
Cards
Cards
CTA
```

Instead, create visual rhythm through:

-   Large whitespace
-   Strong typography
-   Asymmetric compositions
-   Product UI
-   Timelines
-   Technical metadata
-   Intentional alignment

The hero and product demo should carry the majority of visual weight.

## 8. Navigation

Minimal structure:

``` text
TRACE

Product
How it works
Explore demo

                    Explore demo →
```

Desktop navigation can use a restrained horizontal layout.

Mobile navigation should collapse cleanly without creating a complicated
menu system.

## 9. Hero Design

### Eyebrow

``` text
API OBSERVABILITY
```

Small technical label using IBM Plex Mono.

### Headline

``` text
When your API breaks,
Trace tells you why.
```

### Supporting copy

Keep it short and specific.

### CTA

``` text
Explore the demo →
```

### Product Visual

The dashboard should feel integrated into the hero composition.

It should not look like a generic browser mockup or a pasted screenshot.

The visual should emphasize:

-   API status
-   Latency
-   Incident detection
-   Affected endpoint
-   Timeline

## 10. Incident Story Design

Headline:

**Production doesn't fail all at once.**

Build the section as a chronological sequence.

Example:

``` text
10:41:12
Latency
142ms

↓

10:42:03
Latency
386ms
↑ 172%

↓

10:42:17
Error rate
4.8%

↓

10:42:21
INCIDENT
Payment API
```

Use subtle progressive reveals if motion is appropriate.

Closing statement:

**Trace connects the dots.**

The visual should resemble a diagnostic sequence rather than three
feature cards.

## 11. Product Demo

The demo is the primary interactive surface.

### Header

``` text
TRACE
Demo workspace · simulated data
```

### Tabs

``` text
Overview
Endpoints
Incidents
```

Tabs should have clear active/focus/hover states.

### Overview

Display a concise metric row:

``` text
99.98%
Uptime

142ms
Avg latency

24
Endpoints

8.4k
Requests
```

Include a latency chart.

### Endpoint List

Example:

``` text
GET  /api/users
POST /api/payments
GET  /api/orders
GET  /api/auth
```

Each row should have:

-   HTTP method
-   Endpoint
-   Status
-   Optional latency

Selecting an endpoint should visually update the detail panel.

## 12. Incident Timeline

This is the signature UI component.

Example:

``` text
PAYMENT API

● DEGRADED

14:28  Deployment detected
14:31  Latency begins rising
14:32  Error threshold crossed
14:34  Incident created
14:38  Response time recovering
```

Supporting technical information:

``` text
POST /api/payments
502 Bad Gateway
Possible cause: Upstream timeout
```

This component should receive the most visual attention.

## 13. Incident Simulation

Default:

``` text
● OPERATIONAL

[ Simulate incident ]
```

After interaction:

``` text
● DEGRADED

Latency
142ms → 386ms

Error rate
0.12% → 4.8%

INCIDENT DETECTED
```

Then:

``` text
[ Resolve incident ]
```

The chart and timeline should react to the same state.

The animation should be short, purposeful, and reversible.

## 14. Motion System

### Motion principle

> Motion should explain state, hierarchy, or interaction.

### Use motion for

-   Section reveal
-   Tab transition
-   Endpoint selection
-   Incident activation
-   Incident resolution
-   Chart state change
-   Small hover/focus transitions

### Avoid

-   Constant background animations
-   Infinite graph loops
-   Excessive parallax
-   Cursor-following effects
-   Particle systems
-   Heavy blur transitions
-   Animation on every element

### Reduced motion

Respect:

``` css
@media (prefers-reduced-motion: reduce)
```

Animations should become instant or substantially reduced.

## 15. Chart Design

Prefer custom SVG for the main latency visualization.

Visual elements:

-   Line path
-   Baseline/grid
-   Incident marker
-   Current value
-   Hover/focus point
-   Optional threshold

The chart should communicate the incident rather than function as
decoration.

## 16. Buttons

### Primary

Orange background with dark/white text depending on contrast testing.

Use for:

-   Explore demo
-   Simulate incident
-   Resolve incident

### Secondary

Neutral surface/border treatment.

Avoid making every control look like a primary CTA.

## 17. States

Every interactive component should have:

-   Default
-   Hover
-   Focus
-   Active/selected
-   Disabled where relevant

Status indicators:

-   Operational → success
-   Degraded → warning/error depending on context
-   Incident → error

## 18. Mobile Design

At 390px:

-   Single-column composition
-   Reduced heading scale
-   Product panel becomes a mobile product surface
-   Tabs remain horizontally usable
-   Metrics become a compact grid
-   Endpoint rows remain readable
-   No horizontal overflow
-   Touch targets remain comfortable

Do not simply scale the desktop dashboard down.

## 19. Accessibility Design

Design for:

-   Keyboard users
-   Screen-reader users
-   Reduced-motion users
-   Users with color-vision differences

Requirements:

-   Semantic buttons
-   Visible focus ring
-   Proper heading hierarchy
-   Accessible tab behavior
-   ARIA only where necessary
-   Text labels for important states
-   Charts supplemented with textual values

## 20. Easter Egg

Five clicks on the Trace logo opens:

``` text
TRACE // DEBUG

> checking production...
> no incidents found
> suspiciously quiet.
> nice work.

[ ESC ]
```

Use a subtle terminal/debug visual treatment while maintaining the
overall design system.

## 21. Design Anti-Patterns

Do not use:

-   Purple/blue SaaS gradients
-   Glassmorphism everywhere
-   Huge gradient blobs
-   3D laptop mockups
-   Fake testimonials
-   Fake customer logos
-   Fake metrics presented as real
-   Fake pricing
-   Fake signup
-   Excessive cards
-   Excessive rounded corners
-   Endless scroll animation
-   Copying Linear/Vercel/Stripe
-   Decorative complexity without product purpose

## 22. Final Art Direction

Trace should look like a product designed by someone who understands
developers:

**quiet confidence + technical precision + strong editorial typography +
useful interaction.**

The interface should be more memorable because it is restrained, not
because it contains more effects.
