# Evolve Credit Business Academy public demo

## Review

The standalone site builds with Node 22 or newer and has no runtime dependencies. Run `node --test`, then `node build.mjs`. Open `dist/index.html` directly or serve `dist/`. The desktop and mobile screenshots supplied with the handoff are local review artifacts.

Vercel project `evolve-business-launch` hosts the public interactive demo on its production target. Vercel reports the custom-domain assignment for `evolvecredit.academy` as verified. The production and preview builds expose the same demonstration. The public demo keeps actual enrollment, customer intake, and live booking disabled.

`build.mjs` generates the landing page and the Vercel clean URLs `/book`, `/apply`, `/confirmation`, `/privacy`, `/terms`, and `/disclosures`. The pages and response headers request `noindex, nofollow, noarchive`. The generated `robots.txt` disallows crawling.

## What works in this build

The package comparison covers Business Launch and Business Launch + Fulfillment. Both include done-for-you branded booking system setup and testing, sales training, operational coaching, and Evolve’s proven SOPs tailored to the owner’s business. With Business Launch the owner delivers the client services. With Business Launch + Fulfillment Evolve takes over the agreed credit repair or funding work after the sale, so the owner can focus on the next prospect and keep the client informed. Lenders make financing decisions.

The illustrated sales funnel at `#workflow` follows a simulated sale through the Plus-tier fulfillment handoff. The $2,000+ profit figure belongs to that example only. It provides no evidence of actual or typical student earnings. The curriculum and FAQs explain the owner’s responsibilities, and the separate booking demo lets visitors try scheduling a launch call.

The credit, funding, and Student Testimonials carousels advance one card after five seconds and wrap around. Native scrolling supports swipe, arrows, and keyboard navigation. Each gallery has a play/pause button. Autoplay pauses during interaction, when a viewer is open, and when the gallery is offscreen. With reduced motion enabled, galleries start paused and manual moves are instant. There are 50 credit, 20 funding, and 10 testimonial slots in `src/offer.mjs`. Each rail shows ten labeled placeholders in the preview. ImageGen art direction and prompts are in `artwork.md`.

Visitors use sample details to try booking, rescheduling, cancellation, and callback confirmation. The demo checks its own example slots and deduplicates repeat commands. Tab session storage keeps the simulated appointment state, time, timezone, and opaque references. The standalone sales scenario runs in page memory. Its illustrated profit and case assignment reset when the visitor starts the next simulated lead. No customer lead, real appointment, payment, message, or fulfillment handoff is created. The phone number is display-only. The Eastern schedule and fallback decisions in `src/offer.mjs` are unit-tested logic for a future phone adapter.

## Connecting the real funnel

The public demo labels the operating history, client count, and funding total in `companyRecord` as company-reported figures for Evolve’s service operation. The supporting records have not been supplied with this project. For substantiation, retain the operating dates, unique-client calculation, and records showing whether the funding total measures approvals, limits, or disbursements. The growth section’s revenue range illustrates an owner’s gross-revenue planning target. Actual student earnings and authorized customer or student evidence remain unverified.

| Input or remaining engineering | How it changes launch behavior |
| --- | --- |
| Confirmed legal entity, supported locations, actual curriculum and package scopes, and approved Evolve white-label customer and program terms | Replace the demonstration terms and disclosures with those applicable to live operations before opening enrollment. |
| Authorized, redacted original evidence and media | Attribute customer service evidence to Evolve, and document the record type, dates, score bureau/model where applicable, release and outcome context. Add founder video, captions and transcript. Publish only usable records. |
| Partner-specific HighLevel location, pipeline, owner, calendar, stage and workflow mappings | Build and test the live server adapter against staging. Retrieve real slots, validate contact/consent on the server, persist idempotency keys, recheck availability, and confirm only from the provider appointment ID. |
| Durable persistence, authenticated provider events and a retry queue | Isolate partner opportunities and consumer consents. Reconcile duplicate or delayed events and surface failures to an operator. Reschedule/cancel must invalidate old reminders. Assign one owner for confirmation and reminders. |
| Verified business line, scheduled days, exceptions, ring timeout, support/consumer handoffs and AI booking connection | Test caller ID, the “Potential Evolve Client” whisper, the Partner Program notification, no-answer routing and after-hours behavior. Route to the real booking assistant only when connected. |

The calendar provider documents date-keyed availability and the sub-account read scope in its [Get Free Slots reference](https://marketplace.gohighlevel.com/docs/ghl/calendars/get-slots/). Private integration tokens belong in server-side Vercel environment storage. Keep the current demo isolated until a staging appointment, durable callback, duplicate retry, cancellation, reschedule, opt-out, and reminder suppression have all been verified.

## Review checks

Node tests cover duplicate commands, interrupted-response retry, rejected slots, provider failure, rescheduling, cancellation, distinct callback status, phone routing across EST/EDT, and preview configuration. Browser checks cover five viewport sizes, horizontal overflow, gallery viewing and focus restoration, booking, rescheduling, cancellation, and callback submission. Browser checks use fictional contact details. When reviewing the sales funnel demo, check that its example profit stays visibly labeled as simulated. Field performance requires live traffic. Calendar bookings and message delivery require a connected staging account for end-to-end testing.
