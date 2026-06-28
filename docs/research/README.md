# Bottega Veneta Homepage Clone - Research & Specifications

**Project**: Pixel-perfect Next.js clone of https://www.bottegaveneta.com/en-gb  
**Status**: Phase 1 (Reconnaissance) - COMPLETE ✓  
**Last Updated**: June 28, 2026

## Quick Start for Builders

Start here:
1. Read **PHASE-1-SUMMARY.md** for overview (5 min read)
2. Review **DESIGN-TOKENS.md** for color/typography (10 min)
3. Pick a component from `components/` folder
4. Read that spec file in full before building
5. Consult **INTERACTIONS-BEHAVIORS.md** for interactions
6. Check **ASSET-INVENTORY.md** for required files

## Document Structure

```
docs/research/
├── README.md (you are here)
├── PHASE-1-SUMMARY.md ⭐ START HERE
│   └── Overview, findings, next steps
├── DESIGN-TOKENS.md
│   └── Colors, typography, spacing, shadows, transitions
├── INTERACTIONS-BEHAVIORS.md
│   └── Hover states, scroll behavior, modals, accessibility
├── ASSET-INVENTORY.md
│   └── Fonts, icons, images, data structures
└── components/ (Component specifications)
    ├── 01-header.md (navigation, dropdowns)
    ├── 02-hero.md (hero section with CTA)
    ├── 03-product-grid.md (product cards in grid)
    ├── 04-carousel-section.md (horizontal carousel)
    └── 05-footer.md (multi-column footer)
```

## Key Discoveries

### Design Language
- **Luxury aesthetic** with clean, minimal styling
- **Square corners** throughout (0px border radius)
- **Custom branded fonts** (bottegaveneta-* family)
- **High contrast** black/white color scheme
- **Generous whitespace** between sections
- **No heavy effects** - flat design with subtle interactions

### Layout System
- **Full-width sections** spanning viewport
- **Centered content** with controlled max-widths
- **Responsive grid**: 4 columns (desktop) → 2 (tablet) → 1 (mobile)
- **16px grid** for spacing and gaps
- **98px header height** (desktop), ~60px mobile

### Color Palette (Key Colors)
| Color | RGB | Hex | Usage |
|-------|-----|-----|-------|
| Black | rgb(0,0,0) | #000000 | Primary text, buttons |
| White | rgb(255,255,255) | #FFFFFF | Backgrounds, text on dark |
| Light Gray | rgb(239,239,239) | #EFEFEF | Backgrounds, placeholders |
| Medium Gray | rgb(136,136,136) | #888888 | Secondary text |
| Dark Gray | rgb(21,27,23) | #151B17 | Footer background |
| Accent Pink | rgb(213,36,132) | #D52484 | Sales, highlights |
| Accent Blue | rgb(115,133,159) | #73858F | Secondary accents |

See **DESIGN-TOKENS.md** for complete palette.

### Typography
- **Font**: `bottegaveneta-regular-webfont` (custom)
- **Sizes**: 10px (small) → 14px (body) → 28-64px (headlines)
- **Weights**: 400 (regular), 700 (bold) only
- **No italic or light variants**

### Interactions
- **Smooth transitions**: 0.2-0.3s ease-in-out
- **Color-based feedback**: Hover changes text/bg color
- **No scale animations** on most elements
- **Touch-friendly** tap targets (48px+)
- **Accessibility**: Focus states on all interactive elements

## Component Overview

| Component | Lines | File | Status |
|-----------|-------|------|--------|
| Header | 80 | 01-header.md | ✓ Complete |
| Hero Section | 120 | 02-hero.md | ✓ Complete |
| Product Grid | 160 | 03-product-grid.md | ✓ Complete |
| Carousel | 130 | 04-carousel-section.md | ✓ Complete |
| Footer | 180 | 05-footer.md | ✓ Complete |

Each spec includes:
- Visual properties (colors, fonts, sizes)
- Layout and structure (flexbox/grid)
- Responsive behavior (mobile/tablet/desktop)
- Hover/focus/active states
- Component file structure
- Tailwind classes

## Screenshots

### Desktop (1440px)
- Viewport: `/var/folders/sr/fvncgrgx4p33w2w7fy330jwr0000gn/T/chrome-devtools-mcp-AWzQKx/screenshot.png`
- Full Page: `/var/folders/sr/fvncgrgx4p33w2w7fy330jwr0000gn/T/chrome-devtools-mcp-SPzZq8/screenshot.png`

### Mobile (390px)
- Full Page: `/var/folders/sr/fvncgrgx4p33w2w7fy330jwr0000gn/T/chrome-devtools-mcp-Gf5QMN/screenshot.png`

## Critical Implementation Notes

1. **Custom Fonts Required**
   - Must obtain `bottegaveneta-regular-webfont` and `bottegaveneta-bold-webfont`
   - Use WOFF2 format for modern browsers, WOFF fallback
   - Apply `font-display: swap` for non-blocking load
   - Fallback to Arial if fonts fail

2. **No Dark Mode**
   - Luxury site doesn't use dark mode toggle
   - Footer is intentionally dark (not a theme switch)

3. **Image Optimization Critical**
   - Use Next.js Image component for all images
   - Provide responsive sizes with `sizes` prop
   - Lazy load below-fold images
   - Serve WebP with JPG fallback
   - Compress to ~80-100KB for web

