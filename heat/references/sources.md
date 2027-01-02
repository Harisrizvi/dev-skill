# Lesson log and sources

Nothing here is needed to do a job. It records where the rules came from. Guides also list their own sources at the end.

## Lesson log

- 2026-12-24: First version, from parts of about ten GitHub guides and three CodePen pens.
- 2026-12-24: Lessons from a portfolio that took three designs: keep the original's character, one continuous 3D world, fair speed tests, safer publishing.
- 2026-12-24: Website content, SEO, trust and handover, from the author's own website content and SEO framework.
- 2026-12-24: Writing guide for every content format, and SEO rules checked against Google, usability research, WCAG and US/UK advertising rules.
- 2026-12-24: Product, engineering, growth and selling, AI and laws guides, from the author's own digital product framework plus research. Corrected the password hashing rule.
- 2026-12-24: Front-end and back-end tool guides, after checking heat against the roadmap.sh full-stack roadmap and the roadmaps it links to.
- 2026-12-24: Quality and design-quality guides, plus databases, Kubernetes, reliability targets, pricing, retention and AI crawlers, from public Claude skills on GitHub. Key facts were checked against official documentation, because some popular skills were wrong or out of date.
- 2026-12-30: Cloudflare and Supabase guide; better steps for finding bugs, API and database changes, stretch-testing screens, newer browser features, and missing pages in single-page apps. The improvement process is now written down in `improving.md`. This log and the sources moved here so `SKILL.md` loads faster.
- 2026-12-30: Every `improve` now ends with one small original demo, shown first and added to GitHub only after its own yes.
- 2026-12-30: Stage 1, round 1. The first demo was rejected for looking basic, so the bar was raised: new `studio-design.md` and `design-log.md`, three directions before any build, strict scoring, and a long plan in `ROADMAP.md`.
- 2026-12-31: Stage 1, round 2. New `webgl-3d.md`. Tested on one product viewer built twice. Download 24.7 to 0.5 MB, draw calls 74 to 3, memory after closing 67 MB a time to 0, frames while still 6 to 0. Ties: colour of a flat label, answer to lost graphics. **Lost at first:** the filmic tone curve looked worse than no curve, so the rule now says neutral.
- 2026-12-31: Stage 1, round 3. New `forms-components.md`. Tested on one order page built twice in React 19, 16 checks: old rules 4, new rules 16. Ties: message tied to its field, axe, sent once, no sideways scroll. Both versions were written by the same author, who knew the checks.
- 2026-12-31: Stage 1, round 4. New `data-recipes.md`. Nine checks on PostgreSQL 16 with crowds and crashes. Better in seven: same order 20 times (20 charges to 1), crash after charging (2 to 1), opposite baskets (185 of 200 lost to 0), coupon (10 uses to 1), lost job, reason of a failure kept, restore with a working login. Ties: same key with other data refused, and `lock_timeout`, which the old rules already had. The old version was a plain reading of the old rules; a careful developer could have done better with them.
- 2026-12-31: Stage 1, round 5. New `sign-in.md`. One small sign-in service built twice on our own machine and attacked in 19 ways: old rules 5, new 19. Ties: used link, guessing from many addresses, form from another site, new session, sign-out. The first version is a plain reading of the old rules, which advise using a ready library; a good library would have passed many of these.
- 2026-12-31: Stage 1, round 6. New `speed.md`. One list page with 1,500 products built twice, slow phone settings. Main picture 2,760 to 816 ms, press on a filter 128 to 56 ms, next page 224 to 24 ms, Back kept in memory no to yes, page without scripts empty to complete. Tie: nothing jumped in either. The product-page advice was not tested.
- 2026-12-31: Stage 1, round 7. New `launch.md` and `scripts/check-site.mjs`. Tested on a small site with nineteen planted faults: all found, and nothing reported on the repaired copy. The old rules named about half of these faults but had no way to look for them. On our own live demo it found one real fault. We planted the faults ourselves, so strange new ones may slip through.
- 2026-12-31: Stage 2, round 3. The full fruit shop, built by the rules of `shop.md`. New section 11 there, from what broke. `check-site.mjs` did not follow `<base href>` and reported 23 files missing that were there; now none. Nothing new was read for this round. The shop's rules pass 96 checks on PostgreSQL and 88 in the browser's PostgreSQL, the server 51, and a test buyer and owner 210 steps at desktop and phone size. **Broke at first:** an order lost by a quick reload in the demo, a mistyped code that blocked the order, an answer drawn on a page already left. The tests are our own, and the payment pages are our own test pages, not a provider's.
- 2027-01-01: Stage 3, round 1. New `apps.md`: what may wait offline and what may not, reminders planned again after each sync, clearing the phone, door codes, health data, stores. Twelve situations with simulated phones: old 2, new 12. The old advice to save everything on the phone first was wrong for bookings and is corrected.
- 2027-01-01: Stage 3, round 2. Three directions for a booking app. Nothing new was read: the lessons come from building and testing. 220 checks on the three together (rules, offline, a lost signal, keyboard, four screen sizes, double text size, an automatic accessibility check). With the offline rule removed on purpose the test stopped, as it should. Found by testing and now in `apps.md`: a line drawn over a chart that swallowed the press, and broken words at double text size. The club's server was simulated inside the page; not tried on a real phone, in Safari or Firefox, or with a screen reader.

