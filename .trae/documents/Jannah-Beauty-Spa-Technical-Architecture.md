## 1. Architecture Design
```mermaid
flowchart TB
  U["User Browser"] --> F["Frontend: React SPA (Vite Build)"]
  F --> R["Routing: React Router"]
  F --> S["Static Content: Local JSON/TS Data"]
  F --> A["Assets: Images + Textures (Static URLs)"]
  A --> I["Image Generation Endpoint (Hosted URL)"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3
- Routing: react-router-dom
- Build Tooling: Vite
- State (lightweight, optional): zustand (for UI state like gallery focus mode)
- Animations:
  - CSS animations + keyframes for premium micro-interactions
  - IntersectionObserver-based reveal system for scroll animations (no external animation dependency)
  - Optional scroll-linked transforms via requestAnimationFrame (progressive enhancement)
- Backend: None (GitHub Pages deployment)
- Data: Static data modules in `src/content/*` (services, testimonials, gallery metadata)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home (hero, story, highlights, CTA) |
| /treatments | Services list, category filtering, details |
| /gallery | Image-led gallery with overlays + focus mode |
| /about | Brand story, values, ambience narrative |
| /contact | Address/phone/map + booking request form |

## 4. Key Frontend Modules
- Layout system:
  - `AppShell`: global navigation, footer, page transitions
  - `Section`: consistent vertical rhythm, optional background/texture layers
- Motion system:
  - `useInView`: IntersectionObserver hook exposing `isInView`
  - `Reveal`: wrapper component that animates children when entering viewport
  - `useScrollProgress`: lightweight scroll progress hook for parallax layers
- Image system:
  - `ImageWithOverlay`: base image + gradient overlay + blend-mode overlay + grain layer
  - `TextureLayer`: reusable noise/paper texture overlays with controlled opacity
- Booking form (no backend):
  - On submit, generate a formatted booking request message using user inputs
  - Provide “Copy message” button + “Call now” CTA
  - Provide “Open Maps” external link for location

## 5. GitHub Pages Deployment Notes
- Build output: `dist/`
- Vite base path:
  - Configure `base` for GitHub Pages deployment (repo-name base path)
- SPA routing on GitHub Pages:
  - Provide a `404.html` fallback to `index.html` (client-side routing compatibility)
- Accessibility/performance:
  - Use semantic HTML landmarks
  - Respect `prefers-reduced-motion`
  - Use modern image formats when possible, with lazy-loading for gallery

## 6. Data Model (Static)
### 6.1 Data Model Definition
```mermaid
erDiagram
  SERVICE {
    string id
    string title
    string category
    string duration
    string priceNote
    string[] benefits
    string description
  }

  GALLERY_IMAGE {
    string id
    string src
    string alt
    string caption
  }

  TESTIMONIAL {
    string id
    string name
    string quote
    string context
  }
```
