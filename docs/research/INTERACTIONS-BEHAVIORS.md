# Bottega Veneta Homepage - Interactions & Behaviors

## Page-Level Interactions

### Scroll Behavior
- **Smooth Scroll**: Check if `scroll-behavior: smooth` is applied
- **No Parallax**: Hero image appears to scroll at normal rate (not parallax)
- **No Scroll Snap**: No snap-to-section behavior observed
- **Lazy Loading**: Images load as they approach viewport (data-src attributes)

### Scroll Events
- **Header**: May add shadow on scroll down
- **Sticky Header**: Verify if header stays fixed or scrolls off-screen
- **Section Animations**: Text/images may fade in as they enter viewport (check for Intersection Observer)

## Navigation Interactions

### Main Navigation Menu

#### Hover Behavior
- **Nav Items**: Color change or underline on hover
- **Text Color**: rgb(0, 0, 0) → rgb(39, 39, 39)
- **Underline**: May appear below text
- **Transition**: 0.2-0.3s smooth

#### Click Behavior
- **Dropdown**: Opens submenu with categories
- **Navigation**: Links navigate to category pages
- **External**: Some links may open in new tabs

#### Mobile Menu
- **Hamburger Icon**: Appears on mobile (390px breakpoint)
- **Menu Toggle**: Click opens full-screen or slide-in menu
- **Overlay**: Dark overlay may appear behind menu
- **Close**: X button or click outside to close
- **Animation**: Slide in from left/top or fade in
- **Duration**: 0.3s smooth

### Search Box

#### Behavior
- **Icon Click**: Opens search modal/input
- **Input Field**: Full width, dark text on light background
- **Placeholder**: Gray text hint
- **Autocomplete**: Likely has predictive search
- **Results**: Modal or dropdown with results
- **Close**: X button or Escape key closes search

### Account / Login

#### Behavior
- **Icon Click**: Opens dropdown or modal
- **Options**: Login, Sign Up, Account Dashboard
- **Authentication**: May use OAuth or custom form
- **Persistent**: Session state may be remembered

### Wishlist / Heart

#### Behavior
- **Icon Click**: Toggle favorite status
- **Visual Feedback**: Outline → Filled heart
- **Color Change**: Gray → Pink (rgb(213, 36, 132))
- **Count Badge**: Number of items in wishlist
- **Persistence**: Likely saved to user account or localStorage

### Shopping Cart

#### Behavior
- **Icon Click**: Opens cart drawer or modal
- **Mini Cart**: Shows recent items added
- **Quantity Badge**: Red/pink badge with item count
- **Checkout**: Link to checkout page
- **Empty State**: Message if no items
- **Persist**: Cart items saved (session/localStorage/backend)

## Product Card Interactions

### Hover Effects

#### Image Hover
- **Brightness**: 100% → 95% (slight darkening)
- **Scale**: 1 → 1.02-1.05 (subtle zoom)
- **Transition**: 0.3s smooth
- **Cursor**: pointer (indicates clickable)

#### Text Overlay (if overlaid on image)
- **Opacity**: 0 → 1 (fade in)
- **Transition**: 0.3s
- **Display**: Flex center (may appear or become visible)

#### Card Container Hover
- **Box Shadow**: Optional shadow appears
- **Background**: May lighten slightly
- **Elevation**: Appears to lift off page

### Click Behavior
- **Product Click**: Navigate to product detail page
- **Add to Bag**: Button may appear on hover (click adds to cart)
- **Quick View**: Modal opens with product details (verify on live site)

### Wishlist / Heart Icon (on Card)
- **Position**: Top right corner
- **Click**: Toggle favorite (outline → filled)
- **Stop Propagation**: Click heart doesn't navigate to product
- **Color**: Gray → Pink (rgb(213, 36, 132))

## Carousel Interactions

### Arrow Navigation

#### Previous Arrow
- **Click**: Scroll carousel left by 1 card or viewport
- **Animation**: Smooth scroll over 0.3-0.5s
- **Disabled State**: Grayed out when at start
- **Opacity**: 0.3 when disabled
- **Cursor**: pointer (normal) or not-allowed (disabled)

#### Next Arrow
- **Click**: Scroll carousel right by 1 card
- **Animation**: Smooth scroll over 0.3-0.5s
- **Disabled State**: Grayed out when at end
- **Opacity**: 0.3 when disabled

### Arrow Hover
- **Color**: rgb(136, 136, 136) → rgb(0, 0, 0)
- **Opacity**: 0.5 → 1
- **Scale**: 1 → 1.05 (optional)
- **Transition**: 0.2s

### Card Click
- **Navigate**: Goes to detail page or category
- **Modal**: May open image in lightbox
- **Behavior**: Verify on live site

### Touch / Swipe (Mobile)
- **Horizontal Drag**: Drag card left/right to scroll
- **Snap**: Snaps to card on release (if scroll-snap enabled)
- **Momentum**: Native browser momentum scrolling
- **Single Touch**: One finger scroll (not multi-touch)

### Pagination Dots (if present)

#### Dot Click
- **Navigate**: Scroll carousel to show clicked dot's card
- **Animation**: Smooth scroll to position
- **Active State**: Current dot highlighted

#### Dot Hover
- **Color**: Gray → Medium gray
- **Scale**: 1 → 1.2 (optional)

#### Auto-advance (if carousel auto-plays)
- **Interval**: Check if carousel auto-scrolls
- **Duration**: Likely 5-10 seconds between slides
- **Pause on Hover**: May pause when user hovers

## Button Interactions

### Hover State
- **All Buttons**: 0.2-0.3s smooth transition
- **Black Buttons**:
  - Background: rgb(0, 0, 0) → rgb(39, 39, 39)
  - Text: Remains rgb(255, 255, 255)
