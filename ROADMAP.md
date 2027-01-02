# Roadmap

What heat learns next, in order. This file sits outside the `heat` folder, so installing the skill stays small. The rules for each round are in [improving.md](heat/references/improving.md).

**Now:** stage 3, apps. The seven rounds of stage 1 and the ten of stage 2 are finished, and the lessons are merged into `main`. Two demos are approved and live. The last one of stage 2, a travel marketplace with a new look, waits for the owner's opinion. Rounds 1 to 3 of stage 3 are done: the booking app the owner chose is built whole. To finish the stage it must be opened on a real phone, which needs the owner's yes to publish it.

## Commands

| Write | What happens |
| --- | --- |
| `/heat next stage` | Check that the current stage is really finished, list what is still weak, and ask. After a yes, start round 1 of the next stage |
| `/heat continue` | Carry on with the current stage: the next unfinished round below |
| `/heat monthly update` | Look after a live shop or site for the month: new products, sale banners, stock, backups, updates, a short report. It follows [monthly.md](heat/references/monthly.md) |

A plain "continue", without `/heat`, is not this command. It means whatever the project's own instructions say.

## How a round works

1. Work on one topic only, on its own branch: `heat/stage-<n>-round-<n>-<topic>`. Never straight to `main`.
2. Read the best sources whole. Record honestly what was read, what was read in part, and what was blocked.
3. Test old against new. Keep only what makes the work better, and say what lost.
4. Update this file, the guides and the lesson log. If the tests pass and the skill is better, check for secrets, client names and personal details, then merge into `main` and push. The owner gave this OK for all rounds on 31 December 2026.
5. A new demo is never added without its own yes. The Abgil and "Wait for dark" demos are not changed or removed unless the owner asks.
6. A stage ends with something real that proves it, not with a longer skill.

## Stage 1: Websites

