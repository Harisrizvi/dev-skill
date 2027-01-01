# Marketing, measurement, selling and app stores

Read this for campaigns, analytics, A/B tests, email sending, online stores, subscriptions, marketplaces, bookings and store launches. Content and SEO are in `writing.md` and `content-seo.md`. Dated thresholds and laws are in `laws-and-dates.md`.

Contents: 1 Channels · 2 Analytics · 3 A/B tests · 4 Email delivery · 5 Local and feeds · 6 Online stores · 7 Subscriptions · 8 Marketplaces · 9 Bookings · 10 App stores

## 1. Channels and spend

- **Before there is proof people want it:** direct outreach, communities, partners. The aim is learning.
- **People already search for it:** search ads on clear buying terms, plus SEO. **They do not:** paid social, creators, press, partners.
- One or two channels at a time. Set the budget, target cost per customer and stop date first.
- Do not scale until tracking is proven end to end and the profit on a customer covers the cost of winning them in acceptable time.
- **Attribution shares out credit. It does not prove the ad caused the sale.** Platforms claim the same sale twice, so never add their totals. Compare total sales with total spend, ask customers how they heard, and pause a channel or region to see what changes. Be most suspicious of ads on your own brand name and retargeting.
- App and store referrals, affiliates and reviews need honest disclosure: see `writing.md` section 8.

## 2. Analytics

- Tracking plan first: event, trigger, properties, owner, the decision it supports, consent type. If it supports no decision, do not collect it.
- One naming pattern, such as `checkout_started`, `order_completed`. Put variations in properties, not names.
- One main measure tied to user value, three to five that drive it, plus guardrails such as errors, speed, refunds and complaints.
- Send purchases and refunds from the server with a stable ID. The order database is the truth; compare analytics with it regularly.
- No personal data in addresses, page titles or events.
- **Google Consent Mode:** four signals (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`). Basic mode sends nothing without consent. Advanced mode still sends cookieless signals, so it is a legal decision; use Basic where rules are strict. Server-side tagging does not remove the need for consent.
- Chrome kept third-party cookies; Safari and Firefox block them. Ignore advice that Chrome is about to remove them.
- Record an outcome after it is saved, from the server. Record a click in the click handler, never while drawing the page, or it counts twice.
- **Review each launch on a set date** against the target written beforehand: keep, fix once, or remove. Check first that the numbers were being recorded. Before and after figures alone do not prove the feature caused the change.

## 3. A/B tests

- **Check traffic first.** Visitors needed per version ≈ `16 × p × (1 − p) ÷ d²` (p = current rate, d = absolute change to detect; about 80% power, 5% significance).

| Current rate | To detect +10% (relative) | To detect +20% (relative) |
| --- | --- | --- |
| 3% | about 51,700 each | about 12,900 each |
| 5% | about 30,400 each | about 7,600 each |

- More than six to eight weeks needed? Do not run it. Try a bolder change, measure an earlier step, watch users instead, or ship and monitor. Most small sites are here, and multivariate tests need far more.
- Before starting, write the idea, one main measure, guardrails, sample size, end date and decision rule. Run whole weeks, at least two.
- Do not stop early because it looks good. Constant checking can raise false wins from 5% to about 26%.
- Check that visitors split as planned before reading the result. If not, the test is broken.
- "No clear difference" is a normal result. Report it.

## 4. Email delivery

- Set up SPF, DKIM and DMARC with matching domains before sending anything. Use a separate subdomain for marketing so it cannot harm receipts and password resets.
- Marketing email needs one-click unsubscribe plus a visible link. Honour it within two days.
- Keep reported spam under 0.1%, and never reach 0.3%. Stop mailing people who never open.
- Never buy lists. Start a new domain slowly.

## 5. Local search and product feeds

- Google Business Profile: the real trading name with no added keywords, no virtual offices, and a hidden address if customers do not visit.
- Ask every customer for a review, not just happy ones. Offer nothing in return.
- Price and stock must match across the feed, page, structured data and checkout.

## 6. Online stores

- Calculate totals on the server. Save the price, tax and address on the order as they were at purchase.
- **Overselling:** reserve stock in one atomic update (`... where stock >= qty`) with an expiry; release it on failure.
- Keep payment, delivery and return states separate, because orders are partly shipped and partly refunded.
- Mark as paid from the verified webhook, never from the "thank you" page.
- Do not hard-code tax rates or thresholds; use a tax service and keep the evidence. Show import charges before payment.
- Log every price with its date. Some countries base discount claims on it.
- Returns and withdrawal must work for guest orders too.

## 7. Subscriptions

**Price**
- Charge by something that grows as the customer gains (orders, seats, projects). Three plans at most, told apart by who they suit.
- Ask buyers what they paid before and what they use instead, not "would you pay". Existing customers get notice before a rise.

**First days**
- Define the moment a new customer first gets the benefit, and shorten the way there. Check that people who reach it really stay longer; that shows a link, not a cause.
- Start with a useful example or their own data, rather than a tour.

**Leaving**
- Separate people who chose to leave from failed payments: the causes and the fixes are different.
- Ask why in one optional question. Any offer matches the reason (pause, smaller plan, help) and can be skipped.

**Billing**
- Give access from verified billing events, not the browser. Extend on a paid invoice when the subscription is active; remove on cancelled or unpaid.
- Code checks features ("can export"), not plan names. Combine web, Apple and Google purchases in one record. Compare with the billing provider daily.
- Upgrade now and charge the difference; downgrade or cancel at the end of the period.
- **Failed payments:** retry, tell the customer in the app and by email, allow a short grace period, then restrict rather than delete.
- Decide on proration, refunds and disputes before launch. Send renewal reminders.
- **Testing payments:** test keys and test cards only. Cover declined, extra bank check (3-D Secure), abandoned, refunded and disputed. Send the same webhook twice and in the wrong order. Check its signature against the raw body. Use Stripe test clocks to move through renewals instead of waiting.

## 8. Marketplaces

For building one, read `marketplace.md`. The short version:

- Use a licensed provider for split payments. Do not hold sellers' money yourself.
- Write down who pays for refunds, chargebacks and negative balances. Pay out after delivery or the dispute window, and later for new sellers.
- Keep a double-entry ledger: charge, commission, tax, balance, payout, refund.
- Verify sellers before they sell. Moderation needs a report button, reasons, notice to the user, an appeal and a log.

## 9. Bookings

- Store the moment in UTC plus the venue's time zone name (`Europe/London`). For future local events also keep the local time, since clock rules change. Test clock-change days.
- Prevent double booking in the database itself. One room or person: a PostgreSQL exclusion constraint on a `tstzrange`, including buffers. A group with places: a counter on the date's row, raised in one statement that also checks the limit (`marketplace.md`). Checking in code alone is not safe.
- Hold a slot with an expiry during payment.
- Show deposit, refund rule and cutoff with its time zone before payment. Refund automatically when the provider cancels.

## 10. App stores

Building the app itself: `apps.md`.

- Check current store rules at the start and again before submitting. Fees and outside-payment rules differ by country and changed several times in 2026, so keep payment options in a server setting per country.
- Accounts created in the app must be deletable in the app. Google Play also needs a web link for it.
- Privacy labels must match what every SDK really sends. Check the network traffic.
- Ask for a permission at the moment it is needed, with the reason. The app still works if refused.
- Put the main search term in the title and the benefit in the first screenshots. Translate the listing. Ask for ratings after a success, using the system prompt.
- Release in stages and watch crashes. You cannot recall an installed version, so keep a server switch for risky features.
