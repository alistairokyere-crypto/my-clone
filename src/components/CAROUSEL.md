# Carousel Component

A fully featured, accessible horizontal scrolling carousel component for React/Next.js with arrow navigation, dot pagination, touch/swipe support, and keyboard accessibility.

## Files

- `Carousel.tsx` - Main carousel component
- `CarouselDemo.tsx` - Example usage

## Features

- **Horizontal Scrolling**: Smooth scroll snap carousel with smooth animations
- **Navigation Arrows**: Previous/Next buttons with disabled states
- **Dot Pagination**: Optional dot indicators for slide navigation
- **Touch/Swipe Support**: Full swipe gestures on mobile devices
- **Keyboard Navigation**: Arrow keys for navigation
- **Responsive Design**: Adapts to desktop (4 cards), tablet (2-3 cards), and mobile (1 card)
- **Accessibility**: ARIA labels, keyboard navigation, semantic HTML
- **TypeScript Support**: Fully typed interfaces
- **Tailwind CSS v4**: Styled with Tailwind utilities

## Props

### `CarouselProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `cards` | `CarouselCard[]` | Required | Array of carousel items |
| `title` | `string` | `undefined` | Optional section title |
| `cardWidth` | `number` | `320` | Card width in pixels |
| `showDots` | `boolean` | `true` | Show pagination dots |
| `showArrows` | `boolean` | `true` | Show navigation arrows |
| `onCardClick` | `(card: CarouselCard) => void` | `undefined` | Callback when card is clicked |

### `CarouselCard`

```typescript
interface CarouselCard {
  id: string;
  image: string;
  title: string;
  description?: string;
}
```

## Usage

### Basic Example

```tsx
import Carousel, { CarouselCard } from '@/components/Carousel';

const MyComponent = () => {
  const cards: CarouselCard[] = [
    {
      id: '1',
      image: '/path/to/image.jpg',
      title: 'Card Title',
      description: 'Card description',
    },
    // ... more cards
  ];

  return (
    <Carousel
      cards={cards}
      title="My Carousel"
      onCardClick={(card) => console.log(card)}
    />
  );
};
```

### With Custom Options

```tsx
<Carousel
  cards={cards}
  title="Featured Items"
  cardWidth={280}
  showDots={true}
  showArrows={true}
  onCardClick={handleCardClick}
/>
```

## Styling

The component uses Tailwind CSS v4 for all styling and follows the Bottega Veneta specification:

### Colors
- **Inactive Dot**: `rgb(200, 200, 200)`
- **Active Dot**: `rgb(0, 0, 0)`
- **Arrow Icon**: `rgb(0, 0, 0)`
- **Card Background**: `rgb(239, 239, 239)`
- **Text Overlay**: Black with gradient

### Dimensions
- **Card Min Width**: 280-350px (configurable via `cardWidth`)
- **Gap**: 16px (1rem)
- **Padding**: 32px (2rem) on sides
- **Arrow Size**: 32px
- **Dot Size**: 12px (0.75rem)

### Interactions
- **Smooth Scroll**: 500ms animation duration
- **Hover Effects**: Brightness reduction on cards, opacity change on arrows
- **Disabled State**: Opacity 0.3, cursor not-allowed
- **Swipe Threshold**: 50px

## Responsive Behavior

### Desktop (1440px+)
- 4 cards visible
- Arrows and dots visible
- Scroll by card count (4 cards per click)

### Tablet (768px-1439px)
- 2-3 cards visible
- Arrows and dots visible
- Scroll adjusts based on container width

### Mobile (390px-767px)
- 1 card visible
- Arrows optional (can be hidden or smaller)
- Swipe to navigate
- Dots for navigation

## Keyboard Navigation

- **Left Arrow**: Previous slide
- **Right Arrow**: Next slide
- **Tab**: Focus on cards and buttons
- **Enter**: Activate card click handler

## Accessibility

- Semantic HTML with proper button elements
- ARIA labels on all interactive elements
- Keyboard navigation support
- Proper focus management
- Touch-friendly button sizes (32px minimum)
- High contrast (black on white/light gray)

## Implementation Details

### Scroll Position Calculation
```
scrollPosition = index * (cardWidth + gap) - padding
```

### Visible Cards Calculation
```
cardsPerView = Math.floor((containerWidth - padding) / (cardWidth + gap))
```

### Swipe Detection
- Threshold: 50px minimum swipe distance
- Left swipe: Next slide
- Right swipe: Previous slide

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Touch-enabled devices (iOS, Android)
- Keyboard accessibility

## Performance Considerations

- **Lazy Loading**: Images use `loading="lazy"`
- **Smooth Scrolling**: CSS `scroll-behavior: smooth`
- **Snap Points**: CSS `snap-x snap-mandatory` for smooth snapping
- **Debounced Resize**: Recalculates visible cards on window resize

## Examples

See `CarouselDemo.tsx` for a complete working example with sample data.

## Notes

- Card images should be optimized for web (recommended dimensions: 400x400px)
- The component handles responsive sizing automatically
- Arrow buttons are disabled at carousel start/end
- Dots show current position and are clickable
- Touch events automatically enable swipe navigation
