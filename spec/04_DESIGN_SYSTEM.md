# 04_DESIGN_SYSTEM.md

**Design System for Shaas.ai — Visual Tokens + UX Patterns**

---

## What This Document Is

This is the operational bridge between strategy and implementation.

It contains:
- Visual design tokens (colors, typography, spacing, shadows)
- Component patterns and behaviors
- Interaction principles
- Accessibility requirements
- Code examples for common patterns

Use this to build consistent, intentional interfaces that reinforce the core thesis.

---

# Design Principles

Before implementing anything, answer these questions:

- Does this increase understanding?
- Does this feel intentional?
- Does this reward curiosity?
- Would removing this improve clarity?
- Is this timeless?
- Does this strengthen trust?
- Does this help someone think differently?

If any answer is "no," redesign.

---

# Color System

### Primary Palette

```
Name:        Black
Hex:         #000000
Use:         Text, primary hierarchy, strong visual weight
Accessible: AAA contrast on white
```

```
Name:        Silver
Hex:         #C0C0C0
Use:         Dividers, secondary information, relationships
Note:        Hierarchy through value, not hue
```

```
Name:        Purple
Hex:         #9D4EDD
Use:         Interactive states, callouts, thinking highlights
Note:        Accent only — never background
```

```
Name:        White
Hex:         #FFFFFF
Use:         Background, breathing room, default negative space
```

### Secondary Palette (Functional)

```
Success:     #10B981
Warning:     #F59E0B
Error:       #EF4444
Disabled:    #CCCCCC
```

### Usage Rules

1. **Black is primary** — All body text, headlines
2. **Silver is hierarchy** — Secondary information, subtle emphasis
3. **Purple is sparingly applied** — Interactive states, callouts
4. **White is abundance** — Generous spacing
5. **No gradients** — Each color has one definitive hex value
6. **No color cycling** — Same color always means same thing

### Contrast Compliance

- Black on white: 21:1 (AAA)
- Silver on white: 3.5:1 (AA)
- Purple on white: 5.8:1 (AAA)
- All text sizes meet minimum contrast

---

# Typography System

### Typeface Stack

```css
/* Headlines & Display */
font-family: "Playfair Display", Georgia, serif;

/* Body & Reading */
font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

/* Code & Data */
font-family: "JetBrains Mono", monospace;
```

### Scale System

```
Display XL     64px / 1.2   (Hero statements, main thesis)
Display L      48px / 1.3   (Major section titles)
Display M      40px / 1.4   (Prominent headlines)

Heading L      32px / 1.5   (Section headers)
Heading M      24px / 1.6   (Subsection headers)
Heading S      20px / 1.6   (Card titles)

Body Large     18px / 1.7   (Featured text, callouts)
Body Regular   16px / 1.8   (Primary reading text)
Body Small     14px / 1.7   (Metadata, captions)

Label          14px / 1.4   (Button labels)
Caption        12px / 1.5   (Image captions)
Mono           13px / 1.6   (Code blocks)
```

### Weight Usage

```
Serif:
  Regular (400) — Body, reading
  Bold (700)    — Headlines, emphasis

Sans-serif:
  Regular (400) — Body, reading
  Medium (500)  — Button labels, emphasis
  Bold (700)    — Interactive states

Mono:
  Regular (400) — Code, data
```

### Line Height Philosophy

- **Reading text:** 1.7–1.8 (cognitive respect)
- **Headlines:** 1.2–1.4 (tighter is more confident)
- **Code:** 1.6 (readability for technical scanning)

Generous line-height signals confidence. Crowded typography looks rushed.

### Letter Spacing

Default: normal (0)

Increase to 0.5–1px for:
- All-caps labels
- Very large headlines
- Metadata

Decrease line-height and increase letter-spacing creates sophisticated tension.

---

# Spacing System

### Unit Grid

```
Micro:    4px   (internal component spacing)
XS:       8px   (tight local padding)
S:        16px  (standard unit, base spacing)
M:        24px  (comfortable section spacing)
L:        48px  (major visual breaks)
XL:       64px  (chapter-level spacing)
2XL:      96px  (hero section spacing)
```

### Layout Grid

- **Desktop (1200px+):** 12-column, 2–4 columns content (4–6 empty)
- **Tablet (768px–1199px):** 8-column, 1–2 columns content (2–4 empty)
- **Mobile (below 768px):** Single column + generous padding

### Margin Collapse Rules

- **Between sections:** Use padding on container, not margin on elements
- **Within sections:** Use gap property on flex/grid
- **Text spacing:** Always use margin-bottom (not margin-top)

### Container Sizing

```
Max-width: 1200px
Padding: 24px (tablet), 48px (desktop)
Edge spacing maintains breathing room
```

### Philosophy

Space is not "negative." Space is content.

Every empty pixel serves a purpose:
- Breathing room for cognition
- Hierarchy through abundance
- Confidence through restraint

When unsure, add more space.

---

# Shadows & Depth

### Shadow Scale

