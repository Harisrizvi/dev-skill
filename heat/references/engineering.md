# Engineering, security, releases and operations

Read this for back ends, APIs, login, releases, site moves, monitoring, testing plans and security. The short rules in `SKILL.md` still apply. Versions and legal dates are in `laws-and-dates.md`.

Contents: 1 Architecture · 2 APIs and webhooks · 3 Access and login · 4 Web security · 5 Privacy · 6 Releases and data changes · 7 Moving a site · 8 Reliability · 9 Incidents · 10 Testing · 11 Cost and footprint

## 1. Architecture

- Default: one well-organised application and one database (a modular monolith). Split a part out only for a reason you can name: very different scaling, isolation for security, or teams blocking each other. "Cleaner" is not a reason.
- Move slow or retryable work (email, exports, webhooks) to a background queue before considering a separate service.
- Hosting: static or CDN for content; managed platform and database for apps; your own cluster only with people to run it.
- Buy login, payments, email delivery and error tracking. Build what makes the product different. Before buying check data export, exit cost, limits and the price at ten times the use.

**Shaping code**
- Prefer few parts that each do a lot behind a small, simple interface. Test: imagine deleting a part. If its work would spread over many callers, it earns its place; if nothing much changes, it was only a layer.
- Do not add an interface or plug-in point for one implementation. Wait for the second.
- Keep decisions in one place and the helpers free of side effects.
- Put a limit on everything that can grow: loops, retries, queues, lists, uploads, waiting time.
- Put the unit in the name: `timeout_ms`, `price_cents`.
- Handle the small errors properly. Serious failures often begin with a minor one that was caught and ignored.
- Record a decision only when it is hard to undo, would surprise a newcomer, and had a real alternative.

## 2. APIs and webhooks

- Page every list from day one; adding it later breaks clients. Cap the page size. Page tokens never grant access.
- Errors: one standard format (`application/problem+json`, RFC 9457). Never leak stack traces.
- **What breaks clients:** removing or renaming a field, changing what it means, making an optional input required, stricter checks, or a **new value in a returned list of choices**, which old clients may not expect. Clients ignore fields they do not know and have a default for unknown values.
- Adding returned fields or optional inputs is safe. Make a new version only for breaking changes, with an end date. Before removing the old one, move its users across and confirm from the logs that nobody calls it. Installed mobile apps keep calling old versions.
- Writes that may be retried take a random idempotency key, stored per user with the request and the saved reply. Reject the same key with different data. A timeout does not mean the write failed. Exact steps: `data-recipes.md`.
- An action that calls an outside service: save your own state first, call, then save the result, so a retry knows where it stopped.
- Over a limit: `429` with `Retry-After`. Clients retry only safe calls, with growing random delays and a cap. Every outgoing call has a timeout.
- Accept and return only listed fields. Never bind a whole request to a model or return a whole record.
- If the server fetches an address supplied by a user, allow only known destinations and block internal ones.
- **Webhooks:** verify the signature on the raw body, reject old timestamps, store the event, reply 2xx quickly, then process from a queue. Ignore repeats by event ID, never rely on order, and run a regular check against the provider for money and access.

## 3. Access and login

- On every request, check on the server that *this user* may do *this action* to *this record*. Being logged in is not enough. This is the most common serious flaw.
- **Many customers in one system:** a tenant ID from the browser is only a hint. Check membership, limit every query, cache, file and job to the tenant, and test that one tenant cannot reach another.
- If a permission, payment or validation step fails, deny and roll back.
- Prefer a maintained login provider or framework. Offer passkeys first, then an authenticator app; SMS only as a fallback.
- **Passwords:** 15 or more characters when the password is the only factor, 8 or more with a second factor, and allow at least 64. No forced symbols or scheduled changes. Check against known leaked passwords and allow pasting. (NIST 800-63B-4: a benchmark, binding only on US federal systems.)
- **Hashing:** Argon2id (at least 19 MiB, 2 iterations, 1 lane). scrypt (N=2^17, r=8, p=1) if unavailable. bcrypt only in older systems. Upgrade old hashes when people next log in.
- Exact steps and an attack list: `sign-in.md`.
- Same reply, in the same time, for "no account" and "wrong password". Protect recovery as strongly as login. Ask again before changing email, password, payout details or deleting an account.
- **Sessions:** `__Host-` cookie with `Secure`, `HttpOnly`, `SameSite`; new ID at login; real logout. No tokens in `localStorage`.
- **CSRF:** framework protection or tokens. `SameSite` alone is not enough, and GET never changes anything.

## 4. Web security

- Use the OWASP Top 10 for awareness, the API Top 10 for APIs, and ASVS as the checklist to test against.
- **Headers:** HSTS, Content-Security-Policy, `X-Content-Type-Options`, `frame-ancestors`, `Referrer-Policy`. Start CSP in report-only, with nonces, then enforce. Do not set `X-XSS-Protection`. Add HSTS `includeSubDomains` or preload only when every subdomain works on HTTPS.
- **Packages:** lockfile, `npm ci`, install scripts blocked by default, and a short wait before taking brand-new versions, except urgent security fixes. Check a package is real, maintained and suitably licensed.
- **Leaked key:** revoke, replace, remove, investigate, in that order. Deleting it from Git does not fix it. Anything in a web bundle or mobile app is public.
- **Uploads:** allow listed types, check real content, limit size, rename, store outside the web root, serve from a separate domain.
- Limit costly actions (SMS, email, AI calls, exports) per user as well as per IP. Many people share one address (schools, offices, phone networks), so general limits count pages, not images and styles. Protect sign-up, coupons and checkout as whole flows.
- Publish `security.txt` with a contact someone reads.
- **Payments:** use the provider's hosted page or fields. Never handle or log card numbers. Keep ads, chat and test scripts off payment pages. Calculate the amount on the server.

