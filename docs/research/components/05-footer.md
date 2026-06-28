# Footer Component Specification

## Overview
Multi-column footer with brand information, navigation links, customer service, legal links, and social media. Spans full width at bottom of page.

## Footer Container

### Layout & Structure
- **Display**: Grid or Flex
- **Layout**: 4-5 columns (desktop), 2 columns (tablet), 1 column (mobile)
- **Width**: 100%
- **Background**: rgb(21, 27, 23) or rgb(0, 0, 0) (dark)
- **Padding**: 48px 32px (desktop), 32px 16px (tablet), 24px 16px (mobile)
- **Gap**: 24px between columns
- **Border Top**: Optional subtle border

## Footer Columns

### Column 1: Brand / About
- **Title**: "ABOUT", "BOTTEGA VENETA", or logo
- **Content**: 
  - Logo image (optional)
  - Brand tagline (optional)
  - Brief description

#### Typography
- **Title Font**: `bottegaveneta-bold-webfont`
- **Title Size**: 14px
- **Title Weight**: 700
- **Title Color**: rgb(255, 255, 255)
- **Title Text Transform**: Uppercase
- **Margin Bottom**: 12px

- **Text Font**: `bottegaveneta-regular-webfont`
- **Text Size**: 12px
- **Text Weight**: 400
- **Text Color**: rgb(136, 136, 136) or rgb(255, 255, 255) with 0.7 opacity
- **Line Height**: 18px
- **Margin**: 8px 0

### Column 2: Customer Service
**Title**: "CUSTOMER SERVICE" or similar

**Links** (vertical list):
- Contact Us
- Shipping & Returns
- Size Guide
- Care Guide
- Store Locator
- Personalisation
- VIP Services

#### Link Styling
- **Font**: `bottegaveneta-regular-webfont`, 12px, 400
- **Color**: rgb(136, 136, 136)
- **Hover Color**: rgb(255, 255, 255)
- **Transition**: 0.2s ease
- **Line Height**: 18px
- **Margin**: 8px 0

### Column 3: Company / About Links
**Title**: "COMPANY", "ABOUT US", or "KERING"

**Links** (vertical list):
- About Us
- Careers
- Press
- Sustainability
- Accessibility
- Cookie Settings
- Privacy Policy
- Terms & Conditions

### Column 4: Social Media
**Title**: "FOLLOW US" or "CONNECT"

**Social Icons**:
- Instagram
- Facebook
- Twitter/X
- Pinterest
- YouTube
- TikTok

#### Social Icon Styling
- **Size**: 16-20px
- **Color**: rgb(136, 136, 136)
- **Hover Color**: rgb(255, 255, 255)
- **Transition**: 0.2s ease
- **Gap**: 12px between icons
- **Display**: Flex, horizontal

### Column 5: Newsletter (optional)
**Title**: "SUBSCRIBE" or "NEWSLETTER"

**Email Input**:
- **Width**: 100% (full column width)
- **Height**: 40px
- **Background**: rgba(255, 255, 255, 0.1)
- **Border**: 1px solid rgb(136, 136, 136)
- **Padding**: 8px 12px
- **Font Size**: 12px
- **Color**: rgb(255, 255, 255)
- **Placeholder Color**: rgb(136, 136, 136)

**Submit Button**:
- **Text**: "SUBSCRIBE" or "SIGN UP"
- **Background**: rgb(255, 255, 255) or rgb(0, 0, 0)
- **Color**: rgb(0, 0, 0) or rgb(255, 255, 255)
- **Width**: 100%
- **Height**: 40px
- **Margin Top**: 8px
- **Border Radius**: 0px
- **Cursor**: pointer
- **Font**: 12px, 700

**Checkbox**:
- **Text**: "I agree to the privacy policy"
- **Font Size**: 10px
- **Margin Top**: 8px
- **Color**: rgb(136, 136, 136)

## Bottom Footer Strip

### Copyright Section
- **Text**: "© [Year] Bottega Veneta. All rights reserved."
- **Font**: 10px, regular
- **Color**: rgb(136, 136, 136)
- **Background**: rgb(0, 0, 0) (darker)
- **Padding**: 16px 32px
- **Margin Top**: 24px
- **Border Top**: 1px solid rgb(43, 51, 63)

### Payment Methods (optional)
- **Icon Display**: Flex, centered
- **Icons**: Visa, Mastercard, Amex, PayPal
- **Size**: 24-30px
- **Gap**: 12px

## Responsive Behavior

### Desktop (1440px)
- 4-5 columns in grid
- All content visible
- Newsletter signup visible

### Tablet (768px)
- 2 columns
- Newsletter may move to top or separate row
- Adjusted padding

### Mobile (390px)
- 1 column (stacked vertically)
- Full width content
- Collapsible sections (possible accordion)
- Reduced padding

## Interactions

### Link Hover
- Color change from gray (rgb(136, 136, 136)) to white (rgb(255, 255, 255))
- Smooth transition (0.2s)
- Text underline (optional)

### Email Input Focus
- **Border Color**: rgb(255, 255, 255)
- **Outline**: None
- **Box Shadow**: Optional subtle glow

### Button Hover
- Opacity or background color change
- Cursor change to pointer

### Social Icon Hover
- Scale up slightly (1 to 1.1) or color change
- Smooth transition

## Component Files Needed
- `Footer.tsx` - Main footer container
- `FooterColumn.tsx` - Column layout
- `FooterLinks.tsx` - Link list group
- `SocialLinks.tsx` - Social media icons
- `NewsletterSignup.tsx` - Email signup form

## CSS Classes/Tailwind
- `bg-gray-900` or `bg-black`
- `text-white`
- `text-gray-400`
- `grid grid-cols-4 md:grid-cols-2 sm:grid-cols-1`
- `gap-8`
- `hover:text-white transition-colors`
- `uppercase tracking-widest`

## Notes
- Footer background should have good contrast with white text
- All links should be semantic (use <a> tags)
- Newsletter form needs proper validation
- Social links should open in new tabs
- Consider collapsible sections on mobile (click to expand)
- Privacy/Legal links are important for compliance
- Currency/region selector may be present
- Copyright year should be dynamic (current year)

## Links to Verify on Live Site
- All customer service links
- Social media URLs
- Newsletter signup backend
- Payment method icons
- Language/region switcher (if present)
