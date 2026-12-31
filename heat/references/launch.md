# Testing the whole site and going live

Read this in the last week before a site or shop goes live, on the day, and the week after. How to write good tests is in `quality.md` section 5; moving an old site is in `engineering.md` section 7. Read 31 December 2026.

Contents: 1 Order of work · 2 The checker · 3 The browser walk · 4 What to test in the server · 5 By hand · 6 Before the day · 7 The day · 8 The week after · 9 Sources

## 1. Order of work

Write down the three to five things the business loses money without: find a product, order, pay, get the email, the owner sees it. Those get tests first, and on launch day they are done for real. Everything else is second.

## 2. The checker

`scripts/check-site.mjs` comes with heat. It needs only Node, reads the site, and changes nothing. Use it on your own sites.

```bash
node ~/.claude/skills/heat/scripts/check-site.mjs https://example.com/
```

It finds: dead links and missing files, a made-up address that does not give 404, missing or repeated titles, no main heading, pictures without alt, zoom switched off, broken structured data, filler text and unfilled templates, a sitemap listing dead or hidden pages, a site blocked from search, no HTTPS, missing safety headers, and private files left readable. On a test copy add `--test-copy`: then it complains if search engines *can* find it.

"Problems" should be zero. Read "Look at these" one by one; some are choices. It reads the HTML the server sends, so a page built by scripts looks empty to it, as it does to many other readers. It does not test forms, money, sign-in or looks.

## 3. The browser walk

One test that opens every page, at 320, 390 and 1440 wide, and fails on: an error in the console, a request that failed, sideways scroll, an axe fault. Cheap, and it catches most accidents. Then one test for each journey of section 1.

- Find things as a person does: `getByRole('button', { name: 'Add to basket' })`. If the test cannot find it, a screen reader may not either.
- Wait for what should appear, never for a number of seconds.
- **Block every outside address by default**, and answer for payment and email yourself, also with "refused", "slow" and "no answer".
- Freeze the clock where time matters: a sale ending, a slot expiring, midnight in the shop's own time zone.
- Read the email the site sent and follow its link.
- Each test makes its own customer and order. Nothing depends on the order the tests run in.

## 4. What to test in the server

Start with tests that call the real server with a real database, not many tiny ones. For each action check what comes out of every door:

1. the reply · 2. what is now saved · 3. calls to other companies · 4. messages and jobs · 5. what the log and the alarm say

Doors 3 to 5 are where shops go wrong: paid but no email, refunded but still sent. Also check what must *not* have happened. Build the test database with the same migrations as the live one.

## 5. By hand

- A real, cheap phone on mobile data, in the sun. Then the keyboard only, then a screen reader for the main journey.
- Someone who has never seen it does the main journey while you say nothing.
- The owner changes a price, marks something sold out, handles an order and a return, alone.
- Every form reaches a person. Reply to that email: does the reply arrive too?

## 6. Before the day

- [ ] A test restore of the backup, in which the site works
- [ ] **Going back was tried, not only planned**: how, by whom, how long. New orders must survive it
- [ ] Domain and certificate renew by themselves. The owner holds the accounts
- [ ] Test keys and test products gone, live keys in place, test copy hidden
- [ ] Email arrives in Gmail and Outlook, not in spam (SPF, DKIM, DMARC)
- [ ] Alerts reach a phone: site down, errors rising, **no orders for longer than is normal**
- [ ] Legal pages, prices, delivery and returns read by the owner
- [ ] No new features from two days before

## 7. The day

Morning, early in the week, with the people who built it present. Not before a holiday or together with an advert.

1. Backup. 2. Release. 3. The checker on the live address. 4. A real order with real money, small, then refund it. 5. Look at it in the owner's page and the inbox. 6. Watch errors and speed for an hour. 7. Only now tell people.

Write down beforehand what makes you go back ("cannot order for ten minutes"), so nobody has to argue about it.

## 8. The week after

Each day: errors, orders against visits, searches that found nothing, addresses that gave 404, messages from customers. Add the site to Search Console and send the sitemap. Remove temporary accounts and doors. After a week, one page: what broke, what we change.

## 9. Sources

In our own words. [Playwright best practices](https://playwright.dev/docs/best-practices) and [clock](https://playwright.dev/docs/clock). [Testing for Node](https://github.com/goldbergyoni/nodejs-testing-best-practices): the five doors, blocking the outside. The checker is our own.
