# Studio Avant

## Current State
New project. Empty Motoko backend with default scaffolding. No frontend implemented yet.

## Requested Changes (Diff)

### Add
- Immersive single-page landing site for a premium creative studio
- Custom cursor (circle + dot tracking mouse movement)
- Film grain/noise texture overlay across entire page
- Parallax scrolling hero section
- Asymmetrical hero layout: oversized condensed headline left, framed octagon-corner image right
- Work/projects grid with mixed card sizes, thick borders, image overlays
- Services section
- About/studio section
- Smooth scroll with section transitions
- Navigation bar with logo mark and uppercase nav links

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: minimal actor (studio info, project metadata as static data)
2. Frontend:
   - Custom cursor component tracking mouse
   - Film grain SVG/canvas overlay fixed to viewport
   - Nav bar with logo + links
   - Hero with parallax (useScroll + transform)
   - Project grid with asymmetric card layout
   - Services section
   - Studio/about section
   - Footer
