# Crème de la Crème – The Mobile Spa

Next.js site for home and hotel massage appointments in Lagos. Run `npm ci` and `npm run dev`; check a production build with `npm run build`.

Vercel production shows prices on request and does not list proposed neighbourhoods by default. Local and Vercel previews show both for owner review. Once approved, set `APPROVED_PRICES=true` (including confirmation of couples totals) and `APPROVED_COVERAGE=true` in Vercel Production, then redeploy. Set `GOOGLE_BUSINESS_URL` to the direct profile URL to enable the Google Reviews link. `SITE_URL` can override Vercel's production domain for SEO; omit the trailing slash.

The site shows the three supplied Google reviews and owner-supplied aggregate, not a live feed. Images are original AI-generated editorial illustrations, not actual staff, clients or locations. The site does not persist appointment data; it prepares the request in the browser for visitors to send via WhatsApp.
