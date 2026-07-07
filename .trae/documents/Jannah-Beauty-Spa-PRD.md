## 1. Product Overview
Jannah Beauty Spa is a premium, editorial-style multi-page website for a luxury spa in Bryanston, designed to feel “award-level” through typography, layered imagery, and scroll-driven motion.
- Primary goal: convert visitors into bookings/calls while showcasing treatments, atmosphere, and credibility
- Target audience: local Bryanston/Sandton clientele seeking premium spa experiences, gift bookings, and recurring wellness care

## 2. Core Features

### 2.1 User Roles
Not applicable (public marketing site).

### 2.2 Feature Module
1. **Home**: cinematic hero, signature highlights, scroll story, testimonials, CTA
2. **Treatments**: premium services grid, category filtering, treatment detail blocks, CTA
3. **Gallery**: image-led experience with overlays, parallax, lightbox-like focus mode (no external dependency)
4. **About**: brand story, values, ambience narrative, “why choose us”
5. **Contact & Book**: address + map link, click-to-call, booking request form (no backend), opening-hours block

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Hero (Layered Image) | Full-bleed visual with gradient overlay, moving grain/noise layer, animated headline reveal, CTA buttons (Book / Call). |
| Home | Scroll Story | Stacked editorial sections with reveal-on-scroll, subtle parallax on background images, sticky “signature ritual” callout. |
| Home | Social Proof | Testimonial carousel (keyboard accessible) + small awards/quality markers. |
| Treatments | Categories | Category chips (e.g., Facial, Massage, Body, Waxing/Nails if desired) with animated filtering. |
| Treatments | Treatment Cards | Cards with hover depth + image overlay; each expands into a rich detail panel (duration/benefits/CTA). |
| Gallery | Parallax Grid | Multi-column gallery with overlay captions, scroll-linked transforms, “focus view” modal without external libs. |
| About | Story Layout | Magazine-style typography, alternating image/text blocks, timeline highlights. |
| Contact & Book | Contact Details | Address, click-to-call: 011 463 4908, CTA buttons, Google Maps outbound link. |
| Contact & Book | Booking Form | Form collects name/phone/email/service/date preference/message; on submit it generates a pre-filled message and offers: copy-to-clipboard + “Call now”. |
| Global | Navigation | Luxury nav with active states, page transition animation, “Book” persistent CTA. |
| Global | Footer | Address, phone, quick links, social placeholders. |

## 3. Core Process
Primary user flows:
1. Visitor lands on Home → scrolls through story → clicks Book or Call
2. Visitor explores Treatments → picks a service → goes to Contact & Book → submits a booking request message
3. Visitor checks location details → opens maps → visits store

```mermaid
flowchart TD
  A["Landing: Home"] --> B["Scroll: Story + Highlights"]
  B --> C["Explore: Treatments"]
  C --> D["Pick: Service"]
  D --> E["Contact & Book"]
  E --> F["Action: Call / Copy Booking Message / Open Maps"]
  B --> G["Explore: Gallery"]
  G --> E
  B --> H["Explore: About"]
  H --> E
```

## 4. User Interface Design

### 4.1 Design Style
- Aesthetic direction: luxury editorial (high-contrast typography) + warm spa atmosphere + cinematic motion
- Primary colors:
  - Deep Onyx (near-black) background accents
  - Warm Ivory for surfaces and text
  - Soft Sand / Taupe neutrals
  - A restrained metallic Gold accent for CTAs and dividers
- Typography:
  - Display font: high-fashion serif (e.g., Italiana / Cormorant Garamond)
  - Body font: refined grotesk/sans (avoid “default app” look)
  - Typography rhythm: large display headlines, tight captions, spacious body text (magazine feel)
- Motion:
  - Scroll reveal for sections (IntersectionObserver)
  - Parallax drift for layered images
  - Page transition curtain / fade (route transitions)
  - Micro-interactions: button sheen, hover depth, cursor halo
- Image overlays:
  - Gradient overlays for readability
  - Blend-mode layers (multiply/screen) for premium depth
  - Animated film grain / noise texture layer

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero | Full-bleed background image + 2 overlay layers (gradient + grain), large serif headline, CTA cluster, subtle parallax on scroll. |
| Home | Highlights | 3–4 signature benefit blocks with iconography (lucide icons), stagger reveal, hover motion. |
| Treatments | Service Grid | Responsive grid, category chips, animated filter, expandable detail panels with CTA. |
| Gallery | Gallery | Editorial grid with overlay labels, scroll-linked transforms, focus view modal. |
| About | Story | Alternating layout, pull quotes, “values” cards, gentle reveal motion. |
| Contact & Book | Contact | Address and phone emphasized, map link button, booking form with premium input styling. |

### 4.3 Responsiveness
- Desktop-first layout with careful typographic scale and premium negative space
- Mobile adaptations:
  - Collapsible navigation
  - Reduced motion preference respected
  - Tap-friendly CTAs and form inputs
  - Gallery switches to single-column “story” mode for clarity

## 5. Content Requirements (Provided by Client)
- Brand name: Jannah Beauty Spa
- Location: shopping center, 18 Sloane St, Bryanston, Sandton, 2191
- Phone: 011 463 4908

## 6. Media Requirements
- Use high-quality spa imagery with overlays; all images must be real assets sourced via an image generation endpoint (no placeholders)
- Create a consistent visual set:
  - 1 hero image
  - 3–6 supporting images for Home sections
  - 8–14 gallery images
  - 3 background textures (noise/grain, subtle gradient mesh, light paper texture)
