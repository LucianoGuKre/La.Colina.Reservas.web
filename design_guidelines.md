# Design Guidelines: La Colina Cabin Rental Website

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Airbnb's hospitality-focused design with Booking.com's trust-building elements, adapted for a boutique mountain cabin rental experience. The design emphasizes natural beauty, warmth, and authentic Argentine hospitality.

## Core Design Principles
- **Nature-First**: Design reflects the mountain setting of Potrero de los Funes through earthy tones and organic elements
- **Trust & Transparency**: Clear pricing, visible amenities, direct communication channels
- **Effortless Booking**: Streamlined search-to-reservation flow with minimal friction
- **Mobile-First**: Given the tourism context, mobile experience is paramount

## Color Palette

### Primary Colors (Dark Mode)
- **Forest Green**: 152 65% 35% (primary brand, CTAs, headers)
- **Mountain Green**: 152 55% 45% (secondary buttons, accents)
- **Deep Earth**: 150 20% 25% (text on light backgrounds)

### Primary Colors (Light Mode)
- **Forest Green**: 152 70% 30% (primary brand, CTAs)
- **Sage Green**: 152 40% 92% (backgrounds, subtle sections)
- **Sky Blue**: 200 60% 95% (secondary backgrounds)

### Accent Colors
- **WhatsApp Green**: 142 70% 49% (WhatsApp CTAs only)
- **Instagram Gradient**: 340 75% 55% to 270 70% 55% (Instagram button only)
- **Warm Amber**: 35 80% 60% (promotional banners, "special offer" highlights)

### Neutral System
- White backgrounds for content cards
- 0 0% 40% for body text
- 0 0% 60% for secondary text
- 0 0% 85% for borders and dividers

## Typography

**Font Families** (via Google Fonts CDN):
- **Display/Headers**: 'Montserrat' (weights: 700, 800) - strong, confident, modern
- **Body Text**: 'Inter' (weights: 400, 500, 600) - clean, highly readable
- **Accent/Prices**: 'Montserrat' (weight: 700) - maintains brand consistency

**Type Scale**:
- Hero Heading: text-5xl md:text-6xl (Montserrat 800)
- Section Headings: text-3xl md:text-4xl (Montserrat 700)
- Card Titles: text-xl md:text-2xl (Montserrat 700)
- Body: text-base (Inter 400)
- Captions: text-sm (Inter 500)

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistency
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Element gaps: gap-4, gap-6, gap-8
- Container max-width: max-w-7xl

**Grid Strategy**:
- Hero: Full-width with max-w-6xl inner content
- Search Form: 1-column mobile, 4-column desktop
- Cabin Cards: 1-col mobile, 2-col tablet, 3-col desktop
- Amenities: 2-col mobile, 3-col tablet, 6-col desktop
- Contact: 1-col mobile, 2-col desktop (centered, max-w-2xl)

## Hero Section Design

**Large Hero Image**: YES - Full-width immersive hero (h-[70vh] md:h-[80vh])

**Hero Image Description**: Panoramic photograph of mountain cabins at sunset in Potrero de los Funes - warm golden hour lighting illuminating wooden cabin exteriors with the lake and mountains in background. Should evoke tranquility, natural beauty, and vacation aspirations. Overlay with subtle gradient (from transparent to green-900/40) for text legibility.

**Hero Content**:
- Logo and site name (top-left, white text)
- Compelling headline: "Tu Refugio en las Sierras de San Luis" (centered, text-5xl, white, Montserrat 800)
- Subheading: "Cabañas frente al lago en Potrero de los Funes" (text-xl, white/90)
- Embedded search form (glass-morphism card with backdrop-blur-md, bg-white/20)
- Trust indicator: "Reservá directo por WhatsApp - Sin comisiones" (text-sm, white)

## Component Library

### Navigation Header
- White background (sticky on scroll)
- Logo + location on left
- WhatsApp and Instagram icons on right (md+ screens)
- Border-bottom: 4px solid forest green

### Search Form Card
- Glass-morphism design (in hero) OR solid white card (below hero)
- Date inputs with calendar icons
- Guest selector dropdown
- Primary CTA button (gradient from forest to mountain green)
- Clear error states for missing dates

### Cabin Cards
- White background, rounded-xl, shadow-lg
- Image aspect ratio: 16:9
- Price badge: absolute top-right, forest green background
- Hover: transform scale-105, shadow-2xl transition
- CTA: Full-width WhatsApp button with phone icon

### Amenities Grid
- Circular icon containers (white bg, shadow-md)
- Icons: 32px, forest green
- 2-col mobile → 6-col desktop
- Background: Sage green gradient section

### Promotional Banner
- Full-width, gradient background (forest to mountain green)
- Centered text with emoji visual interest
- Text: white with green-100 subtext
- Rounded-2xl, shadow-xl

### Contact Section
- Two-column button layout (WhatsApp + Instagram)
- Buttons include icon + two-line text (label + detail)
- WhatsApp: green gradient, Instagram: pink-purple gradient
- Reassurance text below: "Respondemos en minutos"

### Map Section
- Full-width embedded Google Maps iframe
- Rounded-xl container with shadow
- Height: 400px desktop, 300px mobile
- Preceded by section heading with map pin icon

## Images

**Required Images**:
1. **Hero Image**: Mountain cabin landscape at golden hour (described above) - Full-width hero section
2. **Cabin Photos**: Three high-quality images from Unsplash (already specified in code) showing different cabin types - exterior and interior shots emphasizing comfort and nature connection
3. **Optional Gallery**: Consider adding a "Nuestras Instalaciones" carousel showing pool, BBQ areas, lake views, interior details

**Image Treatment**:
- All images: object-cover with rounded corners
- Lazy loading for performance
- Subtle overlay on hero (green-900/30) for text contrast
- No filters on cabin cards - authentic photography

## Responsive Behavior

- **Mobile (< 768px)**: Single column, stacked sections, full-width CTAs, simplified nav
- **Tablet (768px - 1024px)**: 2-column cabin grid, 2-column contact, optimized spacing
- **Desktop (1024px+)**: Full 3-column cabin grid, 6-column amenities, spacious layouts

## Key Interactions

- Search button: Validates dates before showing results, friendly alert if incomplete
- Cabin cards: Smooth hover scale effect, shadow elevation
- WhatsApp buttons: Pre-fill messages with booking details, open in new tab
- Date inputs: Min date = today, checkout min = checkin date
- Map: Allow fullscreen, smooth zoom interactions

## Trust Elements

- Prominent pricing transparency (no hidden fees messaging)
- Direct contact methods (no registration required)
- "Multi-night discount" promotional messaging
- Visible location and Instagram social proof
- All amenities clearly listed upfront
- Response time promise in contact section