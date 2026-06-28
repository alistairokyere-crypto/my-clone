# Carousel Section Specification

## Overview
Horizontal scrolling carousel sections featuring curated content (Certificate of Craft, Personalisation, Make an Appointment, etc.). Uses swipeable cards with images and descriptive text.

## Carousel Container

### Layout & Structure
- **Display**: Flex (overflow-x: auto for horizontal scroll)
- **Width**: 100%
- **Height**: Auto or fixed height
- **Padding**: 32px horizontal
- **Gap**: 16px between cards
- **Scroll Behavior**: Smooth (scroll-behavior: smooth)
- **Scroll Snap**: May use scroll-snap-type: x mandatory

### Carousel Wrapper
- **Overflow**: Hidden on container, auto on inner scroll area
- **Position**: Relative (for navigation arrows/dots)

## Carousel Card

### Card Structure
- **Min Width**: 280px - 350px (ensures card doesn't shrink)
- **Width**: Percentage-based or fixed
- **Aspect Ratio**: 1/1 or custom
- **Background**: Light gray (rgb(239, 239, 239))
- **Padding**: 0 (image fills card) or 16px (if text inside)
- **Border Radius**: 0px (square corners)
- **Cursor**: pointer

### Card Image
- **Width**: 100%
- **Height**: 100% or fixed height
- **Object Fit**: cover
- **Object Position**: center

### Card Text Overlay / Content
Position options:
1. **Below Image**: Text section below the image
2. **Over Image**: Centered text with dark overlay
3. **Hidden/On Hover**: Shows on hover

#### Title
- **Font**: `bottegaveneta-bold-webfont`
- **Size**: 18-20px
- **Weight**: 700
- **Color**: rgb(0, 0, 0) or rgb(255, 255, 255)
- **Text Align**: Center or left
- **Padding**: 12-16px

#### Description
- **Font**: `bottegaveneta-regular-webfont`
- **Size**: 12-14px
- **Weight**: 400
- **Color**: rgb(0, 0, 0) or rgb(255, 255, 255)
- **Margin Top**: 8px
- **Text Align**: Center or left

## Navigation Controls

### Previous/Next Arrows
- **Position**: Absolute, left and right of carousel
- **Icon**: Simple left/right arrow (SVG)
- **Size**: 24-32px
- **Background**: Optional (transparent or semi-transparent)
- **Color**: rgb(0, 0, 0)
- **Cursor**: pointer

### Hover State (Arrows)
- **Color**: rgb(39, 39, 39)
- **Opacity**: 0.7 → 1 on hover

### Disabled State
- **Opacity**: 0.3
- **Cursor**: not-allowed

### Pagination Dots (optional)
- **Position**: Bottom center of carousel
- **Display**: Flex, gap 8px
- **Dot Size**: 8-12px radius
- **Dot Color**: rgb(200, 200, 200) (inactive), rgb(0, 0, 0) (active)
- **Cursor**: pointer

## Responsive Behavior

### Desktop (1440px)
- 4 cards visible at once
- Arrows visible on sides
- Smooth horizontal scroll
- Pagination dots at bottom

### Tablet (768px)
- 2-3 cards visible
- Arrows adjusted
- Dots centered below

### Mobile (390px)
- 1 card visible (fills width with padding)
- Arrows may be smaller or hidden
- Swipe to scroll (native or via touch event listener)
- Dots visible for navigation

## Interactions

### Click Arrow
- Scroll carousel left/right by 1 card or 1 viewport width
- Smooth animation over 0.3-0.5s
- Update button disabled states

### Card Click
- Navigate to detail page or modal
- Possible lightbox for image

### Swipe/Touch (Mobile)
- Drag cards left/right to scroll
- Snap to nearest card on release
- Momentum scrolling

### Keyboard Navigation (A11y)
- Arrow keys to navigate
- Enter to select card
- Tab to focus cards/buttons

## Carousel Library Options
- Swiper.js (most common)
- Embla Carousel
- React Slick
- Custom implementation with CSS scroll-snap

## Component Files Needed
- `Carousel.tsx` - Main carousel container
- `CarouselCard.tsx` - Individual card
- `CarouselArrows.tsx` - Navigation buttons
- `CarouselDots.tsx` - Pagination (if used)

## CSS Classes/Tailwind
- `overflow-x-auto`
- `scroll-smooth`
- `snap-x snap-mandatory`
- `snap-center`
- `flex gap-4`
- `min-w-[280px]`
- `group hover:brightness-90`

## Notes
- Each carousel section appears multiple times on homepage
- Card images should be optimized for web
- Consider lazy loading cards as they come into view
- Touch events should be smooth on mobile
- Ensure carousel is keyboard accessible
- ARIA labels needed for screen readers
- Dots/navigation should be optional (check live site)

## Examples of Carousel Content Observed
1. Certificate of Craft
2. Personalisation
3. Make an Appointment
4. Additional featured items
