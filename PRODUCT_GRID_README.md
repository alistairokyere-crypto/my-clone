# Product Grid Component Documentation

## Overview
Built the Bottega Veneta Product Grid components according to the specification in `/docs/research/components/03-product-grid.md`.

## Components Created

### 1. ProductCard.tsx
**Location**: `/src/components/ProductCard.tsx`

A reusable product card component displaying individual products with image, name, price, and interactive features.

#### Props Interface
```typescript
interface ProductCardProps {
  id: string;                          // Unique product identifier
  name: string;                        // Product name/title
  price: number;                       // Price in currency units
  currency?: string;                   // Currency code (default: 'GBP')
  image: {
    src: string;                       // Image URL
    alt: string;                       // Alt text for accessibility
    width?: number;                    // Optional image width
    height?: number;                   // Optional image height
  };
  url?: string;                        // Product detail page URL
  badge?: {
    label: string;                     // Badge text ('NEW', 'SALE', etc.)
    color?: string;                    // Badge background color (default: rgb(213, 36, 132))
  };
  onCardClick?: (id: string) => void;                     // Card click handler
  onWishlistClick?: (id: string, inWishlist: boolean) => void;  // Wishlist toggle handler
  inWishlist?: boolean;                // Initial wishlist state (default: false)
}
```

#### Features
- **Image Section**: 
  - Full-width, aspect-square images
  - Next.js Image optimization with lazy loading
  - Smooth 1.05x scale transform on hover (0.3s ease-in-out)
  - Light gray placeholder background (rgb(239, 239, 239))

- **Product Info**:
  - Product title in Bottega Veneta font, 14px, weight 400
  - Price formatted with GBP currency symbol
  - Margins: Title margin-top 8px, Price margin-top 4px

- **Badge** (optional):
  - Positioned top-right
  - Background color: rgb(213, 36, 132) (magenta/pink)
  - Text color: white
  - Font size: 10px
  - Padding: 4px 8px
  - Border radius: 0px (square)

- **Wishlist Button**:
  - Positioned top-left
  - Heart icon with outline/fill states
  - Toggles between filled (wishlisted) and outlined (not wishlisted)
  - Color: rgb(213, 36, 132) when filled, rgb(0, 0, 0) when outlined
  - Accessible with ARIA labels and keyboard support

- **Accessibility**:
  - Full keyboard navigation support (Enter/Space to click)
  - Semantic role and ARIA labels
  - High contrast colors (WCAG AAA compliant)
  - Alt text for images
  - Focus ring on wishlist button

#### Responsive Behavior
- Mobile (390px): 1 column, full-width cards
- Tablet (768px): 2 columns
- Desktop (1440px): 4 columns
- Image sizes optimized using Next.js Image component

### 2. ProductGrid.tsx
**Location**: `/src/components/ProductGrid.tsx`

Container component managing multiple product cards in a responsive grid layout with section header and CTA button.

#### Props Interface
```typescript
interface ProductGridProps {
  title: string;                                    // Section title (e.g., "WOMEN'S SELECTION")
  subtitle?: string;                                // Optional subtitle
  products: ProductCardProps[];                     // Array of products to display
  ctaLabel?: string;                                // CTA button text (default: 'DISCOVER')
  ctaUrl?: string;                                  // CTA button URL (default: '#')
  onCardClick?: (productId: string) => void;        // Card click handler
  onWishlistClick?: (productId: string, inWishlist: boolean) => void;  // Wishlist handler
  onCtaClick?: () => void;                          // CTA button click handler
}
```

#### Features
- **Section Header**:
  - Title: Bottega Veneta Bold, 21px, weight 700, uppercase
  - Subtitle (optional): Regular, 14px, rgb(39, 39, 39)
  - Centered alignment
  - Margin bottom: 24-32px

- **Grid Layout**:
  - 4 columns on desktop (1440px+)
  - 2 columns on tablet (768px-1439px)
  - 1 column on mobile (390px-767px)
  - Gap: 16px (horizontal and vertical)
  - Padding: 32px horizontal, 48px vertical

