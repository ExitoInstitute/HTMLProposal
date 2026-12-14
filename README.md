# Apple Creek Farms — "no limits" version (for a real host)

Design proposal for when applecreekcv.com moves from Wix to a host that serves plain HTML.
The Wix-ready version lives in the `AppleCreekWebProposal` repo; this one ignores Wix limits.

Same pages, same content, same menu and the same form fields as the Wix version. What changes is
the design and the things Wix classic cannot do.

## What this version adds

- Barn-door arches on photos and saddle-stitch dashed lines as the visual signature, with the same brand colors and Poppins.
- Fully responsive layout: desktop, tablet and mobile (Wix classic has no tablet layout).
- A barn price estimator using confirmed prices: packages, $20 / $25 for extra guests (61–75), and $250 / $400 for extra hours. The weekday discount is left out until it's confirmed.
- Form errors shown next to each field, explaining how to fix them, plus a "Check your request" review step before the quote is sent.
- FAQ answers that open and close, and photos that open larger when clicked.
- Direct "Text (510) 389-8008" (SMS) and WhatsApp (510) 882-6183 links, plus a fixed bar on mobile with "Text us" and "Request your quote".
- Smooth page transitions. Animations turn off for visitors who prefer reduced motion.

## Left out on purpose

- The alcohol FAQ, until the waivers say the same as the website.
- Package or offer changes, until they're approved.

## Before going live

- **Forms:** connect them to the form service the owner picks (email copy to the visitor + Google Sheets). Today they only show the thank-you message; nothing is sent.
- **Tours:** `waivers.applecreekcv.com/tours` is paused. To embed it, the new host's domain must be added to the waiver system's `frame-ancestors` setting (the Waiver session handles that).
- **Content:** new photos, Summer Camp dates and prices for the coming season, ages (7–12 or 7–14), Airbnb pet policy, the Boarding page (content needed) and Sayre's contact for Riding Academy.
- **Meta tag:** remove `noindex` (titles, descriptions and structured data are already in place, see SEO below).

## SEO

- Each page has its own title (66 characters or fewer) and meta description (95–158 characters), a canonical tag pointing to the live applecreekcv.com URL, and Open Graph and Twitter tags for link previews.
- JSON-LD structured data: LocalBusiness on Home, a Service with the package prices on Barn, BreadcrumbList on every inner page, and FAQPage built from each page's visible FAQ. The alcohol question is left out on purpose.
- One H1 per page, and every image has alt text.
- When this version goes live: remove `noindex`, publish a `sitemap.xml`, keep the same URLs as the Wix site (or add 301 redirects), confirm the business phone number, and add `telephone` and `openingHours` to the LocalBusiness data.