## Read on 30 December 2026

What was really read, and how much. "Last change" is the newest change in the repository on that day.

| Source | Read | Last change |
| --- | --- | --- |
| [Cloudflare docs](https://github.com/cloudflare/cloudflare-docs): Workers static assets, limits, secrets, previews, version skew, D1, Turnstile, R2 | Part: about 20 pages, several cut short | 2026-12-30 |
| [cloudflare/skills](https://github.com/cloudflare/skills), Workers best practices | Whole main file; most of two of its guides | 2026-12-17 |
| [Supabase docs](https://github.com/supabase/supabase): access rules and their speed, API security, keys, production, migrations | Mostly whole; two pages in part | 2026-12-30 |
| [supabase/agent-skills](https://github.com/supabase/agent-skills), main skill | Whole file | 2026-10-02 |
| [Google engineering practices](https://github.com/google/eng-practices) | Whole, except one page in part | 2024-09-18 (stable) |
| [TigerBeetle style](https://github.com/tigerbeetle/tigerbeetle/blob/main/docs/TIGER_STYLE.md) | Whole file | 2026-12-18 |
| [Basecamp Fizzy](https://github.com/basecamp/fizzy), style and agent files | Whole files | 2026-12-30 |
| [Ghostty](https://github.com/ghostty-org/ghostty), AI policy and contributing | Whole, and part | 2026-12-29 |
| [strong_migrations](https://github.com/ankane/strong_migrations) | Part: the list of checks | 2026-12-26 |
| [Brandur Leach's site](https://github.com/brandur/sorg), soft deletion, log lines, idempotency, paging | Three whole, three in part | 2026-12-30 |
| [mattpocock/skills](https://github.com/mattpocock/skills), debugging, design, tests, review and others | Whole main files; one in part | 2026-12-28 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills), break-ui and fix-layout-shift | Whole, and most | 2026-12-27 |
| [Zalando API guidelines](https://github.com/zalando/restful-api-guidelines), compatibility | Part of the chapter | 2026-12-09 |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills), deprecation | Part | 2026-12-29 |
| [Vercel React practices](https://github.com/vercel-labs/agent-skills) | Part: the list of rules, not the rules | 2026-12-11 |
| [web-features](https://github.com/web-platform-dx/web-features), official browser-support data | Looked up 34 features | version 3.51.0 |
| Google Search documentation | **Blocked.** Search summaries only | not known |
| Browser news on web.dev | Search summary only | not known |

## Earlier sources

- Public Claude skills on GitHub (December 2026), read for ideas and written in our own words. Main ones are listed at the end of `references/quality.md` and `references/design-quality.md`. Also [timescale/pg-aiguide](https://github.com/timescale/pg-aiguide), [mongodb/agent-skills](https://github.com/mongodb/agent-skills), [LukasNiessen/kubernetes-skill](https://github.com/LukasNiessen/kubernetes-skill), [paulip114/sre-practice-skills](https://github.com/paulip114/sre-practice-skills), [laguagu/claude-code-nextjs-skills](https://github.com/laguagu/claude-code-nextjs-skills), [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills), [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo), [DenisSergeevitch/agents-best-practices](https://github.com/DenisSergeevitch/agents-best-practices), [heydamir/unslop](https://github.com/heydamir/unslop) (CC BY 4.0), [content-designer/ux-writing-skill](https://github.com/content-designer/ux-writing-skill), [rampstackco/claude-skills](https://github.com/rampstackco/claude-skills)
- [roadmap.sh full-stack](https://roadmap.sh/full-stack): used as a checklist of topics. Its text is copyrighted, so never copy it
- [react.dev](https://github.com/reactjs/react.dev), [bulletproof-react](https://github.com/alan2207/bulletproof-react), [OWASP Cheat Sheets](https://github.com/OWASP/CheatSheetSeries), [How To Secure A Linux Server](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server) (section list and SSH parts), and the official Next.js, TypeScript, Tailwind, Docker, GitHub, PostgreSQL, Redis, AWS and MDN documentation
- Two frameworks by the author, on digital products and on website content and SEO, corrected and extended in `references/`
- [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices)
- [goldbergyoni/javascript-testing-best-practices](https://github.com/goldbergyoni/javascript-testing-best-practices)
- [donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer)
- [thedaviddias/Front-End-Checklist](https://github.com/thedaviddias/Front-End-Checklist)
- [emilkowalski/skills](https://github.com/emilkowalski/skills)
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)
- [mithi/react-philosophies](https://github.com/mithi/react-philosophies)
- [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance)
- Headings only: [clean-code-javascript](https://github.com/ryanmcdermott/clean-code-javascript), [css-protips](https://github.com/AllThingsSmitty/css-protips), [domain-driven-hexagon](https://github.com/Sairyss/domain-driven-hexagon), [karanpratapsingh/system-design](https://github.com/karanpratapsingh/system-design)

## Read for stage 1, round 1 (design and motion), 30 December 2026

| Source | Read |
| --- | --- |
| Codrops case studies by the studios themselves: [Bonhomme](https://tympanus.net/codrops/2026/08/03/the-story-is-in-the-interaction-bonhommes-digital-experiences-for-luxury-brands), [Emotion Agency](https://tympanus.net/codrops/2026/12/18/emotion-agency/), [The Spark](https://tympanus.net/codrops/2026/01/09/the-spark-engineering-an-immersive-story-first-web-experience/), [Telha Clarke](https://tympanus.net/codrops/2026/02/25/reshaping-telha-clarkes-digital-home-from-wordmark-to-motion-system/), [What the Rain Saw](https://tympanus.net/codrops/2026/12/02/what-the-rain-saw), [kinetic type with GSAP](https://tympanus.net/codrops/2026/11/10/kinetic-typography-gsap) | Whole text. Some code samples did not load |
| Codrops case studies: [Noho](https://tympanus.net/codrops/2026/10/15/noho-redesign), [Trionn](https://tympanus.net/codrops/2026/07/15/the-architecture-behind-trionn-coordinating-gsap-three-js-lenis-and-web-audio/) | Most of the text; the end was cut off |
| Two sites the owner named as the level to reach | Opened on desktop and phone: one whole home page, one home page only |
| [Oryzo](https://oryzo.ai) | Whole page on desktop and phone. Some fonts were blocked, so its type was not judged |
| [Lusion](https://lusion.co) | First screen only: it went back to its loader when scrolled |
| [CSS Design Awards](https://www.cssdesignawards.com) | Winners lists only |
| [The FWA](https://thefwa.com) | Menus only: the content did not load |
| [Awwwards](https://www.awwwards.com) | **Failed** (server error). Search summaries of its 2026 winners only |
| [Active Theory](https://activetheory.net) and four other winners | **Did not display here**: unsupported browser or blocked files |
| Clay perfume craft of Kannauj, for the demonstration | Search summaries only |
| Unsplash | Refused at first. Later used through its official interface with the owner's key: 16 photos for the three fashion directions, credited on the pages |
| Pexels | **Not used.** No new keys were being given |
| Wikimedia Commons | Refused at first, then allowed slowly. Three photos chosen; the licence and author were read on each photo's own page |

## Read for stage 1, round 2 (3D and WebGL), 31 December 2026

| Source | Read |
| --- | --- |
| [three.js manual](https://github.com/mrdoob/three.js/tree/dev/manual): disposal, loading models, WebGPURenderer | Whole pages |
| The same: colour management, transparency, drawing on demand | Most of each page |
| three.js reference: renderer, environment maps, physical material, instances, batches, KTX2 loader | Part: the opening of each page |
| [WebGL best practices](https://github.com/mdn/content), MDN | Most |
| [KTX artist guide](https://github.com/KhronosGroup/3D-Formats-Guidelines) | Most |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber): pitfalls, scaling | One whole, one in part |
| [glTF Transform](https://github.com/donmccurdy/glTF-Transform) command line | Whole main file |

## Read for stage 1, round 3 (front end), 31 December 2026

| Source | Read |
| --- | --- |
| [GOV.UK Design System](https://github.com/alphagov/govuk-design-system): validation, names, error summary, error message | Most of each page |
| The same: addresses, question pages, phone codes, passwords | Part of each |
| [ARIA Authoring Practices](https://github.com/w3c/aria-practices): dialog, combobox, "read me first" | Part of each |
| [WCAG 2.2 Understanding](https://github.com/w3c/wcag): seven rules on focus, size, dragging, repeats, sign-in, status | The first half of each |
| [React](https://github.com/reactjs/react.dev): the form element | Part |

## Read for stage 1, round 4 (back end and databases), 31 December 2026

| Source | Read |
| --- | --- |
| [PostgreSQL manual](https://github.com/postgres/postgres/tree/master/doc/src/sgml): read committed, advisory locks, SQL dump, `alter table` notes | Those parts |
| [Idempotency keys](https://brandur.org/idempotency-keys), Brandur Leach | About the first half |
| [Queues in PostgreSQL](https://brandur.org/postgres-queues), the same (2015; the cause is still true, the tools have changed) | Most |
| [Strong Migrations](https://github.com/ankane/strong_migrations) | Part |

## Read for stage 1, round 5 (login and security), 31 December 2026

| Source | Read |
| --- | --- |
| [The Copenhagen Book](https://github.com/pilcrowonpaper/copenhagen): password reset | Whole page |
| The same: sessions, email, passwords, OAuth, passkeys, two steps, tokens, forged requests | Most of each page |
| [OWASP cheat sheets](https://github.com/OWASP/CheatSheetSeries): forgotten password, forged requests, content security policy | Part of each |

## Read for stage 1, round 6 (speed and SEO), 31 December 2026

| Source | Read |
| --- | --- |
| [web.dev's open copy](https://github.com/GoogleChrome/web.dev) (last changed 29 October 2023): largest picture | Most |
| The same: instant Back, long tasks, page size | Part of each |
| Google Search and Chrome documentation | **Blocked** from this computer |

## Read for stage 1, round 7 (testing and launch), 31 December 2026

| Source | Read |
| --- | --- |
| [Playwright](https://github.com/microsoft/playwright) documentation: best practices | Most |
| The same: clock, accessibility | The opening of each |
| [Testing for Node](https://github.com/goldbergyoni/nodejs-testing-best-practices) | The list of rules, not each explanation |

## Read for stage 2, round 1 (shops), 31 December 2026

| Source | Read |
| --- | --- |
| Google Search: [filters](https://developers.google.com/crawling/docs/faceted-navigation) | Whole page |
| Google Search: merchant listings, variants, addresses, paging | Part of each |
| [Google Merchant Center](https://support.google.com/merchants/answer/7052112) product data | Only the list of what is required |
| Chrome on [opening pages in advance](https://developer.chrome.com/docs/web-platform/prerender-pages) | The first half |
| OWASP: [payment gateways](https://github.com/OWASP/CheatSheetSeries) | Whole page |
| OWASP: webhooks | Most |
| [WooCommerce developer docs](https://github.com/woocommerce/woocommerce): payment gateways, large order tables | Part of each |
| JazzCash test site | **Refused** |
| Baymard, Shopify, Easypaisa, refused-parcel figures | Search summaries only |

**Test.** Seven situations on PostgreSQL 16, once by the old rules and once by the new: paid late after the last one was sold, a wrong amount, one bank receipt used twice, a refused parcel reported twice, cash still with the courier, a price that changed while buying, and three returns after a discount. Old 0 of 7, new 7 of 7. The old side was given everything the old rules already said, such as ignoring a repeated message. The same author wrote both sides, and chose cases where the old rules looked thin. The first run gave an empty answer for the last case, because of a fault in the test itself; it was fixed on both sides.

## Stage 2, round 6 (the monthly update), 31 December 2026

No new reading: this round was a trial. The ten old lines were followed on a made-up shop on PostgreSQL 16 with seventeen planted problems, then the new guide was. Old: 7 found. New: 17. The guide was written after seeing what the old lines missed, by the person who planted the problems, so the score shows that the steps work, not that they catch everything. The site checker was run on both live demos. Not tried: a real shop, Shopify, WooCommerce.

## Read for stage 2, round 7 (marketplaces), 31 December 2026

| Source | Read |
| --- | --- |
| Airbnb: [2026 summer release](https://news.airbnb.com/airbnb-2026-summer-release/), [split payments, 2017](https://news.airbnb.com/airbnb-makes-group-travel-easy-with-global-launch-of-split-payments/), [social features](https://news.airbnb.com/introducing-social-features-for-airbnb-experiences/), [fees for experiences](https://www.airbnb.com/help/article/3164/airbnb-service-fees-for-experiences) | Most of each |
| Withlocals: [cancelling and refunds](https://helpcenter.withlocals.com/en/articles/627941-cancellation-and-refund-policy) | Whole page |
| FareHarbor: [bad weather](https://fareharbor.com/blog/how-to-turn-tour-weather-disruptions-into-loyalty-building-moments) | Most |
| Viator for partners: [cancelling](https://partnerresources.viator.com/travel-commerce/merchant/cancellation-policies/) | The parts on refunds and reasons |
| Baymard: [tours and experiences](https://baymard.com/blog/tours-and-experiences-launch), [meeting place map](https://baymard.com/research-articles/tours-and-experiences-provide-a-route-map) | About half of each. The full study is paid and was not read |
| G Adventures: [Ripple Score](https://www.gadventures.com/about-us/ripple-score/); Much Better Adventures: [Fair Share Rate](https://www.muchbetteradventures.com/about/fair-share-rate/) | Most |
| GuruWalk: [AI planner](https://www.guruwalk.com/ai); Trip.com: [planner](https://us.trip.com/blog/trip-planner-tool/) | Parts |
| Tripadvisor and Viator summer update; GetYourGuide's April 2026 news | **Refused.** Search summaries only |

These are mostly the companies' own words about themselves. None of the sites was used as a customer.

**Test.** Eight situations on PostgreSQL 16, once by the eight old lines on marketplaces and bookings, read literally, and once by the new guide: twenty buyers for the last places, a price split three ways, a friend who never pays, a friend who pays late, a move to a full date, a commission changed later, weather with no answer, and places cut below what is sold. Old 0 of 8, new 8 of 8. The old side did not get the stock and money rules that other guides in this skill already had, which would have helped it with some, and the same author wrote both sides. Then only on the new side: payouts early, five at once and followed by a refund, and 48 moves both ways at once, with places and people still equal at the end. One check first counted wrongly because the test script made too many bookings; it was fixed and run again.

**Building it (stage 2, round 8).** No new sources were read; these lessons come from building and testing. Results on one computer: 33 rule tests on PostgreSQL 16; eleven journeys in Chromium; 24 checks with two phone-sized browsers on one server, including both booking the last place at once; five screen sizes for overlaps, cut text and sideways scrolling. With the check on places removed on purpose, four tests failed, as they should. The author of the rules also wrote the tests. Not tested: a real phone, Safari, Firefox, a screen reader, a real payment company.

## Read for stage 3, round 1 (apps), 1 January 2027

| Source | Read |
| --- | --- |
| Android: [offline first](https://developer.android.com/topic/architecture/data-layer/offline-first), [alarms](https://developer.android.com/develop/background-work/services/alarms), [Doze](https://developer.android.com/training/monitoring-device-state/doze-standby) | Whole pages, nearly |
| Android: message permission, channels, backup, Health Connect | The parts used |
| Apple: [notifications](https://developer.apple.com/design/human-interface-guidelines/notifications), local messages, asking permission, [protecting health data](https://developer.apple.com/documentation/healthkit/protecting-user-privacy), file encryption, background work, web push, tabs, onboarding | Most of each, without the code |
| Apple: [review rules](https://developer.apple.com/app-store/review/guidelines/) | The rules on health, payment, accounts, messages and templates, not the whole |
| Apple: [deleting accounts](https://developer.apple.com/support/offering-account-deletion-in-your-app/) | Whole page |
| Google Play: health apps, health form, account deletion, testing for new accounts | Most of each |
| Google Play: target version, exact alarms | The parts used |
| Expo: local first, secure store, updates, web apps | Most of each |
| Expo: notifications, SQLite | The parts used; both are long |
| WebKit: [web push](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/), [storage](https://webkit.org/blog/14403/updates-to-storage-policy/), the seven-day limit | Most of each; the last in part. They are from 2020 to 2023 |
| web.dev: updating, installing, lasting storage, offline methods; MDN: background sync, storage limits | Most, except offline methods, of which a small part |
| OWASP mobile standard: storage and privacy | The two short pages, not the tests behind them |
| US FTC: health breach rule | **Refused.** Search summary only |

**Test.** One small booking server on PostgreSQL 16 and simulated phones with their own clock, storage and reminders, built once from the old rules and once from the new. Twelve situations: old 2, new 12. Ties: a class after the clocks change, and a reply lost on the way, which the old rules already handled. The old side followed "save on the device first and send later" for bookings too, as the old text said for everything; a careful developer might not have. On the new side only: an edit from an old version, one credit used for two classes at once then cancelled ten times, and forty people for five places. With clearing at sign-out removed, or reminders no longer planned again, tests failed as they should. The same author wrote both sides, chose the situations and wrote the phones. A simulated phone does not show what iPhone or Android really does with a reminder.

**The rooms, built whole (stage 3, round 3).** No new pages were read; the lessons come from building and testing. One rules file ran on PostgreSQL 16 and on PostgreSQL inside the page, with the same 75 checks on both: forty people for eight places, one code used twice at once, ten cancels of one booking, a class the club moves and cancels. Then 47 steps through the whole app, 102 checks of sizes, accessibility and text at 200%, and 27 against the real server: two people for the last place, an answer lost on the way, opening with no network. Six rules were broken on purpose, and the tests noticed each. Mistakes of ours that the work found: an old answer that came last made a new booking vanish from the screen, a screen was not redrawn when two refreshes crossed, the title over a bright photo measured 1.3:1 on a small phone, and the in-page database took 14 seconds to open until the timetable was saved in one statement (then about 2.5). Not tried: a real phone, Safari, Firefox, a screen reader, a real message on a locked screen, the camera at the door, a real mail or payment company.
