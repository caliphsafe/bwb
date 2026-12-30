# 43DOU development standards
- Review PROJECT.md, DESIGN.md, COMPONENTS.md and QA.md before work; update them as the project evolves.
- Research brand, competitors and strong references before major design work. Record primary/secondary references and principles; do not copy a site or unlicensed assets.
- Customer-facing plain language; no redundant labels, repeated facts, filler, decorative numbering, internal jargon, emojis or em dashes. Use exact action labels and SVG icons. Keep secondary explanation in context only when useful. 
- Minimal UI, few borders, no nested panels or colored left-edge accents, no decorative badges. Use consistent terminology, readable hierarchy, generous space, responsive layouts and accessible keyboard/touch targets.
- Real licensed or client-owned photography; preserve logos and product details. No invented reviews, availability, product specs, or sales claims. 
- Mobile-first usability, visible focus, reduced-motion support, performant imagery, semantic HTML and meaningful alt text. Carousel advances every four seconds if used; pause on interaction and respect reduced motion. No unnecessary 3D or scroll shaders for commerce.
- GitHub-first. Test before commit; don't expose secrets, include lockfile only if requested, or disrupt live production. Use Shopify as source of truth, no fabricated transactions.

## Mandatory navigation and release acceptance
- Design information architecture and complete user journeys before visual composition. Every primary destination must be directly reachable. If using a persistent mobile bottom navigation, it is the primary navigation, never a shortcut to a second Menu/More navigation. Use explicit labels, polished consistent SVG icons, a single active section, and actual cart/account actions. Contextual category filters are not duplicate global menus.
- Verify navigation, back/forward, search, category selection, modal focus and dismissal, cart and purchase controls at 320, 390, tablet and desktop widths. Reserve fixed-control heights and safe areas; check that no controls, content or focus states are obscured. Keep desktop/mobile purpose equivalent while independently art-directing layouts.
- Do not pass a visual/UX audit using a successful build or HTTP status alone. A rendered review and functional interaction checks are mandatory before calling a project launch-ready. If tooling prevents these checks, explicitly record the release blocker. Avoid template reuse; layout choices must be grounded in the specific brand and commercial journey.