## 5. Privacy

- Collect less. Keep one page listing each field, purpose, legal basis, location, supplier, how long it is kept and how it is deleted.
- Deletion must reach suppliers, search indexes, caches and files. Say how long backups last.
- The privacy notice must match reality: check the network traffic before launch.
- Have written data agreements with suppliers. Get specialist advice for children's data, health data and transfers abroad.
- Honour browser opt-out signals (Global Privacy Control) for US visitors, and show that it worked.

## 6. Releases and data changes

- Ship small changes through the same automated checks each time. Keep "deployed" separate from "switched on" with feature flags. Give each flag one purpose, an owner and a removal date when it is made, and test the site with it on and off.
- Decide how to undo a change before making it. Roll code back; move the database forward.
- **Change a live database in steps:** add the new column or table → write both → fill old rows in batches → switch reading → stop old writes → remove in a later release. Never rename or drop in the same release that stops using it.
- Watch errors and key actions after each release.
- **Risky release:** give it to a small share first, beside an unchanged group of the same size, with the pass and stop figures written beforehand. One change at a time. Settings changes need the same care as code; they cause many outages.
- Useful measures (DORA, now five): lead time, deployment frequency, failed-deployment recovery time, change fail rate, rework rate. Learn from them; do not rank people by them.

## 7. Moving a site

- List every old address first, from the crawl, sitemap, analytics and Search Console. Map each to its closest new page with a 301 or 308. Never send everything to the home page.
- No redirect chains. Update internal links, canonicals, sitemap and `hreflang`. Keep redirects at least a year.
- Do not move and redesign at the same time if it can be avoided.
- **DNS:** export every record first, lower the TTL a day or more ahead, and keep the email records (MX, SPF, DKIM, DMARC). Keep the old host until traffic stops.
- The client owns the domain, with auto-renew, two-factor login and a lock. Certificate renewal must be automatic and monitored.
- **Launch check** (the full version is `launch.md`): staging `noindex` removed · forms reach a person · payments with a real small order · 404 page · redirects · analytics and consent · backups · monitoring · rollback ready · people available. Avoid launching just before a weekend or holiday.

## 8. Reliability

- Agree two numbers with the owner: how much data may be lost (RPO) and how long it may be down (RTO). They decide backup frequency and cost.
- Keep several copies, at least one offline or beyond the reach of production logins. An untested backup is a hope: do a timed restore before launch and every quarter.
- At least one copy that production logins cannot delete or change, in a separate account. Copies to another server are not backups: they copy the mistake too.
- Watch from outside (is it up, can someone check out?) as well as inside (errors, slow requests, queues).
- Alert on what users feel, and only when someone must act. Every alert has an owner and a first step.
- **Reliability target (SLO):** good events divided by all valid events for a journey, such as 99.5% of bookings answered within a second over four weeks. Start from what you measure now, never 100%. What is left over is the error budget; agree beforehand what happens when it is spent, such as pausing features.
- Alert on how fast the budget is burning, not on single errors. Google's starting point for a 30-day target: call someone at 2% used in an hour or 5% in six hours, and open a ticket at 10% in three days. Tiny sites have too little traffic for this; use simple checks.
- Plan for failure of each outside service: timeout, limited retries, and a reduced but working page.

## 9. Incidents

1. Note the time you became aware; legal clocks may start. 2. Name one lead. 3. Keep the logs. 4. Contain it. 5. Revoke sessions and keys. 6. Work out who and what is affected. 7. Tell the people and authorities required. 8. Recover from a known-good state. 9. Review.

- Log logins, permission changes, admin actions, exports and refusals. Never passwords, tokens or card data.
- Review without blame and look for several contributing causes, not one "root cause". Each action has an owner and date.

## 10. Testing

What to test and how to tell whether tests are any good is in `quality.md`. This part is planning.

- Test hardest where failure costs most: money, login, permissions, data loss.
- **Severity** is the harm done; **priority** is how soon to fix it. A misspelt company name is low severity, high priority.
- A test that passes only on retry is a warning. Quarantine it with an owner and deadline, then fix or delete it.
- Browser tests: isolated, find things by role or text, and replace third parties with stand-ins. Check the real sandbox on a schedule, since stand-ins drift.
- Contract tests help when two sides release separately, such as a mobile app and its API. Skip them when one team ships both.
- Load test before launches and campaigns with a pass mark set first. Get the host's permission and never load other people's services.
- Explore new features by hand in short sessions with a goal and notes.

## 11. Cost and footprint

- Budget alerts, limits on scaling and paid APIs, previews switched off when idle. Track cost per customer or order.
- To cut a bill, in this order: stop what nobody uses, shrink what is oversized (from real usage figures), then commit to longer terms for steady use. Name an owner for each cost, and check what breaks before removing anything.
- Smaller images, less JavaScript, fewer third-party scripts and shorter data retention cut cost, speed up pages and save energy together.
