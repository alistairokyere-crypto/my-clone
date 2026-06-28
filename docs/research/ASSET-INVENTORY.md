# Asset Inventory & Resources

## Fonts

### Custom Brand Fonts (Required)
Must be obtained from Bottega Veneta or Kering CDN:

1. **bottegaveneta-regular-webfont**
   - Weight: 400 (normal)
   - Used for: Body text, regular headings, links
   - File formats needed: WOFF2, WOFF

2. **bottegaveneta-bold-webfont**
   - Weight: 700 (bold)
   - Used for: Section titles, prominent headings, emphasis
   - File formats needed: WOFF2, WOFF

### Fallback Fonts
- Arial (system font, always available)
- Helvetica (system font, macOS)
- sans-serif (generic fallback)

### Font CDN URL (from live site)
```
https://www.bottegaveneta.com/on/demandware.static/...
```
(Verify exact CDN path on live site)

### Font Loading Strategy
```css
@font-face {
  font-family: 'bottegaveneta-regular-webfont';
  src: url('/fonts/bottegaveneta-regular.woff2') format('woff2'),
       url('/fonts/bottegaveneta-regular.woff') format('woff');
  font-weight: 400;
  font-display: swap; /* Show fallback while loading */
}

@font-face {
  font-family: 'bottegaveneta-bold-webfont';
  src: url('/fonts/bottegaveneta-bold.woff2') format('woff2'),
       url('/fonts/bottegaveneta-bold.woff') format('woff');
  font-weight: 700;
  font-display: swap;
}
```

## Icons

### Required Icons
All should be created as React components in `src/components/icons/`:

1. **Search** - Magnifying glass
2. **Account** - Person / user profile
3. **Wishlist** - Heart outline + filled variant
4. **Cart/Bag** - Shopping bag
5. **Close** - X or cross
6. **Menu** - Hamburger (3 lines)
7. **ChevronLeft** - Left arrow for carousel
8. **ChevronRight** - Right arrow for carousel
9. **Logo** - Bottega Veneta brand mark (SVG)

### Social Media Icons (Footer)
- Instagram
- Facebook
- Twitter/X
- Pinterest
- YouTube
- TikTok

### Icon Properties
- **Size**: 20-24px (standard), 16-20px (footer)
- **Color**: rgb(0, 0, 0) (default), rgb(255, 255, 255) (on dark)
- **Stroke Width**: 2px (for outline icons)
- **Format**: SVG components (React)

### Icon Component Template
```tsx
// src/components/icons/SearchIcon.tsx
export function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      {/* SVG path */}
    </svg>
  )
}
```

## Images

### Hero Section Images
- **Quantity**: 1 primary hero image (may rotate)
- **Dimensions**: 1920x1080 minimum (or responsive srcset)
- **Format**: JPG with WebP alternative
- **Content**: Person wearing Bottega Veneta clothing
- **Optimization**: Compressed for web (~200-300KB)

### Product Grid Images
- **Quantity**: 20-40+ product images (for homepage showcase)
- **Dimensions**: Multiple sizes (thumbnail, medium, large)
- **Format**: JPG with WebP alternative
- **Aspect Ratio**: Square (1:1) or 4:5 (portrait)
- **Optimization**: Thumbnail ~50KB, medium ~100KB

### Carousel Card Images
- **Quantity**: 5-10 cards per carousel section
- **Dimensions**: 350x350px minimum
- **Format**: JPG with WebP
- **Content**: Product images, lifestyle shots
- **Optimization**: ~100-150KB each

### Logo/Branding
- **Bottega Veneta Logo**: SVG format
- **Favicon**: 32x32 PNG + 192x192 + 512x512 for PWA
- **Social Share Image**: 1200x630px for OG tags
- **Apple Touch Icon**: 180x180px

### Image Optimization Strategy
```tsx
import Image from 'next/image'

<Image
  src="/images/product.jpg"
  alt="Product name"
  width={400}
  height={500}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  priority={false}
  loading="lazy"
  quality={80}
/>
```

## Videos (if applicable)

### Product Showcase Video
- **Format**: MP4 (H.264) with WebM fallback
- **Duration**: 15-30 seconds
- **Aspect Ratio**: 16:9 (landscape)
- **Size**: Optimized for web (~2-5MB)
- **Autoplay**: Likely muted on autoplay
- **Controls**: Play/pause visible

## SVG Assets

### Navigation Arrows
```svg
<!-- ChevronLeft -->
<svg viewBox="0 0 24 24">
  <polyline points="15 18 9 12 15 6"></polyline>
</svg>

<!-- ChevronRight -->
<svg viewBox="0 0 24 24">
  <polyline points="9 18 15 12 9 6"></polyline>
</svg>
```

### Heart Icon
```svg
<!-- Heart Outline -->
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
</svg>

<!-- Heart Filled -->
<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
</svg>
```

## Directory Structure for Assets

