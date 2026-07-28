# Visual Prototype — Build Status

**Draft:** Composition 01
**File:** `prototype/index.html` — one file, no build step, no dependencies.
**To open:** double-click it. That's the whole process.

---

## Design direction

**Concept:** an archive of one mind. Ideas are catalogued specimens — plate references,
wall labels, marginalia — not blog cards. The vernacular is exhibition catalogue and
scholarly edition, not SaaS landing page.

**Palette (your locked black/silver/purple, inverted):**

| Token | Value | Role |
|---|---|---|
| `--ink` | `#08080A` | ground |
| `--silver` | `#C0C0C0` | **primary text** — not white |
| `--chalk` | `#F4F4F6` | headlines |
| `--silver-dim` | `#75757E` | secondary |
| `--violet` | `#9D4EDD` | accent, spent in two places only |

The deliberate move: body text is **silver, not white**. Metallic and quiet — instrument
panel rather than blog. White would have made it generic.

**Type:** Playfair Display at 8.4vw with −0.034em tracking; italic reserved for emotional
beats. JetBrains Mono carries every label and catalog reference — this is what makes it
read as *archive*. Inter only for sustained reading.

**Structural device:** a marginalia column. Annotations sit in the left margin, mono, dim.
It encodes the actual thesis — the site is about the reasoning *around* the conclusion.

**Signature:** the violet filament. One hairline of light down the left edge that fills
with scroll progress. On VALOR the roadmap physically hangs off it.

**Risk taken:** no cards anywhere. Sections open as drawers in a cabinet — full-bleed rows
that light up and slide on hover.

---

## Complete

- Five pages, all navigable: Home, Thinking, Work, VALOR, Connect
- Client-side routing with page-transition animation
- Word-by-word hero reveal, masked
- Scroll-reveal on every section (IntersectionObserver, staggered)
- Living atmosphere: two topographic contour fields, violet light, film grain, vignette
- Filament scroll-progress indicator
- Drawer / plate / exhibit hover choreography
- Mobile: fixed bottom nav bar, verified 0px horizontal overflow at 390px
- `prefers-reduced-motion` fully respected
- Visible keyboard focus rings

## Mocked

- Contact form — renders and responds, sends nothing ("Not wired up yet")
- All content is written placeholder. It's *good* placeholder — real voice, real
  specificity — because generic copy makes a design read as generic.
- No detail pages. Plates and exhibits aren't clickable through.
- Metrics are invented.

## Deliberately absent

Search, CMS, MDX, knowledge graph, database, API, auth, analytics. Per the brief.

---

## Known issues

1. **Fonts load from Google Fonts CDN.** Offline, it falls back to Georgia/system and
   loses most of its character. Self-host for anything real.
2. **Not the Next.js app.** This is a parallel prototype. The `src/` Next build in this
   repo still has the broken Tailwind pipeline — this file deliberately sidesteps it so
   design decisions can be judged without debugging plumbing.
3. Exhibit and plate hover states are desktop-only by nature; taps just don't animate.
4. The contour field is decorative CSS. At very wide viewports (>2400px) the rings get
   large; worth a max-scale clamp eventually.

---

## Where I'd go next

**First, decide direction — don't fix details yet.** The questions worth answering:

1. Is silver-on-near-black right, or does this want to be light?
2. Is the archive/catalogue framing right, or too austere?
3. Is the filament earning its place as the signature?
4. Does the copy sound like you? It's written in a specific voice on purpose — direct,
   admits error, slightly dry. Easy to change, but it's carrying a lot of the feel.

**Then, in order:**

1. Self-host the three fonts.
2. Pick the strongest page and push it further rather than levelling all five.
3. Detail pages for one plate and one exhibit — that's where the reading experience
   actually lives, and it's untested.
4. Only then port to Next.js, once the direction is locked.

Do not port to Next.js before the direction is settled. Porting is cheap; deciding is
not, and the current Next build will fight you.
