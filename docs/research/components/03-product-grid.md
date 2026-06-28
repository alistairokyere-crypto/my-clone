# Product Grid Section Specification

## Overview
Multiple product grid sections throughout the homepage showcasing featured collections (Women's Selection, Men's Selection, etc.). Each grid displays product cards with images, titles, prices, and hover states.

## Grid Layout

### Container
- **Display**: Grid
- **Columns**: 4 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Gap**: 16px (horizontal and vertical)
- **Padding**: 32px horizontal, 48px vertical
- **Width**: 100% (full width, max-width may apply)
- **Background**: rgb(255, 255, 255) or light gray

### Grid Item (Product Card)
- **Width**: 100% (fills column)
- **Aspect Ratio**: 1/1 or 4/5 (depends on image)
- **Position**: Relative

## Product Card

### Image Section
- **Width**: 100%
- **Height**: 100% or fixed aspect ratio
- **Background**: rgb(239, 239, 239) (light gray placeholder)
- **Object Fit**: cover
- **Object Position**: center
- **Cursor**: pointer

### Text Overlay (appears on hover or below image)
Position: Absolutely positioned over image OR below image

#### Product Title
- **Font**: `bottegaveneta-regular-webfont`
- **Size**: 14px
- **Weight**: 400
- **Color**: rgb(0, 0, 0)
- **Line Height**: 22px
- **Margin Top**: 8px (if below image)

#### Product Price
- **Font**: `bottegaveneta-regular-webfont`
- **Size**: 14px
- **Weight**: 400
- **Color**: rgb(0, 0, 0)
- **Margin Top**: 4px

#### Product Badge (if applicable)
- **Background**: rgb(213, 36, 132) (pink/magenta for sale/new)
- **Color**: rgb(255, 255, 255)
- **Padding**: 4px 8px
- **Font Size**: 10px
- **Position**: Top right of card
- **Border Radius**: 0px

### Hover State

#### On Product Card Hover:
- **Image**: Opacity change or scale (1 to 1.05)
- **Transition**: 0.3s ease
- **Text**: May fade in or become more visible
- **Shadow**: Possible subtle box-shadow

#### On Image Hover:
- **Brightness**: 0.9-0.95 (slight darkening)
- **Cursor**: pointer

## Section Header

### Before Grid:
- **Title**: "WOMEN'S SELECTION", "MEN'S SELECTION", etc.
- **Font**: `bottegaveneta-bold-webfont`
- **Size**: 21px
- **Weight**: 700
- **Color**: rgb(0, 0, 0)
- **Text Transform**: Uppercase
- **Margin Bottom**: 24-32px
- **Text Align**: Center or left

### Optional Subtitle
- **Font**: Regular, 14px
- **Color**: rgb(39, 39, 39)
- **Margin Top**: 8px

## View All / Browse Section Link

### Button/Link
- **Text**: "DISCOVER WOMEN'S SELECTION", "SHOP MEN'S", etc.
- **Style**: Black button or underlined text link
- **Position**: Center, below grid
- **Margin Top**: 24px

## Responsive Behavior

### Desktop (1440px)
- 4 columns
- Gap: 16px
- Full product info visible below image

### Tablet (768px)
- 2 columns
- Gap: 12px
- Adjusted padding

### Mobile (390px)
- 1 column (or 2 with smaller gap)
- Gap: 8px
- Simpler hover states (tap instead of hover)
- Product info below image (no overlay)

## Interactions

### Product Card Click
- Navigate to product detail page
- Pass product ID/slug in URL

### Wishlist Icon (if present)
- Heart icon, top right of card
- Click to add/remove from wishlist
- Color change on active (from outline to filled)

### Hover Effects
- Image scale slightly (1 to 1.02-1.05)
- Text opacity increase if overlaid
- Smooth transitions

## Grid Variants

### Grid Type 1: Standard 4-Column
- Featured products
- All same size
- 4 items per row

### Grid Type 2: Carousel/Slider
- May use Swiper or similar library
- Horizontal scroll on mobile
- Navigation arrows

### Grid Type 3: 2x2 Featured
- Larger cards
- 2 columns, 2 rows
- May have different styling

## Component Files Needed
- `ProductGrid.tsx` - Container for grid
- `ProductCard.tsx` - Individual card component
- `ProductImage.tsx` - Image handling with Next.js Image
- `ProductInfo.tsx` - Title and price section

## CSS Classes/Tailwind
- `grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1`
- `gap-4`
- `hover:shadow-lg`
- `transition-all duration-300`
- `aspect-square`
- `group hover:scale-105`

## Notes
- Product images should be optimized (use Next.js Image component)
- Implement lazy loading for below-fold grids
- Consider skeleton loaders while images load
- Ensure card accessibility (proper alt text for images)
- Price formatting: £ symbol with proper formatting
- Currency symbols should match region (GB uses £)
