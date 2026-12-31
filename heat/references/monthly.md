# The monthly update

This is `/heat monthly update`: looking after a site or shop that is already live. It takes three steps, always in this order: **look, show, change.** Tested on 31 December 2026 on a made-up shop with seventeen planted problems (section 6).

Contents: 1 Before you start · 2 Look: every site · 3 Look: a shop · 4 Show the report · 5 Change · 6 What the test showed

## 1. Before you start

- **Which site?** Find it from the open project: its live address, what publishes it, where the data is. Ask only if there is more than one or none.
- **Is there a shop?** No shop: do sections 2, 4 and 5. That is a complete monthly update, so do not invent shop work.
- **Looking changes nothing.** Use a database login that can only read, or start with `set default_transaction_read_only = on;`. Know which database you are on before the first query. If you have no access to orders, say so and ask the owner for an export. Do not guess from the public pages.
- Shopify and WooCommerce: use the admin's own lists and reports for section 3. The questions stay the same. Read the platform's current documents for updates and exports.
- Fix the dates first: today, the shop's time zone, and the **last whole month**. Compare that month with the one before it and with the same month last year. The running month is not finished, so it is never compared.

## 2. Look: every site

1. **Restore the newest backup into an empty test copy.** Four checks: how old it is, the number of rows in the main tables against live, the date of the newest record, and the number of indexes and constraints against live. An exit code of 0 proves nothing: `psql -f` returned 0 for a file cut short, and one copy had every order but not one index. Restore with `-v ON_ERROR_STOP=1` (or `pg_restore --exit-on-error`) and still count: a file cut between two commands passed even that, with no index in the copy. No database: check that the code and the uploaded pictures can be put back.
2. `scripts/check-site.mjs` on the live address. Problems must be zero.
3. Send each form once in test mode, or ask the owner to send one and say whether it arrived.
4. Speed for real visitors, addresses that gave 404, searches without a result, if the site records them. If it does not, say that instead of inventing a number.
5. End dates: domain, certificate, paid extensions, keys, cards that pay for hosting.
6. Updates waiting. Security ones first. Read what a major version changes.
7. Words that went stale: a banner or page that names a day already past, opening hours, prices, "new", people who left. **Read the words. A date field can say something else than the sentence beside it.**

## 3. Look: a shop

**Things that wait for a person.** List the number, age and amount of each. "Late" means later than the day the customer was promised.

| Ask | Usual cause |
| --- | --- |
| Paid but not sent, after the promised day | Forgotten, or no stock |
| Sent but neither delivered nor back | Lost, or the courier's message was missed |
| Cash orders delivered, money not received | Courier's payment list not matched |
| Refund promised, not sent | Nobody owns the job |
| Amount wrong, marked to check | Nobody looked |
| Customer asked to return something, no answer | It is not in the same list as orders |
| Parcel came back, neither on the shelf nor written off | It is lying on the floor |
| Unpaid, hold is over, stock still held | The timer stopped. Everybody sees "sold out" |

**Things that do not add up.**

- Stock against its own list of changes since the last count. A difference is a question, not a correction to make.
- Money received against orders marked paid, both ways.
- A size or colour whose price is far from the others of the same product (under half, or over double): often one missing digit.
- A code or banner that ends years from now, or says an end date that has passed. A code nearly used up.

**Things to sell.** Sold out for a month, with the number of people who asked to be told. Back in stock while people are still waiting for the message. No photo, no words. Not sold once in the month.

**A test order** by every payment method and at phone width, then cancel it and see the stock return. Do it on the test copy, with test keys. On the live shop only the owner places an order, with real money, and gets it back.

## 4. Show the report

One page, in the owner's language, this order:

1. **Do today:** money or customers waiting. Who, how long, how much.
2. **You decide:** each with one recommendation.
3. **The month:** orders, sales, average order, five best products, refused parcels in percent. The month before and a year ago beside them, or "no figures".
4. **I would like to change:** the list for section 5, one line each, with what could go wrong.
5. **Not checked,** and why.

Rules for the figures: a month runs from midnight to midnight **in the shop's time zone**, not the database's. A sale is an order that was not cancelled or expired. Count cash orders when delivered. Show refunds on their own line. Say the rule under the table. Under about thirty orders, show the numbers and no percentages: one order more is not growth.

## 5. Change

Ask, wait for the answer, then only what was agreed. Never on your own: sending money, writing to customers, cancelling orders, correcting stock, changing prices.

- New products, banners and codes always get a start and an end, in the shop's time zone.
- Updates: on the copy first, a test order again, then live, with the way back ready.
- After each change look at the live page. At the end run the checker again.
- Write down what was done and what waits, so that next month starts there.

## 6. What the test showed

One shop, made up, with seventeen problems planted. The same person planted them and wrote the rules, so read it as a check that the steps can be followed, not as proof for every shop.

| | Older ten lines | This guide |
| --- | --- | --- |
| Found | 7 of 17 | 17 of 17 |
| Missed by the older lines | the damaged backup, a return without an answer, a parcel lying in the shop, stock held by a dead order, people waiting for a message, a price slip of one digit, stock that does not add up, two end dates in the wrong year, a sale counted in the wrong month | |
