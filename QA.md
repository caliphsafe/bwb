# Verification
- [x] Production build completed on reconstructed local source; all 6 existing commerce and Shopify tests passed.
- [x] Exact supplied transparent brand PNG confirmed (1448×1086, RGBA); no white rectangle or reconstructed lettering.
- [x] Frontend retains Shopify catalog, product, variant and cart source of truth and honest preconnection experience.
- [x] Desktop deployed visual review, product path, search dialog and preview bag verified in browser. Corrected studio photo background blending; mobile responsive CSS implemented.
- [ ] Mobile visual/device interaction review pending.
- [ ] Live Shopify checkout, inventory, taxes, shipping and payment: pending merchant configuration.
- [ ] Verify current public gym details and photography rights with owner.
- [ ] Confirm domain redirects, social catalogs, purchase attribution and policies before launch.

## Ringside equipment revision
- [x] All 10 WebP photo files optimized from the supplied images and blob SHA-1 verified against local bytes.
- [x] Grouped nine new images into eight distinct preview listings, gold focus mitts have two views, legacy neon full-cuff reference held out of catalog. No cross-product reuse.
- [ ] New build, test suite and responsive browser review pending verification after commit.
- [ ] Merchant must confirm exact Shopify product/variant mapping, including whether the two neon cuff constructions are the same SKU, before publishing new photos to live catalog.

## American Boxing Club release gates
- [x] Research and three concept evaluations documented before implementation.
- [x] Original approved PNG and existing photo identities retained; no new unverified product attributes.
- [ ] Run build and regression suite; inspect every route and interactions at desktop, tablet and mobile widths.
- [ ] Real Shopify credentials, SKU/variant image mapping, inventory, shipping, taxes, payment, policies, and customer account configuration are merchant-dependent and unverified. No live-order acceptance until verified.
- [ ] WCAG 2.2 AA manual and automated audit, runtime observability, and 95/100 target require evidence; do not certify before completion.

- 2026-12-30: first club deployment passed 10 Node tests and compilation. HTTP audit identified missing Icon import on collection route; fixed before final verification. Other checked routes returned 200. Recheck collection after fix.
