# Laws, versions and deadlines

**Checked 24 December 2026. Package versions, Browser features and Search updates: 30 December 2026.** Everything here goes out of date. Before relying on a line, open its link or search for the current position, and update this file when it has changed. If it is more than three months old, treat it as a list of things to check.

This is not legal or tax advice. Rules follow where the *customers* are, not only the business. Say so to the user, name the likely rules, and send decisions to a qualified person. Lines marked † rest on a summary or secondary source and need confirming first.

## Accessibility

- **Practical default:** WCAG 2.2 AA everywhere.
- **EU Accessibility Act:** in force since 28 June 2025; covers consumer online selling and other listed services. Service firms with fewer than 10 staff and no more than EUR 2 million turnover or balance sheet are exempt. [Directive](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882)
- **EU standard:** EN 301 549 v3.2.1 (WCAG 2.1 AA) is still the reference; v4.1.1, which adds WCAG 2.2, is published but was not yet formally cited. [Commission](https://digital-strategy.ec.europa.eu/en/policies/web-accessibility-directive-standards-and-harmonisation)
- **US state and local government:** WCAG 2.1 AA by 26 April 2027 (population 50,000 or more) or 26 April 2028 (smaller, and special districts). [Federal Register](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm) Private businesses have a general duty but no set technical standard. [ADA](https://www.ada.gov/resources/web-guidance/)
- **UK public sector:** WCAG 2.2 AA plus a statement. [GOV.UK](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction)

## Selling and subscriptions

- **EU withdrawal function:** since 19 June 2026, where a right to withdraw exists, online contracts need a clear "withdraw from contract here" function, then "confirm withdrawal", then an acknowledgement. [Directive 2023/2673](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023L2673) Check exceptions and national law. It is separate from cancelling renewals.
- **UK subscriptions:** new rules for consumer contracts made from 1 January 2027: joined online means able to leave online, with reminders and confirmation of ending within 24 hours. [Guidance](https://assets.publishing.service.gov.uk/media/6acf97da2de3184ccf8b814e/subscription-contracts-rules-guidance.pdf)
- **US subscriptions:** the FTC "click to cancel" rule was struck down in July 2025 and [formally removed in February 2026](https://www.federalregister.gov/documents/2026/02/12/2026-02866/revision-of-the-negative-option-rule-withdrawal-of-the-cars-rule-removal-of-the-non-compete-rule-to). A [first step towards a new rule](https://www.federalregister.gov/documents/2026/03/13/2026-04952/rule-concerning-the-use-of-prenotification-negative-option-plans) followed in March 2026. [ROSCA](https://www.law.cornell.edu/uscode/text/15/8403) still requires clear terms, express consent and simple cancellation. State laws were not checked.
- **EU discounts** †: based on the lowest price in the previous 30 days.
- **EU imports:** a EUR 3 duty per item on parcels up to EUR 150 from 1 July 2026, and a EUR 2 handling fee per item from 1 November 2026 †. IOSS stops at EUR 150.
- **US sales tax** †: commonly triggered at $100,000 of sales in a state; rules vary.
- **EU marketplaces:** verify trader identity before they sell (Digital Services Act, Article 30). Micro and small enterprises are exempt.
- **EU Digital Fairness Act:** only a proposal (November 2026). Do not treat it as law.

## Privacy and security

- **GDPR:** answer rights requests within one month. Report a breach to the authority within 72 hours where feasible, unless risk is unlikely. Written contracts with processors. [Text](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32016R0679)
- **EU cookies:** consent before optional analytics and advertising unless a national exemption clearly applies. The proposed "Digital Omnibus" changes to GDPR and cookies are not law.
- **UK cookies:** since 5 February 2026 †, simple statistics and appearance cookies may skip consent with clear information and an easy way to object. [Schedule 12](https://www.legislation.gov.uk/ukpga/2025/18/schedule/12) Advertising still needs consent. Do not apply this to EU visitors.
- **California:** honour Global Privacy Control and, since 1 January 2026 †, show that it was processed. Other states have similar rules.
- **US children (COPPA):** updated rule in effect, main compliance date 22 April 2026: written retention policy and separate parental consent for non-essential sharing. [Rule](https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm)
- **EU Cyber Resilience Act:** makers of installed apps and connected products report exploited vulnerabilities since 11 September 2026 (24 hours, 72 hours, final report). Main duties from 11 December 2027. Ordinary websites are not in themselves covered. [Commission](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)
- **Payments:** PCI DSS v4.0.1. Embedded card forms need protection from page scripts or the provider's written confirmation; full redirects are exempt from that point. [PCI](https://www.pcisecuritystandards.org/faqs/1588/)

## AI

- **EU AI Act transparency (Article 50):** applies since 2 August 2026; extra time to mark output from older generative systems ended 2 December 2026. High-risk duties were moved to 2 December 2027 (Annex III uses) and 2 August 2028 (AI in regulated products). [Regulation 2026/1744](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744)
- **US copyright:** prompts alone are not enough for protection; human contributions can be. [Copyright Office](https://www.copyright.gov/ai/)
- US state chatbot laws were not checked.

## AI crawlers and `robots.txt`

Search and training use different names, so a site can allow one and refuse the other. This is the owner's decision. `robots.txt` is a request, not a lock.

| Company | Being found in its answers | Training | Notes |
| --- | --- | --- | --- |
| [OpenAI](https://developers.openai.com/api/docs/bots) | `OAI-SearchBot` | `GPTBot` | Changes take about 24 hours |
| [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | `Claude-SearchBot`, `Claude-User` | `ClaudeBot` | |
| [Perplexity](https://docs.perplexity.ai/guides/bots) | `PerplexityBot` | | `Perplexity-User` generally ignores `robots.txt` |
| [Google](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) | `Googlebot` | `Google-Extended` | The second is only a name in `robots.txt`, not a crawler, and does not affect Search |

## Email senders

- Gmail: over 5,000 messages a day needs SPF, DKIM, DMARC and one-click unsubscribe; spam rate below 0.3%. [Google](https://support.google.com/a/answer/81126) Yahoo is similar. Microsoft requires the same sign-in records above 5,000 a day †.

## App stores

- **Google Play:** new apps and updates target API level 36 since 31 August 2026. [Android](https://developer.android.com/google/play/requirements/target-sdk) Personal accounts created after 13 November 2023 need 12 testers for 14 continuous days first. [Play](https://support.google.com/googleplay/android-developer/answer/14151465) Allow for this in the launch date.
- **Apple:** builds use Xcode 26 and its SDKs since 28 April 2026. [Apple](https://developer.apple.com/news/upcoming-requirements/)
- **Paying for real-world services on Apple:** goods and services used outside the app must not use Apple's purchase system; one-to-one live services may use another way; one-to-few and one-to-many live services inside the app must use Apple's. Rule 3.1.3, with exceptions for the United States shop. [Apple](https://developer.apple.com/app-store/review/guidelines/)
- **Health on Google Play:** every app fills in the Health apps form, including those with no health features. Health apps that are not medical devices say so in the store text, and the privacy page is a normal web page, not a PDF. [Play](https://support.google.com/googleplay/android-developer/answer/16679511)
- **Exact alarms on Google Play:** `USE_EXACT_ALARM` only for alarm, timer and calendar apps. [Play](https://support.google.com/googleplay/android-developer/answer/16558241)
- **Health app breaches, US †:** the FTC's rule covers health apps outside HIPAA, and sharing health data without permission can count as a breach. Its pages refused to open, so get the current duties from a lawyer.
- **Fees and outside payment links:** different by region and still in court in the US. Always look them up.

## Versions

- **Node.js:** 26 is Active LTS. 24 is in maintenance until April 2028 and 22 until April 2027. 20 is no longer supported. [Schedule](https://github.com/nodejs/Release)
- **Expo:** SDK 58 with React Native 0.88 is stable. Use the React Native version the SDK names, not the newest. [Changelog](https://expo.dev/changelog)
- **Front end:** React 19.3, Next.js 16.5, Astro 7.5, Vite 8.4, Tailwind CSS 4.3, TypeScript 7.1, React Router 8.5. Run `npm view <package> version` for the latest.
- **Next.js security:** use at least 16.5.2, or 15.5.31 on version 15 (fixes published 15 December 2026). Critical flaws were fixed in 16.4.1 and 15.5.28. [Notices](https://github.com/vercel/next.js/security/advisories)
- **Cloudflare and Supabase:** Wrangler 4.177 (previews need 4.135), Hono 5.0, `@supabase/supabase-js` 2.121, `@supabase/ssr` 0.12. Cloudflare now recommends its newer `cf` tool for new projects; its database commands act on the live database unless given `--local`.
- **Back end:** Express 5.3, Fastify 5.12, Prisma 8.0. PostgreSQL 19 came out on 19 November 2026; each major version is supported for five years. [Policy](https://www.postgresql.org/support/versioning/)
- **AWS free plan:** new customers get up to $200 in credits over 6 months. [AWS](https://aws.amazon.com/free/)
- **HTTPS certificates:** at most 200 days now, 100 from 15 March 2027, 47 from 15 March 2029. Automate renewal. [CA/B Forum](https://cabforum.org/working-groups/server/baseline-requirements/requirements/)
- **OWASP:** Top 10 2025, API Top 10 2023, ASVS 5.0.0, LLM Top 10 2026 †. [OWASP](https://owasp.org/)

## Browser features

From the official [web-features](https://github.com/web-platform-dx/web-features) data, 3.51.0. Look one up at [webstatus.dev](https://webstatus.dev/).

- **Safe (widely available):** `dialog`, container size queries, `:has()`, nesting, subgrid, `light-dark()`, `text-wrap: balance`, cascade layers, OKLCH, `Intl.Segmenter`.
- **In all main browsers, older ones need a fallback:** `popover`, `@starting-style`, `<details name>`, `scrollbar-gutter`, `content-visibility`, relative colours, view transitions within a page, button commands (`commandfor`), `field-sizing`, `@scope`.
- **Only since late 2026, so extra polish only:** scroll-driven animation (October), anchor positioning and view transitions between pages (8 December), `popover=hint` and `dialog closedby` (14 December).
- **Not in every main browser:** `text-wrap: pretty`, `interpolate-size`, styled `<select>`, speculation rules.

## Google Search updates †

Core update 2 to 18 December 2026, spam update 8 to 9 December. Compare a traffic drop with these dates before changing a site. [Dashboard](https://status.search.google.com/)

## Not checked

UK email rules (PECR), UK private-sector accessibility duties, transfers of data abroad, NIS2, national differences within the EU, and all countries not named here. Research these when a project needs them.