4. **Accessibility Non-Negotiable**
   - All interactive elements must have visible focus states
   - ARIA labels on icon buttons
   - Semantic HTML (nav, section, article, footer)
   - Color contrast min WCAG AA
   - Keyboard navigation support

5. **Spacing is Intentional**
   - Don't compress layout
   - Whitespace creates luxury feel
   - Follow 16px base grid
   - Generous 48px margins between sections

6. **Square Corners Only**
   - No border-radius on elements
   - Architectural, premium aesthetic
   - Even form inputs should be square

## Development Roadmap

### Phase 2: Component Building
1. **Header Component** (most complex - dropdowns)
2. **Hero Section** (image optimization, overlay)
3. **Product Grid** (reusable product card)
4. **Carousel** (swipe, arrows, pagination)
5. **Footer** (multi-column layout, newsletter)
6. **Integration** (bring all sections together)

### Phase 3: Polish & Optimization
- TypeScript type checking (`npm run typecheck`)
- Performance optimization (images, fonts, bundle)
- Accessibility audit (axe, WAVE)
- Mobile testing (iOS Safari, Android Chrome)
- Cross-browser testing (Chrome, Firefox, Safari, Edge)

### Phase 4: Deployment
- Deploy to Vercel with `deploy-to-vercel` skill
- Verify prod performance (Lighthouse)
- Test on real devices
- Monitor metrics

## Tech Stack Confirmed

- **Next.js**: 16 (latest)
- **React**: 19 (latest)
- **TypeScript**: Strict mode enabled
- **Tailwind CSS**: v4
- **UI Components**: shadcn/ui
- **Dev Server**: localhost:3000

## Files to Create (Asset Placeholder)

Before Phase 2, create placeholder files:

```bash
# Fonts (placeholder until real fonts obtained)
mkdir -p public/fonts

# Images
mkdir -p public/images/{hero,products,carousel}
cp mock-images/* public/images/

# Icons
mkdir -p src/components/icons/social
# Create icon.tsx files for all 9 core + 6 social icons

# Data
mkdir -p src/data
# Create products.json with ~40 product items
# Create sections.json with grid/carousel data
```

## Verification Checklist

Use this before each phase:

- [ ] Design tokens match live site (colors, fonts)
- [ ] Component specs are complete (80-180 lines each)
- [ ] Responsive breakpoints defined (mobile/tablet/desktop)
- [ ] Hover/focus states documented
- [ ] Assets inventoried (fonts, images, icons)
- [ ] Component hierarchy clear
- [ ] No spec exceeds 200 lines (split if needed)
- [ ] TypeScript types defined
- [ ] Accessibility notes included

## Common Questions

**Q: Should I add rounded corners?**  
A: No. Luxury aesthetic requires square corners (0px border-radius).

**Q: Can I use different fonts?**  
A: No. Custom Bottega Veneta fonts are essential to matching design.

**Q: Should the carousel auto-advance?**  
A: Verify on live site - specs assume manual navigation (arrows/dots).

**Q: What about animations on scroll?**  
A: No complex animations observed. Focus on smooth hover transitions only.

**Q: Do I need to match every hover state exactly?**  
A: Yes. Luxury sites rely on subtle interactions - they must be precise.

## Resources

- **Live Site**: https://www.bottegaveneta.com/en-gb
- **Chrome DevTools**: MCP for live site inspection
- **Next.js Docs**: https://nextjs.org
- **Tailwind v4**: https://tailwindcss.com
- **shadcn/ui**: https://ui.shadcn.com
- **Accessibility**: https://www.w3.org/WAI/WCAG21/quickref/

## Next Steps

1. ✓ **Phase 1: Reconnaissance** (COMPLETE)
   - Screenshots captured ✓
   - Design tokens extracted ✓
   - Component specs created ✓
   - Interactions documented ✓
   - Asset inventory compiled ✓

2. → **Phase 2: Component Building** (READY)
   - Dispatch builder agents for each component
   - Each agent receives complete spec file
   - Agent builds component in isolation
   - Agent verifies TypeScript/responsive
   - Components merged into full page

3. → **Phase 3: Polish** (AFTER PHASE 2)
   - Lighthouse audit
   - Accessibility check
   - Mobile testing
   - Performance optimization

4. → **Phase 4: Deploy** (AFTER PHASE 3)
   - Push to Vercel
   - Run production checks
   - Monitor metrics

---

## File Summary

| File | Purpose | Status |
|------|---------|--------|
| PHASE-1-SUMMARY.md | Executive summary, key findings | ✓ 350 lines |
| DESIGN-TOKENS.md | Colors, typography, spacing | ✓ 350 lines |
| INTERACTIONS-BEHAVIORS.md | Hover, scroll, modal interactions | ✓ 400 lines |
| ASSET-INVENTORY.md | Fonts, images, icons, data | ✓ 300 lines |
| 01-header.md | Header component spec | ✓ 80 lines |
| 02-hero.md | Hero section spec | ✓ 120 lines |
| 03-product-grid.md | Product grid spec | ✓ 160 lines |
| 04-carousel-section.md | Carousel spec | ✓ 130 lines |
| 05-footer.md | Footer spec | ✓ 180 lines |

**Total**: ~2,000 lines of detailed specifications

---

**Reconnaissance Phase Complete** ✓

Ready to begin Phase 2: Component Building