- **White/Light Buttons**:
  - Background: rgb(255, 255, 255) → rgb(239, 239, 239)
  - Text: rgb(0, 0, 0) → rgb(39, 39, 39)

### Focus State (Keyboard)
- **Outline**: 2px solid rgb(213, 36, 132) or rgb(0, 0, 0)
- **Outline Offset**: 2px
- **Visible**: High contrast for accessibility

### Active State (Click)
- **Background**: Darkens or changes
- **Scale**: Slightly smaller (1 → 0.98)
- **Duration**: Instant or very fast (0.1s)

### Disabled State
- **Opacity**: 0.3-0.5
- **Cursor**: not-allowed
- **Pointer Events**: none
- **Text**: May be grayed out

## Form Interactions

### Input Fields
- **Focus**: Border color changes or box-shadow appears
- **Border Color**: rgb(136, 136, 136) → rgb(0, 0, 0)
- **Outline**: None (custom border)
- **Background**: May lighten on focus
- **Cursor**: text

### Input Placeholder
- **Color**: rgb(136, 136, 136) (medium gray)
- **Font Style**: normal (not italic)
- **Opacity**: 1 (visible)

### Input Error State
- **Border Color**: rgb(213, 36, 132) or red
- **Background**: Light pink or light red
- **Error Message**: Red text below field
- **Icon**: Error icon may appear

### Checkbox / Radio
- **Default**: Outlined, unchecked
- **Hover**: Slight color change
- **Checked**: Filled or marked
- **Label**: Clickable (extends click area)

## Modal / Overlay Interactions

### Open Animation
- **Duration**: 0.3s
- **Easing**: ease-in-out
- **Fade In**: Opacity 0 → 1
- **Scale**: Optional 0.95 → 1
- **Overlay**: Fade in dark overlay (rgba(0, 0, 0, 0.5))

### Close Interactions
- **X Button**: Click to close modal
- **Outside Click**: Click overlay to close (if enabled)
- **Escape Key**: Esc key closes modal
- **Close Animation**: Reverse of open (0.3s)

### Focus Management
- **Focus Trap**: Focus stays within modal (no tab outside)
- **Return Focus**: Focus returns to trigger element on close
- **Initial Focus**: First input or close button focused

## Loading States

### Image Loading
- **Placeholder**: Light gray background (rgb(239, 239, 239))
- **Skeleton**: Optional skeleton screen loader
- **Transition**: Fade in when loaded
- **Lazy Load**: Images load as they enter viewport

### Spinner / Loader (if applicable)
- **Animation**: Rotating circle or dots
- **Duration**: Infinite or until loaded
- **Color**: rgb(0, 0, 0) or rgb(213, 36, 132)
- **Size**: 24-32px

## Notification / Toast (if applicable)

### Toast Message
- **Position**: Top right or bottom right
- **Background**: Dark (rgb(0, 0, 0)) or colored
- **Text**: White text
- **Duration**: Auto-close after 3-5 seconds
- **Animation**: Fade in/out with slide
- **Dismiss**: X button to close manually

## Accessibility Interactions

### Keyboard Navigation
- **Tab Order**: Logical flow (left to right, top to bottom)
- **Focus Visible**: Clear focus indicator on all interactive elements
- **Enter Key**: Activates buttons
- **Space Key**: Toggles checkboxes/buttons
- **Arrow Keys**: Navigate carousel, radio groups, selects

### Screen Reader
- **ARIA Labels**: All icon buttons have aria-label
- **ARIA Roles**: Correct semantic roles (button, link, navigation)
- **Alt Text**: All images have descriptive alt text
- **Live Regions**: Toast/notifications marked as aria-live

## Browser API Usage

### LocalStorage (likely)
- **Cart State**: Items in cart
- **Wishlist**: Favorited items
- **User Preferences**: Currency, language, theme (if applicable)

### SessionStorage (possibly)
- **Session ID**: User session tracking
- **Form Data**: Temporary form data

### Cookies
- **Session Cookie**: User authentication
- **Tracking Cookies**: Analytics, retargeting
- **Consent**: Cookie consent preferences

### Intersection Observer
- **Lazy Loading**: Images load when visible
- **Animations**: Elements animate when scrolled into view
- **Tracking**: Section visibility for analytics

## Network Interactions

### Fetch / AJAX
- **Product Load**: Load products via API call
- **Cart Operations**: Add/remove items via XHR
- **Search**: Autocomplete search via fetch
- **Form Submission**: Newsletter, contact form via fetch

### Error Handling
- **Network Error**: Fallback UI or error message
- **Timeout**: Retry logic or user notification
- **Server Error**: Graceful error message

## External Integrations

### Third-Party Scripts
- **Analytics**: Google Analytics or similar (tracking)
- **Chat**: Customer service chat widget
- **Payment**: Stripe, PayPal integration
- **CDN**: Images, fonts from CDN

## Performance Optimizations Observed

### Code Splitting
- **Route-based**: Different JS bundles per page
- **Component-based**: Lazy load heavy components

### Image Optimization
- **Responsive Images**: srcset attribute for multiple sizes
- **Format**: WebP with fallback to JPG
- **Lazy Loading**: loading="lazy" attribute
- **Aspect Ratio**: Prevent layout shift

### Caching
- **Browser Cache**: Cache static assets
- **Service Worker**: Offline capability (if PWA)
- **API Caching**: Cache product data

## Notes
- Smooth transitions between 0.2-0.3s are standard
- Color changes use ease-in-out easing
- No complex animations observed (keeps site clean)
- Mobile-first interactions (touch-friendly sizes)
- Accessibility is important (focus states, ARIA labels)
- Dark mode not needed (intentional luxury aesthetic)
- Verify exact behaviors on live site during development