```
None:       0 0 0 transparent
XS:         0 1px 2px rgba(0,0,0,0.05)
Small:      0 4px 6px rgba(0,0,0,0.1)
Medium:     0 10px 15px rgba(0,0,0,0.1)
Large:      0 20px 25px rgba(0,0,0,0.15)
```

### Usage

- **Cards:** Small shadow (subtle lift)
- **Elevated sections:** Medium shadow
- **Modals:** Large shadow (clear depth hierarchy)
- **Hover states:** Increase shadow by one step

### Philosophy

Shadows create subtle 3D depth without looking "rendered" or artificial.

Never use drop shadows for emphasis. Use color or scale instead.

---

# Transitions & Animation

### Timing System

```
Instant:        0ms         (No animation needed)
Fast:           150ms       (Interaction feedback)
Normal:         300ms       (UI transitions)
Slow:           600ms       (Reveal animations)
Slowest:        1000ms      (Complex choreography)
```

### Easing

```
Interaction:    ease-out    (snappy, immediate feedback)
Reveal:         ease-in-out (natural, unhurried)
Departure:      ease-out    (settling into place)
Complex:        cubic-bezier(0.34, 1.56, 0.64, 1) (custom easing)
```

### Motion Patterns

#### 1. Reveal (Understanding)
```javascript
// When ideas appear or relationships become visible
opacity: 0 → 1
translateY: 8px → 0
duration: 400ms
easing: ease-in-out
trigger: scroll, load, or interaction
```

Purpose: Make invisible thinking visible.

#### 2. Connect (Relationships)
```javascript
// When ideas visibly relate to each other
SVG stroke-dasharray: animate
paths: draw on scroll
duration: 600ms
easing: ease-out
```

Purpose: Show relationships between concepts.

#### 3. Scroll-Choreography (Navigation)
```javascript
// Pinned chapters, progress indicators
responds to: scroll position (real-time)
duration: Native to scroll speed
easing: Linear (user controls pace)
```

Purpose: User has control, motion responds to their behavior.

#### 4. Interaction Feedback (Responsiveness)
```javascript
// Button press, hover, focus
opacity or scale change
duration: 150ms
easing: ease-out
```

Purpose: Immediate feedback that something happened.

### Accessibility with Motion

```javascript
// CRITICAL: Always detect reduced motion
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
  // Remove all scroll choreography
  // Keep only interaction feedback (fade only, 200ms)
  // Respect the user's choice absolutely
}
```

Every animation must have a no-motion fallback.

---

# Component Patterns

### Navigation

**Purpose:** Teach where you are, where you can go, relationships between sections.

**Not:** Generic hamburger menu with no context.

**Behavior:**
- Always visible (mobile: fixed header or drawer)
- Current section highlighted
- Shows section hierarchy
- Quick jump to all major sections
- Scroll changes nothing

### Cards & Sections

**Purpose:** Why this idea matters, how it connects.

**Not:** Pretty containers with no semantic weight.

**Pattern:**
```jsx
<Card>
  <CardHeader>
    <Heading>Main Idea</Heading>
    <Subheading>Why it matters</Subheading>
  </CardHeader>
  <CardBody>
    {content}
  </CardBody>
  <CardRelations>
    Related ideas: X, Y, Z
  </CardRelations>
</Card>
```

**Behavior on Hover:**
- Shadow increases by one step
- Related ideas highlight
- Background stays white (no color shift)

### Visualizations

**Purpose:** System relationships, data patterns, methodology.

**Not:** Charts that look good but don't clarify.

**Pattern:**
```jsx
// Diagram showing relationships
<Diagram>
  <Nodes>System thinking, Product design, AI</Nodes>
  <Connections>Visual lines showing relationships</Connections>
  <Labels>What each connection means</Labels>
</Diagram>
```

**Interaction:**
- Hover reveals connected ideas
- Click expands detail
- Mobile: Tap to expand, swipe to pan

### Expandable Sections

**Purpose:** Reward curiosity without overwhelming.

**Pattern:**
```jsx
<Expandable defaultExpanded={false}>
  <ExpandableHeader>
    Concept Name
    <ChevronIcon />
  </ExpandableHeader>
  <ExpandableContent>
    Deep dive content
  </ExpandableContent>
</Expandable>
```

**Behavior:**
- Smooth expand/collapse (300ms)
- Chevron rotates 180° to indicate state
- Content fades in (no jarring layout shift)

### Related Content Links

**Purpose:** Show connections between ideas.

**Pattern:**
```jsx
<RelatedContent>
  <RelationLabel>Related thinking:</RelationLabel>
  <Links>
    <Link href="/thinking/systems">Systems Thinking</Link>
    <Link href="/work/alpha">Alpha Project</Link>
  </Links>
</RelatedContent>
```

**Behavior:**
- Links get purple underline on hover
- Click scrolls to top, navigates
- Mobile-friendly without breaking flow

---

# Form Patterns

### Input Fields

```jsx
<Input
  label="Your thought"
  placeholder="What's on your mind?"
  required={true}
/>
```

