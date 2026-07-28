# 03_REPO_STRUCTURE.md

**GitHub Repository Setup for shaas.ai**

---

## Repository Name & Config

```
Repository: shaas-ai
Visibility: Public
License: MIT (or your preference)
Description: Making invisible thinking visible — exploring how AI amplifies human capability
```

---

## Folder Structure

```
shaas-ai/
├── .github/
│   ├── workflows/
│   │   └── deploy.yml          # Vercel deployment config
│   └── CONTRIBUTING.md
│
├── app/                         # Next.js 15 App Router
│   ├── layout.tsx              # Root layout (typography, colors, metadata)
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── layout-grid.css         # Spacing & grid utilities
│   ├── animations.css          # Keyframes (GSAP will layer over)
│   │
│   ├── (sections)/             # Main content areas
│   │   ├── about/
│   │   │   └── page.tsx        # About/how thinking works
│   │   ├── systems/
│   │   │   └── page.tsx        # Systems & methodologies
│   │   ├── projects/
│   │   │   └── page.tsx        # Case studies (reasoning visible)
│   │   ├── writing/
│   │   │   └── page.tsx        # Essays & research
│   │   ├── work-together/
│   │   │   └── page.tsx        # How to collaborate
│   │   └── navigation/
│   │       └── layout.tsx      # Navigation wrapper
│   │
│   └── api/                    # (Optional) Backend endpoints
│       └── contact.ts          # Contact form handling
│
├── components/                  # Reusable UI components
│   ├── layout/
│   │   ├── Navigation.tsx       # Main nav + context
│   │   ├── Footer.tsx
│   │   └── SectionHeader.tsx    # Reusable section intro
│   │
│   ├── cards/
│   │   ├── ProjectCard.tsx      # Case study preview
│   │   ├── IdeaCard.tsx         # Expandable idea cards
│   │   └── ConceptCard.tsx      # System/methodology card
│   │
│   ├── visualizations/
│   │   ├── SystemDiagram.tsx    # SVG-based system visualization
│   │   ├── MethodologyFlow.tsx   # Interactive flow diagram
│   │   ├── ConceptMap.tsx        # Three.js/R3F concept network
│   │   └── ProgressIndicator.tsx # Scroll progress
│   │
│   ├── interactions/
│   │   ├── ScrollReveal.tsx      # Fade-in on scroll wrapper
│   │   ├── ExpandableSection.tsx # Accordion pattern
│   │   ├── RelationshipLine.tsx   # SVG line animator
│   │   └── InteractiveNode.tsx    # Draggable/hoverable nodes
│   │
│   ├── typography/
│   │   ├── Headline.tsx         # Display typography
│   │   ├── Subheading.tsx       # Section headers
│   │   ├── BodyText.tsx         # Paragraph wrapper with leading
│   │   └── Caption.tsx          # Metadata + captions
│   │
│   └── utilities/
│       ├── AnimationWrapper.tsx  # GSAP animation handler
│       ├── MotionDetector.tsx    # Reduced-motion responder
│       └── SpaceBox.tsx         # Padding utility wrapper
│
├── hooks/                       # Custom React hooks
│   ├── useScrollReveal.ts       # Scroll-triggered animations
│   ├── useReducedMotion.ts      # Accessibility check
│   ├── useIntersection.ts       # Intersection Observer wrapper
│   └── useScrollProgress.ts     # Scroll position tracking
│
├── lib/                         # Utilities & helpers
│   ├── animations.ts            # GSAP config + presets
│   ├── metadata.ts              # SEO + OpenGraph tags
│   ├── constants.ts             # Site config, routes, etc.
│   ├── types.ts                 # TypeScript interfaces
│   └── classnames.ts            # CN utility
│
├── public/                      # Static assets
│   ├── fonts/                   # Custom fonts (Playfair Display, etc.)
│   ├── icons/                   # SVG icons
│   ├── images/                  # Optimized images
│   └── og/                      # Open Graph images
│
├── styles/                      # Global style configuration
│   ├── globals.css             # Reset + base styles
│   ├── tokens.css              # Design system tokens
│   ├── typography.css          # Font families, sizes, scales
│   ├── spacing.css             # Margin & padding utilities
│   ├── colors.css              # Color palette
│   └── animations.css          # @keyframes (Tailwind can't do scroll)
│
├── content/                     # Markdown/JSON content
│   ├── projects/               # Case studies (frontmatter + MDX)
│   │   ├── project-1.mdx
│   │   └── project-2.mdx
│   ├── articles/               # Essays & long-form
│   │   └── article-1.mdx
│   └── metadata.json           # Site content config
│
├── .env.example                # Example environment variables
├── .gitignore
├── tailwind.config.ts          # Tailwind + custom tokens
├── next.config.ts              # Next.js config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
├── README.md                   # Project overview
├── ARCHITECTURE.md             # Technical architecture doc
├── DESIGN_SYSTEM.md            # Component & token documentation
│
└── BRAND_FRAMEWORK.md          # (This file — your brand bible)
```

