# Velvet Theory Films · Offer 2 (reserve funnel)

A light editorial cover, an embedded showreel, a three-step booking flow, and a photo footer.
Read DESIGN_SKILL.md first. It holds the palette, the three fonts, the motion rules and the conversion rules.

## Run it
    python3 -m http.server 8004 --directory offer-2
Then open http://localhost:8004

## Set before you run ads (js/main.js, CONFIG block)
- whatsappNumber: your WhatsApp number, country code first, digits only
- callNumber: your phone number for call links
- instagramUrl and instagramHandle: your Instagram link and handle (footer)
- paymentLink: a booking-payment link (for example a Razorpay link). Leave empty to hide the payment button
- offerEndsAt: a real end date for the offer, for example '2027-03-31T23:59:00+05:30'. Leave empty for no countdown. Only set it if the offer truly ends.
- metaPixelId: your Meta Pixel ID. Leave empty to disable tracking
- packages: prices and descriptions (currently 35,000 / 50,000 / 1,00,000)

Also replace the placeholder phone and address in index.html (search for 00000 and [Studio address line]).

## Sections, in order
1. Intro curtain with your seal
2. Floating glass nav pill
3. Hero: editorial cover, arch photos, floating card, rotating badge
4. Ticker
5. The reel: embedded player in the middle of the page, with custom controls
6. Work: staggered gallery with lightbox
7. Journey: sticky title, three steps
8. The offer: three packages, animated price, what's included
9. Promise: four tiles on satin
10. Reserve: three steps (package, story, confirm) with a commitment checkbox and a confirmation screen
11. Kind words: testimonial carousel
12. Questions
13. Footer: photo strip, seal, Instagram, address, phone, email

## Tracking
- UTM values (utm_source, utm_campaign, utm_medium) are kept for the session and added to the booking message.
- With a Pixel ID: PageView, package views, WhatsApp clicks (Contact), reel plays, and reservations (Lead).

## Before launch: check these
- The reply-time promise ("within a few hours") must be true.
- The kind-words quotes are samples. Replace them with real client quotes.
- The promise tiles describe how you work. Confirm each one.
- The studio address and phone are placeholders.
- Media are placeholders from the web. Use your own work before running paid ads.
