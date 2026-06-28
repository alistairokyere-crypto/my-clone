# Carousel Component Integration Guide

## Quick Reference

**Component Location:** `/src/components/Carousel.tsx`
**Demo/Example:** `/src/components/CarouselDemo.tsx`
**Documentation:** `/src/components/CAROUSEL.md`

## Import

```typescript
import Carousel, { CarouselCard } from '@/components/Carousel';
```

## Basic Usage

```tsx
'use client';

import Carousel, { CarouselCard } from '@/components/Carousel';

export default function MyPage() {
  const cards: CarouselCard[] = [
    {
      id: '1',
      image: '/images/certificate-of-craft.jpg',
      title: 'Certificate of Craft',
      description: 'Discover the artistry behind every piece',
    },
    {
      id: '2',
      image: '/images/personalisation.jpg',
      title: 'Personalisation',
      description: 'Make it uniquely yours',
    },
    // ... more cards
  ];

  return (
    <Carousel
      cards={cards}
      title="Our Collections"
      cardWidth={320}
      showDots={true}
      showArrows={true}
      onCardClick={(card) => {
        // Handle card click - navigate, open modal, etc.
        console.log('Clicked:', card.id);
      }}
    />
  );
}
```

## Required Props

- **cards** (CarouselCard[]): Array of carousel items
  - id: string - unique identifier
  - image: string - image URL
  - title: string - card title
  - description?: string - optional description

## Optional Props

- **title** (string): Section heading
- **cardWidth** (number): Width of each card in pixels (default: 320)
- **showDots** (boolean): Show pagination dots (default: true)
- **showArrows** (boolean): Show prev/next buttons (default: true)
- **onCardClick** (function): Callback when card is clicked

## Styling

The component uses Tailwind CSS v4 and supports custom styling through configuration:

### Colors (from spec)
- Dots inactive: `rgb(200, 200, 200)`
- Dots active: `rgb(0, 0, 0)`
- Arrows: `rgb(0, 0, 0)`
- Card background: `rgb(239, 239, 239)`

### Modify Card Width
```tsx
<Carousel cards={cards} cardWidth={280} /> // Narrower cards
<Carousel cards={cards} cardWidth={350} /> // Wider cards
```

### Hide Navigation Elements
```tsx
<Carousel cards={cards} showArrows={false} /> // No arrows
<Carousel cards={cards} showDots={false} />   // No dots
<Carousel cards={cards} showArrows={false} showDots={false} /> // Only swipe
```

## Features

### Desktop
- 4 cards visible
- Arrow buttons to navigate
- Dot pagination
- Keyboard shortcuts (← →)

### Tablet
- 2-3 cards visible (auto-calculated)
- Arrow buttons to navigate
- Dot pagination
- Keyboard shortcuts
- Touch swipe support

### Mobile
- 1 card visible
- Swipe to navigate
- Dot pagination
- Keyboard support (when focused)
- Touch-friendly arrow buttons

## Interactions

### Click Navigation
- Previous/Next arrow buttons scroll by card count
- Arrows are disabled at start/end of carousel
- Smooth 500ms animation

### Keyboard Navigation
- Left Arrow (←): Previous slide
- Right Arrow (→): Next slide
- Tab: Focus on cards/buttons
- Enter: Activate card click handler

### Touch/Swipe
- Swipe left: Next slide
- Swipe right: Previous slide
- 50px minimum swipe threshold
- Momentum scrolling on compatible devices

### Dot Clicks
- Click any dot to jump to that slide
- Current slide dot is highlighted

## Responsive Behavior

The component automatically detects viewport width and adjusts:

```
Desktop (1440px+)  → 4 cards visible
Tablet (768px-1439px) → 2-3 cards (auto-calc)
Mobile (390px-767px)  → 1 card visible
```

Cards are recalculated on window resize.

## Accessibility

- Proper ARIA labels on all buttons
- Semantic HTML (button, nav elements)
- Keyboard-navigable without mouse
- Screen reader support
- High contrast (black on white/light gray)
- Touch-friendly sizes (minimum 32px)

## Performance

- Images lazy-load (`loading="lazy"`)
- CSS scroll-snap for smooth scrolling
- Smooth animations (CSS-based, not JS)
- Minimal re-renders with hooks
- Event listener cleanup on unmount

## Example Patterns

### With Modal/Lightbox

```tsx
const [selectedCard, setSelectedCard] = useState<CarouselCard | null>(null);

return (
  <>
    <Carousel
      cards={cards}
      onCardClick={(card) => setSelectedCard(card)}
    />
    {selectedCard && (
      <Modal card={selectedCard} onClose={() => setSelectedCard(null)} />
    )}
  </>
);
```

### With Navigation

```tsx
import { useRouter } from 'next/navigation';

export default function MyCarousel() {
  const router = useRouter();
  
  return (
    <Carousel
      cards={cards}
      onCardClick={(card) => {
        router.push(`/details/${card.id}`);
      }}
    />
  );
}
```

### Multiple Carousels

```tsx
export default function HomePage() {
  return (
    <>
      <Carousel
        cards={craftCards}
        title="Certificate of Craft"
      />
      <Carousel
        cards={personalizationCards}
        title="Personalisation"
      />
      <Carousel
        cards={appointmentCards}
        title="Make an Appointment"
      />
    </>
  );
}
```

## Troubleshooting

### Cards not visible
- Ensure images load correctly (check image URLs)
- Check container width with dev tools
- Verify card width isn't larger than container

### Swipe not working
- Component must be marked with `'use client'`
- Touch events require actual touch device or browser emulation
- Check browser's touch event support

### Arrows disabled
- Normal behavior at carousel start/end
- Use dot navigation or swipe to scroll
- This is accessibility feature to prevent empty scrolls

### Keyboard not working
- Focus on carousel area first (Tab key)
- Requires `'use client'` directive
- Some elements need explicit focus management

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## TypeScript Support

Fully typed interfaces available:

```typescript
import Carousel, { CarouselCard, CarouselProps } from '@/components/Carousel';

const props: CarouselProps = {
  cards: [],
  title: 'Test',
  // ... other props
};
```

## Notes

- Component is self-contained (no peer dependencies)
- Uses lucide-react for arrow icons (already in project)
- Tailwind CSS v4 required
- React 19+ and Next.js 16+ supported
- Production-ready - no known issues

## Support

For issues or questions, refer to:
- `CAROUSEL.md` - Full documentation
- `CarouselDemo.tsx` - Working example
- Inline code comments in `Carousel.tsx`
