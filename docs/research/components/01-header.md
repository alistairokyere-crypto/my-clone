# Header Component Specification

## Overview
Fixed/sticky navigation header with logo, primary navigation, and action icons (search, account, wishlist, cart).

## Visual Properties

### Layout & Structure
- **Display**: Flex (horizontal, space-between)
- **Height**: 98px (desktop), responsive on mobile
- **Background**: Transparent (rgba(0, 0, 0, 0)) with white backdrop below hero
- **Position**: Static (not sticky during phase 1)
- **Padding**: ~16px horizontal, ~12px vertical
- **Border**: None (subtle shadow on scroll)

### Typography
- **Logo**: Bottega Veneta brand mark (SVG or image)
- **Nav Font**: `bottegaveneta-regular-webfont`, 14px, 400 weight
- **Line Height**: 22px

### Colors
- **Text**: rgb(0, 0, 0) on white/light backgrounds
- **Text on dark**: rgb(255, 255, 255)
- **Background**: transparent initially
- **Hover state**: rgb(39, 39, 39) text

## Navigation Items (Desktop)
Primary nav links (left to right after logo):
1. New
2. Highlights
3. Barbara
4. Andiamo
5. Woven Mycelium
6. Charlotte
7. Travel edit
8. Bags
9. Shoes
10. (More items in menu)

Dropdown menus appear on hover for each item.

## Action Icons (Right side)
- Search (magnifying glass)
- Account/Login
- Wishlist (heart)
- Cart (bag)

## Responsive Behavior

### Mobile (390px)
- Logo centered or left-aligned
- Navigation collapses to hamburger menu
- Action icons (search, cart) remain visible
- Height: ~60-70px

### Tablet (768px+)
- Full horizontal layout
- Some nav items may condense to "More"

## Interactions

### Hover States
- Nav items: Underline or color change on hover
- Icons: Subtle scale or opacity change

### Click States
- Nav items: Open dropdown with subcategories
- Search: Open search modal/overlay
- Cart: Show cart dropdown or navigate to cart page

### Scroll Behavior
- Header stays visible at top
- Consider shadow or border on scroll

## Component Files Needed
- `Header.tsx` - Main component
- `Navigation.tsx` - Nav menu logic
- `HeaderIcons.tsx` - Search, account, wishlist, cart

## Notes
- Logo is SVG from CDN: `https://www.bottegaveneta.com/on/demandware.static/-/Sites/default/dwc832b58f/images/logo/BVR/logo-menu-mobile.svg`
- Uses custom font: `bottegaveneta-regular-webfont` and `bottegaveneta-bold-webfont`
- Dropdown menus likely use JavaScript for show/hide on hover/click
