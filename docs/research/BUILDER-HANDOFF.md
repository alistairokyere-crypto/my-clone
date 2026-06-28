# Phase 2 Builder Handoff - Component Building Guide

**Target**: Bottega Veneta Homepage Clone  
**Tech Stack**: Next.js 16 + React 19 + Tailwind CSS v4 + TypeScript Strict  
**Status**: Ready for Phase 2 builders

---

## Before You Start Building

### Prerequisites
- [ ] Read `PHASE-1-SUMMARY.md` (5 min overview)
- [ ] Read `DESIGN-TOKENS.md` (reference during build)
- [ ] Read your component spec file in full
- [ ] Review `INTERACTIONS-BEHAVIORS.md` for interaction details
- [ ] Check `ASSET-INVENTORY.md` for required assets

### Environment Setup
```bash
cd /Users/oyoko/Downloads/my-clone

# Install dependencies
npm install

# Start dev server
npm run dev
# Visit http://localhost:3000

# Type checking (required to pass)
npm run typecheck

# Build verification
npm run build
```

### Critical Reminders (Do Not Deviate)
1. **No rounded corners** - All border-radius must be 0px
2. **Custom fonts required** - Use bottegaveneta-* family with Arial fallback
3. **Exact colors** - Use RGB values from DESIGN-TOKENS.md, not approximations
4. **Square buttons** - No border-radius on any buttons
5. **Generous spacing** - Don't compress layout, whitespace is intentional
6. **Smooth transitions** - 0.2-0.3s ease-in-out on all interactive elements
7. **Accessibility first** - Focus states, ARIA labels, semantic HTML
8. **TypeScript strict** - No `any` types, full type safety required

---

## Component Building Order (Phase 2)

### Component 1: Header (HIGH COMPLEXITY)
**Builder**: Agent 1  
**File**: `docs/research/components/01-header.md` (80 lines)  
**Estimated Time**: 2-3 hours

**What to build**:
- Navigation menu with logo
- 10 nav items (New, Highlights, Barbara, etc.)
- Dropdown menus for each nav item
- Action icons: Search, Account, Wishlist, Cart
- Responsive: Full nav (desktop) → Hamburger menu (mobile)
- Sticky header on scroll (verify behavior on live site)

**Deliverables**:
- `src/components/Header.tsx`
- `src/components/Navigation.tsx`
- `src/components/MobileMenu.tsx` (optional)
- TypeScript interfaces for nav data
- All hover/focus states
- Mobile menu animation (0.3s slide-in)

**Verification**:
- [ ] `npm run typecheck` passes
- [ ] Dropdowns appear on hover (desktop)
- [ ] Mobile menu works on 390px viewport
- [ ] Focus states visible on Tab key
- [ ] No console errors
- [ ] Matches desktop screenshot

---

### Component 2: Hero Section (MEDIUM COMPLEXITY)
**Builder**: Agent 2  
**File**: `docs/research/components/02-hero.md` (120 lines)  
**Estimated Time**: 1.5-2 hours

**What to build**:
- Full-width hero section (80vh desktop, 60vh mobile)
- Background image with dark overlay (rgba(0,0,0,0.3-0.5))
- "IL MIO" headline (56-64px bold, white)
- Subheading text
- 1-2 CTA buttons (black bg, white text)
- Responsive sizing for mobile
- Image optimization (Next.js Image component)

**Deliverables**:
- `src/components/Hero.tsx`
- `src/components/Button.tsx` (reusable button component)
- Image optimization with responsive srcset
- Proper contrast ratios for accessibility

**Verification**:
- [ ] `npm run typecheck` passes
- [ ] Image loads with no layout shift
- [ ] Text readable over image (WCAG AA contrast)
- [ ] Buttons have visible focus states
- [ ] Responsive on mobile (60vh height)
- [ ] No console errors

---

### Component 3: Product Grid (MEDIUM-HIGH COMPLEXITY)
**Builder**: Agent 3  
**File**: `docs/research/components/03-product-grid.md` (160 lines)  
**Estimated Time**: 2-3 hours

**What to build**:
- Reusable ProductCard component
- Product grid (4 cols desktop, 2 cols tablet, 1 col mobile)
- Card image with hover scale effect (1 → 1.05)
- Product title and price below image
- Optional badge (NEW, SALE) positioned top-right
- Wishlist heart icon (outline/filled variants)
- Grid container with 16px gap

**Deliverables**:
- `src/components/ProductCard.tsx`
- `src/components/ProductGrid.tsx`
- `src/components/ProductImage.tsx` (Next.js Image wrapper)
- TypeScript interface for Product
- Mock data for testing (~40 products)

**Verification**:
- [ ] `npm run typecheck` passes
- [ ] Grid responsive (4→2→1 columns)
- [ ] Image hover scale smooth (0.3s)
- [ ] Cards clickable (links to detail page)
- [ ] Heart icon toggles (filled/outline)
- [ ] No layout shift on image load
- [ ] Matches product grid screenshot

---

