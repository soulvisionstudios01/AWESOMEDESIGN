# Velvet Theory Films: Offer funnel (Meta & Instagram ads)

A minimal landing page for paid traffic. One goal: turn an ad click into a booked enquiry.

## Run it
    python3 -m http.server 8003 --directory offer
Then open http://localhost:8003

## Before you launch: edit these
Open `js/main.js` and set the CONFIG block at the top:
- `whatsappNumber`: your WhatsApp number, country code first, digits only (e.g. 919xxxxxxxxx)
- `callNumber`: your phone number for call buttons (e.g. +919xxxxxxxxx)
- `metaPixelId`: your Meta Pixel ID. Leave empty to disable tracking
- `packages`: prices and labels (currently ₹35,000 / ₹50,000 / ₹1,00,000)

Also search `+910000000000` and `+91 00000 00000` in `index.html` and replace with your real number.

## What the page does
- Hero with your showreel and a "Book your date" button
- Portfolio grid with a lightbox
- Showreel player (modal)
- Three packages, plus a configurator with a live total and add-ons
- Trust steps, a testimonial, and FAQ
- Booking form with validation. On submit it opens WhatsApp with the enquiry prefilled
- WhatsApp, call and book buttons in the header, floating button and mobile bottom bar

## Tracking (Meta / Instagram ads)
- UTM parameters (utm_source, utm_campaign, utm_medium) are captured and kept in the session. They are sent with the enquiry.
- With a Pixel ID set: PageView, package views, WhatsApp/call clicks (Contact), showreel plays, and form submits (Lead).
- Example ad link: https://yourdomain.com/?utm_source=instagram&utm_campaign=prewed_jan&utm_medium=paid

## Notes
- Extras (album, drone, trailer, destination travel) are quoted on request, not priced, so no price is invented.
- Media are placeholders loaded from the web. Replace with your own files in the `<img>` and `<video>` tags.
- The form does not store data on a server. It sends the enquiry to WhatsApp. Connect a backend or CRM when ready.
- Pre-wedding only. The copy says so.
