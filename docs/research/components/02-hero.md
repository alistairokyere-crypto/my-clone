# Hero Section Specification

## Overview
Full-width hero banner with background image, overlay text, and call-to-action buttons. Spans from top of page below header.

## Visual Properties

### Layout & Structure
- **Display**: Flex (center, center)
- **Width**: 100vw (full viewport width)
- **Height**: 80vh - 90vh (desktop), 70vh (tablet), 60vh (mobile)
- **Background**: Image with possible dark overlay
- **Position**: Relative
- **Overflow**: Hidden

### Background Image
- **Featured Image**: Person wearing Bottega Veneta jacket/clothing
- **Aspect Ratio**: Wide (landscape)
- **Size**: cover (fills container)
- **Position**: center center
- **Overlay**: Semi-transparent dark (rgba(0, 0, 0, 0.3) to 0.5)

### Typography
- **Headline**: "IL MIO" or similar
- **Font**: `bottegaveneta-bold-webfont`
- **Size**: 48-64px (desktop), 32-40px (mobile)
- **Weight**: 700
- **Color**: rgb(255, 255, 255)
- **Line Height**: normal
- **Text Align**: Center or left-aligned
- **Text Shadow**: May have subtle shadow for readability over image

### Subheading/Description
- **Font**: `bottegaveneta-regular-webfont`
- **Size**: 16-18px
- **Weight**: 400
- **Color**: rgb(255, 255, 255)
- **Margin Top**: 12-16px from headline

## CTA Buttons

### Button Style
- **Background**: rgb(0, 0, 0) (black)
- **Color**: rgb(255, 255, 255) (white text)
- **Padding**: 14px 28px (or similar)
- **Border Radius**: 0px (square corners, luxury aesthetic)
- **Font**: `bottegaveneta-regular-webfont`, 14px, 400 weight
- **Text Transform**: Uppercase (likely "DISCOVER" or "SHOP")
- **Cursor**: pointer

### Button Hover State
- **Background**: rgb(39, 39, 39) (darker gray)
- **Text Color**: rgb(255, 255, 255) (remains white)
- **Transition**: smooth 0.3s

### Button Focus State
- **Outline**: Visible focus ring or border
- **Box Shadow**: Subtle outline

## Responsive Behavior

### Desktop (1440px)
- Full height hero (80vh+)
- Headline: 56-64px
- 1-2 CTA buttons side by side
- Text centered or left-aligned

### Tablet (768px)
- Height: 70vh
- Headline: 40-48px
- Buttons stack or remain side by side

### Mobile (390px)
- Height: 60vh
- Headline: 32-40px
- Buttons stack vertically
- Full width buttons with padding

## Interactions

### Scroll Animation
- Possible parallax effect (background image moves slower than scroll)
- Text may fade or scale on scroll (check live site)

### Button Click
- Navigate to product category (e.g., women's selection)

### Hover Effects
- Button background color change
- Possible image brightness adjustment

## Assets

### Images Needed
- Hero background image (high resolution, at least 1920x1080)
- Image URL: Check alt text and src in browser inspector
- Multiple hero images may rotate

### Fallback
- Solid color background if image fails to load

## Component Files Needed
- `Hero.tsx` - Main hero section
- `HeroButton.tsx` - Reusable button component

## CSS Classes/Tailwind
- `h-screen` or custom height class
- `bg-cover bg-center`
- `flex items-center justify-center`
- `text-white`
- `font-bold text-5xl md:text-6xl`

## Notes
- Hero may have multiple variants (different images/text) that rotate
- Image optimization needed for web (use Next.js Image component)
- Consider lazy loading for images below fold
- Text must have sufficient contrast over image (check WCAG AA standards)
