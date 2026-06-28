# Bottega Veneta Homepage - Design Tokens

## Color Palette

### Primary Colors
- **Black (Text, primary UI)**: rgb(0, 0, 0) / #000000
- **White (Background, text on dark)**: rgb(255, 255, 255) / #FFFFFF
- **Dark Gray (Footer, secondary UI)**: rgb(21, 27, 23) / #151B17

### Neutral Colors
- **Light Gray (Backgrounds, borders)**: rgb(239, 239, 239) / #EFEFEF
- **Medium Gray (Text, icons)**: rgb(136, 136, 136) / #888888
- **Charcoal (Dark text, hover)**: rgb(43, 51, 63) / #2B333F
- **Deep Charcoal**: rgb(39, 39, 39) / #272727

### Accent Colors
- **Magenta/Pink (Sale, highlights)**: rgb(213, 36, 132) / #D52484
- **Dusty Blue (Secondary accent)**: rgb(115, 133, 159) / #73858F

### Overlay/Transparency
- **Dark Overlay (Hero)**: rgba(0, 0, 0, 0.3) to rgba(0, 0, 0, 0.9)
- **Light Overlay**: rgba(255, 255, 255, 0.8)
- **Medium Overlay**: rgba(115, 133, 159, 0.5) to rgba(115, 133, 159, 0.75)
- **Transparent**: rgba(0, 0, 0, 0) / transparent

## Typography

### Font Families
- **Primary Font (Headings, UI)**: `bottegaveneta-regular-webfont`
- **Bold Font (Headings, emphasis)**: `bottegaveneta-bold-webfont`
- **Fallback Stack**: `bottegaveneta-regular-webfont, Arial, sans-serif`
- **Web Safe Fallback**: `Arial, Helvetica, sans-serif`

### Font Sizes & Scales
- **Heading 1**: 28px-64px, weight 700
- **Heading 2**: 21px, weight 700
- **Heading 3**: 16-18px, weight 700
- **Body Text**: 14px, weight 400
- **Small Text**: 12px, weight 400
- **Tiny Text**: 10px, weight 400
- **Link**: 14px, weight 400

### Font Weights
- **Regular**: 400
- **Bold**: 700
- **No hairlines or light variants observed**

### Line Heights
- **Headings**: normal or 1 (tight)
- **Body**: 22px (or 1.57 relative)
- **Small Text**: 12-19px (variable)
- **Links**: 22px

### Letter Spacing
- **Default**: normal (no special tracking observed)
- **Headings**: normal
- **Navigation**: normal
- **Uppercase text**: May have subtle tracking (verify on live site)

### Text Styles

#### Display/Hero
- Font: Bold, 48-64px, white, centered, uppercase
- Line height: normal
- Margin bottom: 12-16px

#### Section Title
- Font: Bold, 21px, black, uppercase
- Margin bottom: 24-32px

#### Body
- Font: Regular, 14px, black/gray
- Line height: 22px

#### Small/Caption
- Font: Regular, 10-12px, gray
- Line height: 12-19px

## Spacing

### Padding/Margins (common values)
- **Extra Large**: 48px (sections)
- **Large**: 32px (padding sides, section margins)
- **Medium**: 24px (section spacing)
- **Normal**: 16px (card padding, gaps)
- **Small**: 12px (element spacing)
- **Tiny**: 8px (tight spacing)
- **Minimal**: 4px (icon/text spacing)

### Grid Gaps
- **Wide Grid Gap**: 16px
- **Narrow Grid Gap**: 8-12px
- **Column Gap**: 24px
- **Carousel Gap**: 16px

### Responsive Padding Adjustments
- **Desktop**: 32px horizontal
- **Tablet**: 24px horizontal
- **Mobile**: 16px horizontal

## Border Radius

### Values Used
- **Square (default)**: 0px (luxury aesthetic, most elements)
- **Subtle Round**: 2-4px (rare, if any)
- **No rounded corners observed** on primary elements

## Borders & Shadows

### Borders
- **None** on most elements (clean, minimalist)
- **Subtle borders**: 1px solid rgb(239, 239, 239) (dividers)
- **Dark borders**: 1px solid rgb(43, 51, 63) (on dark backgrounds)

### Shadows
- **No shadows** on most elements (flat design)
- **Possible subtle shadows** on hover (verify on live site)
- **Box shadow**: Optional on cards on hover
- **Text shadows**: Possible on hero text for readability

## Button Styles

### Primary Button
- **Background**: rgb(0, 0, 0)
- **Text Color**: rgb(255, 255, 255)
- **Border Radius**: 0px
- **Padding**: 14px 28px (or similar)
- **Font**: Regular, 14px, uppercase
- **Hover**: Background rgb(39, 39, 39), smooth transition 0.3s
- **Cursor**: pointer
- **Border**: None