Proof: one full website for a made-up luxury brand: [Abgil](https://harisrizvi.com/dev-skill/demos/abgil/).

**Finished 31 December 2026.** Each round was tested by building the same thing twice, from the old rules and from the new. The results, the ties and the first failures are in the [lesson log](heat/references/sources.md). Still weak, and not to be claimed: nothing was tried on a real phone, in Safari or Firefox, or with a real screen reader; the security test was our own; the author of the rules also wrote the tests.

| Round | Topic | State |
| --- | --- | --- |
| 1 | Design and motion | Done: guide written, three directions made, the chosen one built whole and approved. Not yet tried on a real phone, Safari or Firefox |
| 2 | 3D and WebGL: models, light, materials, loading, weak phones | Done: new guide `webgl-3d.md`. Not tried on a real phone |
| 3 | Front end: structure, components, forms, accessibility | Done: new guide `forms-components.md`. Not tried with a real screen reader |
| 4 | Back end and databases | Done: new guide `data-recipes.md`, tested on PostgreSQL 16 |
| 5 | Login and security | Done: new guide `sign-in.md`. A test by ourselves, not a professional audit |
| 6 | Speed and SEO | Done: new guide `speed.md`. Measured on one computer, not on real visitors |
| 7 | Testing and launch | Done: new guide `launch.md` and a site checker |

## Stage 2: E-commerce websites

A normal website with a shop built in, not a shop with a website stuck on.

- **Shop:** products, sizes, stock, search, cart, checkout, discounts, orders, delivery, returns
- **Paying:** cash on delivery, cards, JazzCash, Easypaisa, bank transfer. Read each provider's own current documents first, and test with its test account
- **Owner's page:** adding a product, changing a price and handling an order must be easy for someone who is not technical
- **Monthly upkeep:** new products, sale banners, stock, backups, updates, reports. This becomes `/heat monthly update`
- **Choosing:** when Shopify, WooCommerce or a custom shop is right, with real yearly costs
- **Awkward cases:** the last item bought twice, a payment that arrives late or twice, a parcel refused at the door, a discount used again, a return after a sale

Proof: a working shop for a made-up brand, ordered from on a phone by each payment type in test mode.

| Round | Topic | State |
| --- | --- | --- |
| 1 | Learning: choosing, checkout, payments, wrong money, cash on delivery, owner's page, monthly update | Done: new guide `shop.md`, seven awkward money cases tested on PostgreSQL. Not read: the guides JazzCash and Easypaisa give to merchants |
| 2 | Three directions for a made-up brand with a shop | Built and tested on desktop and phone sizes. The owner chose direction 3, the dark orchard |
| 3 | The chosen one, built whole, with a working shop | Built: home, five products, checkout, order page, owner's page, server and database. Ordered from at phone and desktop size by all five payment types in our own test mode. **The owner kept the shop and rejected the look** as bland and cartoonish. Not done: the real test accounts of JazzCash, Easypaisa or a bank; a real phone; product search, left out because there are five products |
| 4 | Three new directions with real photos, for a made-up fashion brand on the same shop | Built with licensed photos, home and product page, tested at six screen sizes. The owner chose direction 2 |
| 5 | The chosen direction as a full website on the shop engine | Built: seven pieces in sizes, five ways to pay in test mode, order page, owner's page. Tested on PostgreSQL and in the browser, at six screen sizes. **Approved and published.** Not done: a real phone, Safari, Firefox, real payment accounts |
| 6 | `/heat monthly update`, tried on a shop with planted problems | Done: new guide `monthly.md`. The old lines found 7 of 17 problems, the new guide 17. Not tried on a real shop with real customers, on Shopify or on WooCommerce |
| 7 | Travel marketplace for a made-up brand: learning, then three directions | Done: new guide `marketplace.md`, tested on PostgreSQL 16. Three directions built and shown. The owner chose direction 1 |
| 8 | The chosen direction as a full marketplace | Built: search by a sentence, filters, map, compare, booking, shared payment, voting, day plan, weather choices, host's page, owner's page, server. Tested on PostgreSQL, with two browsers on one server, and at five screen sizes. **The owner rejected the look, so it is not in the repository; the working parts are kept.** Not done: a real phone, Safari, Firefox, a real payment account, a professional security test |
| 9 | A new look for the marketplace | Three new directions, each with a complete home page, an experience page, compare, one feature of its own and a phone version. New rule in `studio-design.md`: professional colours and a complete site. The owner chose direction 2, "The right month" |
| 10 | The chosen look on every page of the marketplace that already worked | Built: dates for a whole year, sold only in the good months, and a complete site with places, guides and help. All tests run again, on PostgreSQL and at five screen sizes. **Shown, waiting for the owner.** Not done: a real phone, Safari, Firefox, a screen reader, a real payment account |

## Stage 3: Apps

Gym, health and booking apps: accounts, plans, reminders, working offline, store rules, and extra care with health data.

Proof: one booking app running on a phone.

| Round | Topic | State |
| --- | --- | --- |
| 1 | Learning: kind of app, offline, two phones, reminders, plans and the door, health data, screens, stores | Done: new guide `apps.md`. Twelve awkward situations with simulated phones on PostgreSQL 16: old rules 2, new 12. Not tried on a real phone. Not read: the US health breach rule, whose pages refused to open |
| 2 | Three directions for a made-up booking app | Done: rooms you walk through, "Today I feel", and a week of effort and rest. Each one books, cancels, works offline and passed the same tests. The owner chose the rooms |
| 3 | The chosen one, built whole and running on a phone | Built and tested: accounts, passes, waiting list, door code, notes without a signal, reminders, a coach's screen and a real server. Opened on phone-sized screens in Chromium only. **Still open: a real phone.** The demo waits for the owner's yes |

## Stage 4: Money apps

Banking-style design, security and privacy: clear balances, safe transfers, limits, records that cannot be quietly changed, and what the law asks for.

A guide does not make heat a bank, a lawyer or a security auditor. Anything that moves real money needs a licensed partner and an independent security test first.

Proof: a demonstration with made-up money only, attacked on purpose, with the results written down.