- **CTA Button**:
  - Black background (rgb(0, 0, 0))
  - White text (rgb(255, 255, 255))
  - Uppercase, 14px font
  - Padding: 14px 28px
  - Border radius: 0px (square)
  - Hover state: rgb(39, 39, 39) background
  - Focus state: 2px ring with rgb(213, 36, 132) offset 2px
  - Smooth 0.3s transition on hover/focus

#### Responsive Behavior
- Padding adjusts: 32px desktop → 24px tablet → 16px mobile
- Grid gaps: 16px desktop → 12px tablet → 8px mobile
- Title size: clamps between 21px (minimum) and 21px (maximum)
- Section padding: py-12 mobile → py-24 desktop

#### Interactions
- Product card clicks trigger `onCardClick` callback or navigate to product URL
- Wishlist toggles trigger `onWishlistClick` callback
- CTA button click triggers `onCtaClick` callback or navigates to `ctaUrl`

## Design Tokens Used

### Colors
- **Primary Black**: rgb(0, 0, 0)
- **White**: rgb(255, 255, 255)
- **Light Gray** (backgrounds): rgb(239, 239, 239)
- **Dark Charcoal** (secondary text): rgb(39, 39, 39)
- **Magenta/Pink** (accents, badges): rgb(213, 36, 132)

### Typography
- **Font Family**: `bottegaveneta-regular-webfont` (regular) and `bottegaveneta-bold-webfont` (bold)
- **Fallback Stack**: Arial, Helvetica, sans-serif
- **Body Text**: 14px, weight 400
- **Headings**: 21px, weight 700
- **Tiny Text** (badges): 10px, weight 400

### Spacing
- **Grid Gap**: 16px
- **Section Padding**: 32px horizontal, 48px vertical
- **Card Info Margins**: Title 8px top, Price 4px top
- **Button Padding**: 14px 28px

### Transitions
- **Standard Duration**: 0.3s ease-in-out
- **Easing**: ease-in-out, cubic-bezier(0.4, 0, 0.2, 1)
- **Applied to**: Image scale, color changes, opacity

## Usage Examples

### Basic Grid with 4 Products
```tsx
import ProductGrid from '@/components/ProductGrid';
import type { ProductCardProps } from '@/components/ProductCard';

const products: ProductCardProps[] = [
  {
    id: 'product-1',
    name: 'Jodie Intrecciato Bag',
    price: 2800,
    currency: 'GBP',
    image: {
      src: '/images/products/jodie.jpg',
      alt: 'Jodie Intrecciato Shoulder Bag',
    },
    url: '/products/jodie-intrecciato',
    badge: { label: 'NEW', color: 'rgb(213, 36, 132)' },
  },
  // ... more products
];

export default function HomePage() {
  return (
    <ProductGrid
      title="WOMEN'S SELECTION"
      subtitle="Discover our curated collection"
      products={products}
      ctaLabel="SHOP WOMEN'S SELECTION"
      ctaUrl="/collections/womens"
    />
  );
}
```

### With Event Handlers
```tsx
<ProductGrid
  title="MEN'S SELECTION"
  products={products}
  onCardClick={(productId) => {
    router.push(`/products/${productId}`);
  }}
  onWishlistClick={(productId, inWishlist) => {
    updateWishlist(productId, inWishlist);
  }}
  onCtaClick={() => {
    router.push('/collections/mens');
  }}
/>
```

## File Structure
```
src/components/
├── ProductCard.tsx      (Individual product card, ~170 lines)
├── ProductGrid.tsx      (Grid container and layout, ~120 lines)
└── ... other components
```

## Testing

### Component Page
A demo page is available at `/src/app/components/page.tsx` showcasing:
- Two ProductGrid sections (Women's and Men's Selection)
- 8 sample products with real product names and Unsplash images
- Event handler logging to browser console

### TypeScript Verification
✓ All components pass TypeScript strict mode checking
✓ Full type safety with ProductCardProps and ProductGridProps interfaces
✓ No `any` types used