---

## Key Files to Create First

### 1. `package.json` Dependencies

```json
{
  "name": "shaas-ai",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "typescript": "^5.0.0",
    "@types/react": "^19.0.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "gsap": "^3.12.0",
    "lenis": "^1.0.0",
    "three": "^r157.0.0",
    "@react-three/fiber": "^8.14.0",
    "@react-three/drei": "^9.80.0",
    "framer-motion": "^10.16.0",
    "clsx": "^2.0.0"
  },
  "devDependencies": {
    "eslint": "^8.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```

### 2. `tailwind.config.ts` (Design Tokens)

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#000000',
        'secondary': '#C0C0C0',
        'accent': '#9D4EDD',
        'bg': '#FFFFFF',
      },
      fontFamily: {
        'display': ['Playfair Display', 'Georgia', 'serif'],
        'heading': ['Playfair Display', 'Georgia', 'serif'],
        'body': ['Inter', '-apple-system', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': '12px',
        'sm': '14px',
        'base': '16px',
        'lg': '18px',
        'xl': '24px',
        '2xl': '32px',
        '3xl': '48px',
        '4xl': '64px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '6': '24px',
        '8': '32px',
        '12': '48px',
        '16': '64px',
        '24': '96px',
      },
      transitionDuration: {
        'fast': '150ms',
        'base': '300ms',
        'slow': '600ms',
        'slowest': '1000ms',
      },
      lineHeight: {
        'reading': '1.8',
        'tight': '1.2',
      },
    },
  },
  plugins: [],
}
export default config
```

### 3. `README.md`

```markdown
# Shaas.ai

Making invisible thinking visible.

This is the public interface for how one person thinks—demonstrating how AI amplifies human capability.

## What This Is

Not a portfolio. Not a landing page. A transparent window into systems thinking, decision-making, and the relationship between humans and AI.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Animation:** GSAP + ScrollTrigger, Lenis
- **3D:** React Three Fiber (for system visualizations)
- **Type Safety:** TypeScript
- **Deployment:** Vercel

## Getting Started

```bash
git clone https://github.com/[username]/shaas-ai.git
cd shaas-ai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Project Structure

See `ARCHITECTURE.md` for detailed folder & component organization.

See `DESIGN_SYSTEM.md` for component library and token usage.

See `BRAND_FRAMEWORK.md` for brand strategy and guiding principles.

## Development

### Adding Content
- Projects → `content/projects/`
- Articles → `content/articles/`
- Update metadata in `content/metadata.json`

### Building Components
Components should:
1. Teach something
2. Respect accessibility (keyboard nav, screen readers, reduced-motion)
3. Use design tokens (no hardcoded values)
4. Follow the spacing + typography system

### Motion & Animation
All animations should:
1. Have semantic meaning (not decoration)
2. Respect `prefers-reduced-motion`
3. Use GSAP for complex choreography
4. Use CSS/Tailwind for simple transitions

## Deployment

Automatic on push to `main` via GitHub Actions → Vercel.

Manual deploy: `vercel deploy`

## License

MIT

---

**Status:** Early development (redesigning thinking interface)
```

---

## Setup Steps

### Step 1: Initialize Repo
```bash
mkdir shaas-ai
cd shaas-ai
git init
```

### Step 2: Create on GitHub
1. Create new repo at github.com: `shaas-ai`
2. Clone locally: `git clone https://github.com/[you]/shaas-ai.git`

### Step 3: Add Files
1. Copy the folder structure above
2. Add `package.json`, `tailwind.config.ts`, `next.config.ts`, `tsconfig.json`
3. Create `.gitignore`:
```
node_modules/
.next/
.env.local
.DS_Store
dist/
```

### Step 4: Install & Run
```bash
npm install
npm run dev
```

### Step 5: Push to GitHub
```bash
git add .
git commit -m "Initial commit: brand framework and repo structure"
git push origin main
```

---

## What Happens Next

Once the repo is created and pushed:

1. **I'll review it** to understand your setup
2. **We'll build the foundation:**
   - Root layout with typography system
   - Navigation component
   - Section header template
   - Basic homepage with thesis statement
3. **Then expand section by section:**
   - About (how thinking works)
   - Systems (visualizations)
   - Projects (case studies with reasoning visible)
   - Writing (essays)
   - Work together (collaboration info)

Each section will be built to reinforce the central thesis.

---

## Ready?

1. Set up the repo using the structure above
2. Push to GitHub
3. Share the link
4. I'll start building the foundation