**Styling:**
- Border: 1px solid #C0C0C0
- Focus: 2px solid #9D4EDD
- Padding: 12px 16px
- Font: body regular
- No background color (transparent)

### Buttons

**Primary CTA (Call-To-Action):**
```jsx
<Button variant="primary">Continue Thinking</Button>
```

Styles:
```css
background: #000000;
color: #FFFFFF;
padding: 12px 24px;
border-radius: 2px;
font-weight: 500;

&:hover {
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}

&:active {
  transform: translateY(0);
}

&:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

**Secondary Button:**
```css
background: transparent;
border: 1px solid #000000;
color: #000000;

&:hover {
  background: #F5F5F5;
}
```

**Philosophy:**
- Buttons should never appear multiple times on same screen
- Prefer clear CTAs over secondary options
- Text should describe action, not be generic ("Continue Thinking" not "Submit")

---

# Responsive Design

### Breakpoints

```
Mobile:   320px–767px
Tablet:   768px–1199px
Desktop:  1200px+
```

### Mobile-First Approach

```css
/* Mobile default */
.container {
  grid-template-columns: 1fr;
  padding: 16px;
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    padding: 24px;
  }
}

/* Desktop and up */
@media (min-width: 1200px) {
  .container {
    grid-template-columns: 1fr 1fr;
    padding: 48px;
  }
}
```

### Scaling Typography

```css
/* Mobile */
.heading {
  font-size: 28px;
  line-height: 1.4;
}

/* Tablet */
@media (min-width: 768px) {
  .heading {
    font-size: 36px;
  }
}

/* Desktop */
@media (min-width: 1200px) {
  .heading {
    font-size: 48px;
  }
}
```

---

# Accessibility

### Keyboard Navigation

Every interactive element must be reachable via Tab key.

Focus indicators must be visible:
```css
&:focus-visible {
  outline: 2px solid #9D4EDD;
  outline-offset: 2px;
}
```

### ARIA Labels

```jsx
<button aria-label="Expand thinking section">
  <ChevronIcon />
</button>

<nav aria-label="Main navigation">
  {/* navigation items */}
</nav>

<article aria-label="Case study: Alpha">
  {/* content */}
</article>
```

### Semantic HTML

```jsx
// Good
<nav>
  <a href="/thinking">Thinking</a>
</nav>

// Bad
<div className="nav">
  <span onClick={() => navigate("/thinking")}>Thinking</span>
</div>
```

### Color Contrast

- All text: AAA minimum (7:1 for normal, 4.5:1 for large)
- Interactive elements: Understandable without color alone
- No red/green dependencies (colorblind-safe)

### Reduced Motion

```javascript
// Respect user preference
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const animationDuration = prefersReducedMotion ? 0 : 600;
const shouldAnimate = !prefersReducedMotion;
```

---

# Design Tokens (Tailwind Config)

Reference your `tailwind.config.ts` with these tokens:

```typescript
colors: {
  'primary': '#000000',
  'secondary': '#C0C0C0',
  'accent': '#9D4EDD',
  'bg': '#FFFFFF',
  'text-primary': '#000000',
  'text-secondary': '#666666',
  'border': '#E0E0E0',
  'success': '#10B981',
  'warning': '#F59E0B',
  'error': '#EF4444',
  'disabled': '#CCCCCC',
}

spacing: {
  '1': '4px',
  '2': '8px',
  '4': '16px',
  '6': '24px',
  '8': '32px',
  '12': '48px',
  '16': '64px',
  '24': '96px',
}

fontSize: {
  'xs': '12px',
  'sm': '14px',
  'base': '16px',
  'lg': '18px',
  'xl': '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
}

transitionDuration: {
  'fast': '150ms',
  'normal': '300ms',
  'slow': '600ms',
  'slowest': '1000ms',
}

lineHeight: {
  'reading': '1.8',
  'tight': '1.2',
}
```

---

# Common Patterns to Implement

1. **Typography Wrapper** — Applies font scaling + line-height automatically
2. **Space Box** — Padding utility wrapper respecting grid
3. **Scroll Reveal** — Fade in on scroll trigger
4. **Expandable Section** — Accordion with animation
5. **Hover Card** — Lift + shadow on hover
6. **Related Links** — Cross-linking with relationship labels
7. **Motion Detector** — Checks reduced-motion preference
8. **Responsive Grid** — Automatically adjusts columns per breakpoint

---

# Final Checklist Before Building

- [ ] Does this component teach something?
- [ ] Does it respect accessibility (keyboard, screen readers, reduced-motion)?
- [ ] Does it use design tokens (no hardcoded values)?
- [ ] Does it follow spacing system?
- [ ] Does it follow typography scale?
- [ ] Does motion have purpose?
- [ ] Is it intentional?
- [ ] Would removing it improve clarity?

If any answer is "no," redesign before implementing.

---

## Next: Build the Foundation

With this design system locked in, we're ready to build:

1. Root layout with typography system
2. Navigation component
3. Design system provider (Tailwind + animations)
4. Section headers and content patterns
5. Homepage

Ready to create the GitHub repo?