### Component 4: Carousel Section (HIGH COMPLEXITY)
**Builder**: Agent 4  
**File**: `docs/research/components/04-carousel-section.md` (130 lines)  
**Estimated Time**: 2.5-3.5 hours

**What to build**:
- Horizontal scrolling carousel container
- Carousel cards (min-width: 280px)
- Previous/Next navigation arrows (clickable, disabled states)
- Pagination dots (if live site uses them - verify)
- Smooth scroll animation (0.3-0.5s)
- Touch swipe support (mobile)
- Keyboard navigation (arrow keys)

**Library Recommendation**: Embla Carousel or Swiper.js

**Deliverables**:
- `src/components/Carousel.tsx`
- `src/components/CarouselCard.tsx`
- `src/components/CarouselArrows.tsx`
- `src/components/CarouselDots.tsx` (optional)
- Swipe/drag event handlers
- Keyboard event handlers (arrow keys, Enter)

**Verification**:
- [ ] `npm run typecheck` passes
- [ ] Arrows scroll carousel smoothly (0.3s)
- [ ] Arrows disabled at start/end
- [ ] Touch drag works on mobile
- [ ] Dots/pagination working
- [ ] Keyboard navigation works
- [ ] No layout shift during scroll
- [ ] Smooth performance (60fps)

---

### Component 5: Footer (MEDIUM COMPLEXITY)
**Builder**: Agent 5  
**File**: `docs/research/components/05-footer.md` (180 lines)  
**Estimated Time**: 2-2.5 hours

**What to build**:
- Multi-column footer layout (4-5 cols desktop, 2 tablet, 1 mobile)
- Footer columns with titles and link lists
- Customer Service links (Contact, Shipping, Returns, etc.)
- Company/About links (About, Careers, Press, etc.)
- Social media icons (Instagram, Facebook, Twitter, etc.)
- Newsletter signup form (email input + submit button)
- Copyright text and legal links
- Dark background (rgb(21,27,23))

**Deliverables**:
- `src/components/Footer.tsx`
- `src/components/FooterColumn.tsx`
- `src/components/FooterLinks.tsx`
- `src/components/SocialLinks.tsx`
- `src/components/NewsletterSignup.tsx`
- Icon components for social media (6 icons)

**Verification**:
- [ ] `npm run typecheck` passes
- [ ] Grid responsive (4→2→1 columns)
- [ ] Links have hover states (color change)
- [ ] Newsletter form has validation (email)
- [ ] Submit button disabled during submission
- [ ] Social icons link to correct URLs
- [ ] Dark background has good contrast
- [ ] Focus states visible on all links

---

## Integration & Assembly (Phase 2 Final)
**Builder**: Coordinator  
**Time**: 1 hour

**What to do**:
1. Import all 5 components into main page layout
2. Create consistent spacing between sections
3. Add section wrappers for max-width + centered layout
4. Verify full page flow (header → hero → grids → carousel → footer)
5. Test responsive layout at all breakpoints
6. Run full type checking
7. Test accessibility (keyboard nav, screen reader)

**Deliverables**:
- `src/app/page.tsx` (main page with all sections)
- `src/layouts/MainLayout.tsx` (if needed)
- Consistent spacing/padding between sections

---

## Quality Gates (Before Each Component Handoff)

### TypeScript Verification
```bash
npm run typecheck
# Must pass with 0 errors
```

### Build Verification
```bash
npm run build
# Must complete successfully with no errors
```

### Linting (if configured)
```bash
npm run lint
# Must pass all checks
```

### Dev Server Check
```bash
npm run dev
# Must start without errors
# Must display correctly at http://localhost:3000
```

### Responsive Testing
- [ ] Desktop (1440px): Full layout
- [ ] Tablet (768px): Adjusted columns
- [ ] Mobile (390px): Stacked layout

### Accessibility Checks
- [ ] Tab navigation works (all interactive elements)
- [ ] Focus states visible (2px outline minimum)
- [ ] Color contrast meets WCAG AA (4.5:1 for text)
- [ ] Alt text on all images
- [ ] ARIA labels on icon buttons
- [ ] Semantic HTML (nav, section, footer, etc.)

---

## Common Pitfalls to Avoid

❌ **Don't**:
1. Add border-radius (no rounded corners!)
2. Use approximated colors (use exact RGB values)
3. Add heavy shadows or blur effects
4. Compress spacing (whitespace is intentional)
5. Use `any` types in TypeScript
6. Skip hover/focus states
7. Forget mobile responsive
8. Ignore accessibility (ARIA labels, focus states)
9. Use placeholder lorem ipsum (use real content)
10. Commit to console.log statements

✅ **Do**:
1. Keep border-radius at 0px
2. Reference DESIGN-TOKENS.md for exact values
3. Use smooth 0.2-0.3s transitions
4. Follow generous 16px+ spacing
5. Write full TypeScript types
6. Implement all interaction states
7. Test on mobile viewport (390px)
8. Include ARIA labels on all interactive elements
9. Use real content from live site
10. Clean up console before submitting

---

## Component File Template

Use this template for consistency:

```typescript
// src/components/ComponentName.tsx
'use client'

import { CSSProperties } from 'react'

interface ComponentProps {
  // Define all props here with types
  children?: React.ReactNode
  className?: string
}

export function ComponentName({
  children,
  className = '',
}: ComponentProps) {
  return (
    <div className={`component-root ${className}`}>
      {/* Component content */}
    </div>
  )
}

// Optional: Export sub-components
export function ComponentNameChild() {
  return <div className="component-child" />
}
```

---

## Debugging Checklist

If something doesn't work:

1. **TypeScript Errors**
   - Run `npm run typecheck`
   - Fix type errors (no `any` allowed)
   - Check interfaces match implementation

2. **Styling Issues**
   - Check Tailwind classes in `tailwind.config.ts`
   - Verify colors use correct RGB values
   - Check font-family in CSS (must include fallback)
   - Ensure no `!important` overrides

3. **Responsive Issues**
   - Test at exact breakpoint (390, 768, 1440)
   - Check `md:`, `lg:` prefixes in Tailwind
   - Verify `flex` and `grid` properties
   - Test grid gap values

4. **Interaction Issues**
   - Check hover states defined
   - Verify focus states on interactive elements
   - Test keyboard navigation (Tab, Enter, Escape)
   - Check event handlers (onClick, onHover, etc.)

5. **Performance Issues**
   - Use Next.js Image component (not img tag)
   - Lazy load images (`loading="lazy"`)
   - Check bundle size
   - Monitor console for errors

6. **Accessibility Issues**
   - Run axe DevTools
   - Test with screen reader
   - Check color contrast (WCAG AA minimum)
   - Verify focus indicators visible

---

## Asset Paths (Use These Paths)

```typescript
// Images
src="/images/hero/hero-main.jpg"
src="/images/products/product-1.jpg"

// Icons (as components)
import { SearchIcon } from '@/components/icons/SearchIcon'

// Fonts (defined in globals.css)
font-family: 'bottegaveneta-regular-webfont', Arial, sans-serif
```

---

## Communication Protocol

### During Development
1. Push to branch (name: `feature/component-name`)
2. Open PR with component checklist
3. Include screenshot of component
4. List any issues or blockers

### On Completion
1. Run full test suite
2. Verify TypeScript passes
3. Verify responsive at all breakpoints
4. Create final PR with summary
5. Request review before merging

### If Stuck
1. Check corresponding spec file
2. Review DESIGN-TOKENS.md for values
3. Look at INTERACTIONS-BEHAVIORS.md for interaction details
4. Check live site screenshot for reference
5. Ask clarifying questions in PR

---

## Definition of Done

Component is "done" when:

- [ ] TypeScript strict mode passes (`npm run typecheck`)
- [ ] Build passes (`npm run build`)
- [ ] All spec requirements implemented
- [ ] Responsive at all breakpoints (390, 768, 1440)
- [ ] Hover states smooth and match spec
- [ ] Focus states visible and meet WCAG AA
- [ ] No console errors or warnings
- [ ] Accessibility features implemented (ARIA, alt text)
- [ ] Images optimized (Next.js Image component)
- [ ] Code follows template structure
- [ ] PR description explains changes
- [ ] Screenshots included in PR

---

## Timeline Estimate

| Component | Complexity | Time | Status |
|-----------|-----------|------|--------|
| Header | HIGH | 2-3h | Awaiting Builder 1 |
| Hero | MEDIUM | 1.5-2h | Awaiting Builder 2 |
| Product Grid | MED-HIGH | 2-3h | Awaiting Builder 3 |
| Carousel | HIGH | 2.5-3.5h | Awaiting Builder 4 |
| Footer | MEDIUM | 2-2.5h | Awaiting Builder 5 |
| Integration | LOW | 1h | Awaiting Coordinator |
| **TOTAL** | - | **11.5-15h** | In Progress |

**Parallel building**: All 5 components can build in parallel (expect 2.5-3.5h total if coordinated)

---

## Success Criteria (Phase 2 Complete)

After all components built:

1. ✓ Full homepage renders without errors
2. ✓ All 5 components integrated smoothly
3. ✓ Responsive across all breakpoints
4. ✓ All interactions working (hover, click, keyboard)
5. ✓ Accessibility requirements met
6. ✓ TypeScript strict mode passes
7. ✓ Build completes successfully
8. ✓ Matches design screenshots
9. ✓ Performance acceptable (Lighthouse > 90)
10. ✓ Ready for Phase 3 (Polish & Optimization)

---

## Next Phase (Phase 3): Polish & Optimization

After Phase 2 is complete:
1. Run Lighthouse audit
2. Optimize images and fonts
3. Fix any accessibility issues
4. Mobile device testing
5. Cross-browser testing
6. Performance optimization
7. Deploy to staging

---

## Support Resources

- **Live Site**: https://www.bottegaveneta.com/en-gb (Reference)
- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **Tailwind v4**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com
- **TypeScript**: https://www.typescriptlang.org/docs
- **WCAG Guidelines**: https://www.w3.org/WAI/WCAG21/quickref/

---

**Ready for Phase 2 Builders** ✓

All documentation, specs, and assets inventoried.  
Proceed with component development.