```
public/
├── fonts/
│   ├── bottegaveneta-regular.woff2
│   ├── bottegaveneta-regular.woff
│   ├── bottegaveneta-bold.woff2
│   └── bottegaveneta-bold.woff
├── images/
│   ├── hero/
│   │   ├── hero-main.jpg
│   │   └── hero-main.webp
│   ├── products/
│   │   ├── product-1.jpg
│   │   ├── product-1.webp
│   │   └── ... (40+ more)
│   ├── carousel/
│   │   ├── card-1.jpg
│   │   └── ... (10+ more)
│   ├── logo.svg
│   └── favicon.ico
├── videos/
│   ├── product-showcase.mp4
│   └── product-showcase.webm
└── seo/
    ├── favicon-32x32.png
    ├── favicon-192x192.png
    ├── favicon-512x512.png
    ├── apple-touch-icon.png
    └── og-image.jpg

src/
└── components/
    └── icons/
        ├── SearchIcon.tsx
        ├── AccountIcon.tsx
        ├── WishlistIcon.tsx
        ├── CartIcon.tsx
        ├── CloseIcon.tsx
        ├── MenuIcon.tsx
        ├── ChevronLeftIcon.tsx
        ├── ChevronRightIcon.tsx
        ├── LogoIcon.tsx
        └── social/
            ├── InstagramIcon.tsx
            ├── FacebookIcon.tsx
            ├── TwitterIcon.tsx
            ├── PinterestIcon.tsx
            ├── YouTubeIcon.tsx
            └── TikTokIcon.tsx
```

## Data Structure for Products

### Product Card Data
```typescript
interface Product {
  id: string
  name: string
  price: number
  currency: string // 'GBP'
  image: {
    src: string
    alt: string
    width: number
    height: number
  }
  url: string
  badge?: {
    label: string // 'NEW', 'SALE', etc.
    color: string
  }
  inWishlist?: boolean
}
```

### Grid Section Data
```typescript
interface GridSection {
  id: string
  title: string
  subtitle?: string
  products: Product[]
  ctaLabel?: string
  ctaUrl?: string
}
```

### Carousel Card Data
```typescript
interface CarouselCard {
  id: string
  image: {
    src: string
    alt: string
  }
  title: string
  description?: string
  url?: string
}
```

## Content Strings (for i18n later)

### Navigation Menu Items
```
New
Highlights
Barbara
Andiamo
Woven Mycelium
Charlotte
Travel edit
Bags
Shoes
Accessories
```

### Section Titles
```
IL MIO
DISCOVER LAUREN
RESORT
WOMEN'S SELECTION
MEN'S SELECTION
ALTA COLLECTION
DISCOVER THE NEW FRAGRANCES
CERTIFICATE OF CRAFT
PERSONALISATION
MAKE AN APPOINTMENT
```

### CTA Button Labels
```
DISCOVER
SHOP NOW
SHOP WOMEN'S SELECTION
SHOP MEN'S SELECTION
BROWSE COLLECTION
LEARN MORE
SUBSCRIBE
```

### Footer Links
```
CUSTOMER SERVICE
- Contact Us
- Shipping & Returns
- Size Guide
- Care Guide
- Store Locator
- Personalisation
- VIP Services

COMPANY
- About Us
- Careers
- Press
- Sustainability
- Accessibility

LEGAL
- Cookie Settings
- Privacy Policy
- Terms & Conditions
```

## Performance Targets

### Image Sizes (estimated)
- Hero image: ~200KB (1920x1080)
- Product thumbnail: ~30KB (400x500)
- Product full: ~100KB (800x1000)
- Carousel card: ~80KB (350x350)
- Total images on page: ~5MB unoptimized → ~1-2MB optimized

### Font Sizes (estimated)
- Regular webfont: ~50-80KB
- Bold webfont: ~50-80KB
- Total font files: ~100-160KB

### Total Page Size Target
- HTML: ~50KB
- CSS: ~30KB
- JS (Next.js): ~150-200KB (production)
- Fonts: ~100KB
- Images: ~1-2MB
- **Total: ~1.5-2.5MB** (reasonable for luxury site)

## CDN Optimization

### Image CDN Strategy
```tsx
// Use cloudinary, imgix, or similar for responsive images
const imageUrl = `https://cdn.example.com/image.jpg?w=400&h=500&auto=format&q=80`

// Or use Next.js built-in Image Optimization
<Image
  src="/images/product.jpg"
  alt="Product"
  width={400}
  height={500}
  quality={80}
/>
```

### Font Loading Priority
- Use `font-display: swap` for non-blocking font load
- Load regular font first (used more)
- Load bold font second (used less)
- Ensure fallback fonts match weight/size

## Third-Party Resources

### Carousel Library
- **Embla Carousel**: Lightweight, headless
- **Swiper.js**: Feature-rich, large bundle
- **Framer Motion**: For custom animations

### UI Component Library
- **shadcn/ui**: Pre-built, headless components
- **Radix UI**: Primitives for custom designs
- **Headless UI**: Tailwind-built components

### CSS Library
- **Tailwind CSS v4**: Already configured

## Asset Checklist

- [ ] Font files (WOFF2, WOFF) downloaded
- [ ] Hero image optimized (WebP + JPG)
- [ ] Product images prepared (40+ images)
- [ ] Carousel images prepared (10+ images)
- [ ] All SVG icons created (9 core + 6 social)
- [ ] Logo SVG prepared
- [ ] Favicon generated (multiple sizes)
- [ ] Video optimized (if needed)
- [ ] OG image created (1200x630)
- [ ] Image directory structure created
- [ ] Font directory structure created
- [ ] Icons component files created

---

**Asset Inventory Complete**

Ready for Phase 2 implementation.