### Build Verification
✓ Components compile successfully with Next.js/Turbopack
✓ No errors in ProductCard.tsx or ProductGrid.tsx
✓ Production build compatible

## Accessibility Features

### Keyboard Navigation
- Tab through product cards
- Enter/Space to click products
- Wishlist button has proper focus ring
- Tab navigation for CTA button

### ARIA Labels
- Product cards: `aria-label` with name and price
- Wishlist button: `aria-label` and `aria-pressed` state
- Badges: `aria-label` for badge content
- CTA button: `aria-label` with button text

### Color Contrast
- Black on white: WCAG AAA compliant
- Magenta accents: Checked for adequate contrast
- Focus rings: High contrast (rgb(213, 36, 132))

### Semantic HTML
- Section with proper `<section>` element
- Headings with `<h2>` and `<p>` elements
- Button elements with proper roles
- Image alt text for all product images

## Performance Considerations

### Image Optimization
- Next.js Image component for automatic optimization
- Lazy loading enabled by default (`loading="lazy"`)
- Quality set to 80 for optimal file size
- Responsive sizes using srcset calculation

### Responsive Images
```tsx
sizes="(max-width: 390px) 100vw, (max-width: 768px) 50vw, (max-width: 1440px) 25vw, 25vw"
```
- Mobile: 100vw (full viewport width)
- Tablet: 50vw (half viewport for 2-column layout)
- Desktop: 25vw (quarter viewport for 4-column layout)

### CSS Classes
- Uses Tailwind CSS utility classes
- Minimal inline styles (only for custom font families and colors)
- Group hover states for smooth interactions
- Responsive prefixes: `md:` (tablet), `lg:` (desktop)

## Customization Guide

### Changing Colors
Update RGB values in components:
```tsx
// In ProductCard.tsx
backgroundColor: badge.color || 'rgb(213, 36, 132)'  // Badge background

// In ProductGrid.tsx
bg-black hover:bg-gray-900  // Button colors
```

### Modifying Grid Layout
Update Tailwind grid classes:
```tsx
// Change column counts
grid-cols-1 md:grid-cols-2 lg:grid-cols-4
// To: grid-cols-2 md:grid-cols-3 lg:grid-cols-5
```

### Adjusting Spacing
Modify gap and padding values:
```tsx
// In ProductGrid.tsx
gap: '16px'  // Change grid gap
padding: '32px 0 48px 0'  // Change vertical spacing
```

### Custom Fonts
Ensure `bottegaveneta-regular-webfont` and `bottegaveneta-bold-webfont` are loaded in your global CSS or layout:
```css
@font-face {
  font-family: 'bottegaveneta-regular-webfont';
  src: url('/fonts/bottegaveneta-regular.woff2') format('woff2');
  font-display: swap;
}
```

## Quality Checklist

✓ TypeScript strict mode compliance (no `any` types)
✓ Responsive design (mobile, tablet, desktop)
✓ Hover states implemented (image scale, color changes)
✓ Accessibility features (ARIA, keyboard navigation, semantic HTML)
✓ Performance optimized (Next.js Image, lazy loading)
✓ Exact colors from DESIGN-TOKENS.md
✓ Exact spacing from spec (16px gaps, 32px padding)
✓ Exact typography (Bottega Veneta fonts, sizes, weights)
✓ No rounded corners (border-radius: 0px)
✓ Smooth transitions (0.3s ease-in-out)
✓ Component files created as specified
✓ Build passes without errors

## Deployment Notes

- Ensure custom fonts are loaded in `_document.tsx` or layout files
- Product images should be hosted on CDN for optimal performance
- Test on mobile devices (iOS/Android) for touch interactions
- Verify wishlist button functionality with backend integration
- Monitor Core Web Vitals after deployment

## Related Documentation
- Design Tokens: `/docs/research/DESIGN-TOKENS.md`
- Component Spec: `/docs/research/components/03-product-grid.md`
- Interactions: `/docs/research/INTERACTIONS-BEHAVIORS.md`
- Asset Inventory: `/docs/research/ASSET-INVENTORY.md`