### Secondary Button
- **Background**: Transparent
- **Text Color**: rgb(0, 0, 0)
- **Border**: 1px solid rgb(0, 0, 0)
- **Hover**: Background rgb(239, 239, 239)

### Link Button / Text Link
- **Background**: Transparent
- **Text Color**: rgb(0, 0, 0)
- **Underline**: None by default, appears on hover
- **Hover**: Text underline or color change
- **Cursor**: pointer

## Interactive States

### Hover (All Interactive Elements)
- **Duration**: 0.2-0.3s
- **Easing**: ease or ease-in-out
- **Changes**: Color, opacity, scale (1 to 1.02-1.05), or shadow

### Focus (Keyboard Navigation)
- **Outline**: Visible outline (2px solid rgb(213, 36, 132) or similar)
- **Box Shadow**: Optional outline
- **Duration**: Instant

### Active / Selected
- **Background**: rgb(213, 36, 132) or inverse colors
- **Text**: Inverted color
- **Indicator**: Underline or background color

### Disabled
- **Opacity**: 0.3-0.5
- **Cursor**: not-allowed
- **Pointer Events**: none

## Transitions & Animations

### Timing Functions
- **Standard Easing**: ease-in-out
- **Smooth Easing**: cubic-bezier(0.4, 0, 0.2, 1)
- **Durations**: 0.2s (fast), 0.3s (standard), 0.5s (slow)

### Common Animations
- **Color Change**: 0.2-0.3s
- **Scale/Transform**: 0.3s
- **Opacity**: 0.3s
- **Scroll Behavior**: smooth (if enabled)
- **Page Transition**: instant (no page fade)

## Breakpoints

### Responsive Sizes
- **Desktop**: 1440px and above
- **Tablet**: 768px to 1439px
- **Mobile**: 390px to 767px
- **Mobile Small**: below 390px (not prioritized)

## Specific Component Values

### Header
- **Height**: 98px (desktop), 60-70px (mobile)
- **Logo**: ~40-50px wide
- **Icon Size**: 20-24px
- **Font Size**: 14px

### Hero Section
- **Height**: 80vh (desktop), 70vh (tablet), 60vh (mobile)
- **Text Size**: 48-64px (desktop), 32-40px (mobile)
- **Overlay**: rgba(0, 0, 0, 0.3) to 0.5

### Product Grid
- **Columns**: 4 (desktop), 2 (tablet), 1 (mobile)
- **Gap**: 16px
- **Aspect Ratio**: 1/1 or 4/5

### Carousel
- **Card Min Width**: 280-350px
- **Gap**: 16px
- **Arrow Size**: 24-32px
- **Dot Size**: 8-12px

### Footer
- **Padding**: 48px 32px (desktop), 24px 16px (mobile)
- **Column Gap**: 24px
- **Font Size**: 12px (links), 10px (copyright)
- **Icon Size**: 16-20px (social)

## Accessibility

### Color Contrast
- **Black on White**: Excellent contrast (WCAG AAA)
- **White on Black**: Excellent contrast (WCAG AAA)
- **Gray on White**: Check contrast ratio (may need darker gray for AA compliance)
- **Pink/Magenta**: May need text color adjustment for contrast

### Focus States
- **Visible Focus Ring**: Essential for keyboard navigation
- **Color**: High contrast (e.g., rgb(213, 36, 132))
- **Width**: 2-3px

### Text Sizing
- **Minimum**: 12px (at least 12px for body text)
- **Scalable**: Use relative units (em, rem) where possible
- **Line Height**: Minimum 1.5 for body text (already at 1.57)

## Dark Mode
- **Not observed** on live site
- **Footer uses dark background** (intentional, not dark mode toggle)
- **No dark mode variant** needed for initial build

## CSS Variables (Recommended for Implementation)

```css
:root {
  /* Colors */
  --color-black: #000000;
  --color-white: #FFFFFF;
  --color-gray-light: #EFEFEF;
  --color-gray-medium: #888888;
  --color-gray-dark: #151B17;
  --color-accent-pink: #D52484;
  --color-accent-blue: #73858F;
  
  /* Typography */
  --font-family-primary: 'bottegaveneta-regular-webfont', Arial, sans-serif;
  --font-family-bold: 'bottegaveneta-bold-webfont', Arial, sans-serif;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  
  /* Transitions */
  --transition-fast: 0.2s ease-in-out;
  --transition-normal: 0.3s ease-in-out;
  --transition-slow: 0.5s ease-in-out;
}
```

## Notes
- Fonts are custom branded fonts (bottegaveneta-*)
- Web fonts should be optimized for performance
- Consider fallbacks if web fonts fail to load
- Color values extracted from computed styles on live site
- Some values may vary slightly between sections (verify during build)
- Luxury aesthetic emphasizes simplicity: minimal shadows, no heavy effects
- Typography hierarchy is subtle (limited size variations)
