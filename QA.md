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

### Verified release evidence (commit a6f0d201)
- [x] Vercel production build completed, 10/10 Node regression tests passed, including mocked Shopify cart/API, exact variants, category filtering and image identity checks.
- [x] HTTP route checks across reconstruction and corrected deployment: all 22 tested page URLs returned 200 after collection import correction; the corrected deployment verified /shop (8 listings), /shop?category=gloves (7), /shop?category=mitts (1), home and the last two product detail routes. Gold focus mitt page includes both matching views. Other product galleries checked against their intended files.
- [x] Corrected deployment dpl_B7ngok1PtBMVV49FdNxZp8M2F3dk READY, no error/fatal runtime log entries in the checked 30-minute period.
- [ ] Browser automation: temporary Chromium sandbox could not reliably render pages and closed before viewport/axe/interaction checks completed. Sandbox stopped. Full responsive visual and keyboard/touch QA still required; no 95/100 or WCAG conformance claim.
- [ ] Real purchase, inventory, shipping, taxes, return policies, payment and hosted account verification depend on Shopify merchant setup. Confirm remaining neon cuff reference with owner.

## Direct primary navigation correction
- [x] Removed mobile Menu/More and secondary navigation dialog; direct Home, Shop, Gym, About, Contact and Cart controls in one persistent dock. Desktop Search links directly to shop search. Account remains conditional and accessible in footer.
- [x] Added regression tests for direct navigation destinations, no nested menu and single active section on nested routes. CSS includes safe-area and purchase bar offset.
- [ ] Verify new deployment, rendered dock at 320/390/760px, icon legibility, active states, keyboard focus, direct link navigation, cart dismissal and sticky purchase controls. No visual sign-off until rendered testing passes.

## Fight campaign reconstruction
- [x] Original three campaign photographs retained; source-specific vector outlines derived from the actual red, black and blue image pixels. No synthetic product artwork.
- [ ] Build and deployed route checks; rendered viewport visual and interaction audit pending. Existing live Shopify and accessibility launch gates remain.

### Campaign release evidence (b9b0cd0)
- [x] Vercel production build and 13 regression tests passed on preceding campaign commit; b9b0cd0 deployment READY. Eight primary routes returned HTTP 200. Correct two gold mitt photos verified.
- [x] Browser QA of b9b0cd0: six routes at 1440, 820, 390 and 320 px (24 checks), zero horizontal overflow, zero detected broken loaded images, all local fonts loaded, zero page errors. Desktop and mobile opening screenshots reviewed. Shop CTA inside initial viewport at tested sizes. Mobile navigation, mitt filter (one product), correct second mitt image, zoom/Escape and cart open/close passed.
- [x] Follow-up refinement: center mobile photo and replace abstract gym glyph with hanging heavy bag; slightly larger dock labels. Final commit deployment and regression recheck pending.
- [ ] Full manual WCAG and every route's visual audit; real Shopify checkout, account, stock, taxes, shipping and merchant photo mapping remain launch gates.
