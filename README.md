# Body Work Boxing
Custom Next.js storefront and gym website for Body Work Boxing, built by 43DOU. 
## Run
Node 20.9+; npm install; npm run dev. npm run test and npm run build verify the project. Import the GitHub repository into Vercel as a Next.js project. 
## Connect Shopify
1. Create the merchant's Shopify store, configure payments, shipping, taxes, policies and fulfillment.
2. Install the Shopify Headless sales channel; create a storefront with product/catalog and cart Storefront API permissions. Publish active products to the storefront. Use accurate variants, images, prices and inventory. 
3. Set Vercel environment variables as shown in .env.example. Use the canonical myshopify.com hostname and private Storefront token (preferred) or public Storefront token. Never use an Admin token. The Storefront token stays server-side. Redeploy.
4. Verify product listing and direct canonical /products/<handle> URLs, variants, sold-out states, cart persistence, quantity change, remove, checkout, discounts/shipping/taxes and test purchase.
5. In Shopify, connect approved Facebook & Instagram and TikTok sales channels. Verify products are published and catalog inventory matches Shopify. Configure custom product destination URLs or approved catalog feeds pointing to https://www.bodyworkboxing.net/products/<handle> where supported. Social shopping eligibility and checkout rules are controlled by each platform. Test deep links and purchases before ads.
6. Configure analytics and advertising attribution with consent-compliant Shopify customer events/Meta and TikTok apps and any headless analytics implementation. Verify browser/checkout event deduplication, attribution and consent before launch; advertising pixels are not enabled or hard-coded here.
7. Confirm client-approved product images, specs, pricing, policies and gym information; verify legacy URLs; connect the domain in Vercel only after approval. 
## Preview
Without valid Storefront settings, the shop displays eight provisional equipment listings using the nine approved product views, including two views of the same gold focus mitts. It never accepts fake orders, invents inventory/prices or uses a fake Shopify checkout. When connected, the preview disappears and the live published products become the catalog. Existing gym pages stay available in either mode.
## Assets
Original transparent BWB logo and grouped retouched equipment photos supplied by the project owner. Gym photos sourced from the current Body Work Boxing website, for migration; confirm rights with merchant. Fonts Bebas Neue and DM Sans (OFL; licenses included). No competitor images or layouts copied.
## Documentation
AGENTS.md, DESIGN.md, PROJECT.md, COMPONENTS.md, QA.md.

## American Boxing Club release
The build command runs the full Node regression suite before Next.js compilation. Configure SHOPIFY_CUSTOMER_ACCOUNT_URL with the merchant's actual hosted account destination to expose Account in navigation. Confirm the exact Shopify product and variant mappings before replacing merchant images with the local campaign photos. No live account or checkout is simulated.
