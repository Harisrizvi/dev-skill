# A website with a shop inside

Read this for any site that sells things. `data-recipes.md` has the exact database steps for stock and repeats, `growth-commerce.md` the short rules, `forms-components.md` the form fields, `sign-in.md` the accounts. Payment provider details, fees and laws change: check them on the day.

Contents: 1 Choose the system · 2 The shop inside the site · 3 Checkout · 4 Payments · 5 Money that arrives wrong · 6 Cash on delivery · 7 Returns and discounts · 8 The owner's page · 9 Google · 10 Monthly update · 11 Build it so that it can be tested · 12 Test before launch · 13 Sources

## 1. Choose the system

Ask first: who adds products each week, how do customers pay, how many orders, what is unusual about the product?

| Choose | When | Watch for |
| --- | --- | --- |
| **Shopify** | The owner wants to run it alone and the selling is ordinary | A monthly rent for ever. Its own card service does not cover every country, Pakistan included when last checked; using another gateway adds a fee on every sale, on top of the gateway's own. Unusual checkout ideas are limited |
| **WooCommerce** | Content matters as much as the shop, or a local payment plugin already exists | Someone must update it every month. Each paid extension renews yearly. Cheap hosting is slow at checkout |
| **Custom** | The way of buying is the idea (build a box, choose a day), or the staff work is unusual | Payments, refunds, owner's page and upkeep are all yours. Never for a plain shop with ten products |

Compare **the cost over three years**, not the first month: rent or hosting, paid extensions, gateway fee and extra platform fee on the expected sales, delivery, refused parcels, and the hours of upkeep. Prices found in articles disagree widely, so put the provider's price of that day in the offer, with the date.

A design for Shopify or WooCommerce is drawn around what their checkout allows. Find that out before showing a direction.

## 2. The shop inside the site

A normal website with a shop in it, not a shop with a website stuck on.

- The way of choosing comes from the product, not from a grid: by day, by room, by mood, by size of the family. A plain list with filters still exists for people who know what they want.
- The product, its price, the delivery cost or rule, the arrival day and "add" are visible together, without scrolling, on a phone.
- Adding answers at the product itself and says what is now in the basket. It does not throw people onto another page.
- Out of stock stays visible with its price and a true way forward: the next date, a similar product, or "tell me". Never a fake countdown or "3 people are looking".
- "Only 4 left" comes from the stock count or is not shown.
- The basket holds only what and how many. Prices, names and stock always come fresh from the shop.
- Redraw a product page after a stock update only if that product changed, or the picture jumps while someone is using it.
- The basket survives a closed tab. On opening it, check price and stock again and say in words what changed.

## 3. Checkout

- Buying without an account is the first, most visible choice. Offer the account after the order.
- Say the full cost early. Extra costs that appear at the end are the most given reason for leaving, after "just looking".
- Seven or eight fields can be enough: name, phone, address, city, note, payment. Ask for email only if it is used, and say for what. One name field, not two.
- **Address where postcodes are not used:** area, street or landmark, city from a list the courier really serves. Phone number is what the courier uses, so accept 03…, +92… and 0092…, and store one form.
- Send along the total the customer saw. If the server's total is different, do not charge: show what changed and ask again.
- The button says the action and amount: "Place order, Rs 9,000 on delivery".
- After it: order number, what happens next and when, how to change or cancel, and a link that works without signing in. The link is a long random code, not the order number.

## 4. Payments

One table for the shop, not one path per provider. Every method ends in the same function: "this much money, for this order, with this reference".

| Method | How the shop knows it is paid | Trap |
| --- | --- | --- |
| Card, hosted page | Signed message to the server, then ask the provider's own status address | The return page proves nothing |
| JazzCash, Easypaisa | The provider's reply, its signature, and a status check | Read the merchant's own guide: amounts may be in the smallest unit, and a voucher paid in a shop can arrive hours later |
| Bank transfer, Raast | A person or a bank statement confirms reference and amount | A screenshot is not proof. One reference can pay one order only |
| Cash on delivery | The courier's payment list | Delivered is not paid |

- Never write a provider's request from a blog post. Merchant guides are often behind their login: ask the owner for the current one and use the test account.
- A status check runs on a timer for every order still waiting, because messages get lost.
- Do not take card numbers. Do not store the signature key in the page or the repository.
- Which methods are shown depends on the order: cash on delivery off above a limit, for made-to-order goods, or outside the courier's area. Say why it is missing.

## 5. Money that arrives wrong

Six rules. Without them a shop that followed our older, shorter rules failed every one of these in a test:

| What happens | Do this |
| --- | --- |
| Paid after the hold ran out, and the last one is sold | Take stock again in the same step. If there is none: mark "give back", refund, and tell the customer. Never promise it twice |
| The amount or currency is not the order's | Mark "check". Do not send |
| One bank receipt is used for two orders | The reference is unique in the database. The second one waits for a person |
| The price changed while they were paying | Compare with the total they saw. Ask again |
| The courier reports "came back" twice | Coming back and going on the shelf are two steps. The shelf step happens once, when a person has checked the item |
| Items returned one by one after a discount | Split the discount over the lines when the order is made, in whole rupees that add up. Give back the line's own share |

An order has separate states, each with its own list of allowed next steps:

- **money:** waiting → with courier → received · expired · check · give back → given back, or partly
- **parcel:** none → to pack → sent → delivered · came back → on the shelf, or damaged

## 6. Cash on delivery

- Every refused parcel costs delivery both ways. Published figures for Pakistan run from about 18% to 40% and come from couriers and sellers of software, so measure the shop's own.
- **Confirm before packing**, by WhatsApp message or call: product, total, address, day. No answer in a day means one more try, then cancel and free the stock.
- Give a small true reason to pay first, such as free delivery, instead of punishing cash.
- Look before sending when: three or more open cash orders on one phone, a refused parcel before, a very large first order, an address with no street. A person decides. Never refuse automatically because of an area.
- **Match the money.** The courier pays days later, minus its fee, in one sum. Load its list, match by tracking number, and show three groups: paid, short, missing. Without this, lost money is never noticed.

## 7. Returns and discounts

- Say who pays the return delivery, how long it takes and how the money comes back. Cash customers have no card to refund: ask for the account at that moment, keep it out of emails, and delete it after.
- Exchange for a size: hold the new one before the old one arrives.
- A discount code has a start, an end, a limit in total and per customer, a smallest order, and an answer to "with sale prices too?". Counting safely is in `data-recipes.md`.
- A code that does not work is explained once. After that the order must go through without it. In our own shop a mistyped code blocked the order for good, and only a full test buyer noticed.
- A cancelled or refused order gives the code back once.
- A crossed-out price is a price that was really asked before.

## 8. The owner's page

For someone who is not technical, on a phone, with one hand.

- It opens on **what needs me now**: to confirm, to pack, money to check, nearly sold out. Not on charts.
- One order is one screen with one main button, the next step. Address and phone copy with one press.
- Adding a product: photo first, then name, price, how many. Everything else is optional and later. A copy of an existing product is the fastest start.
- A price change shows the old and new price before saving, and warns when it looks like a slip (Rs 900 instead of 9,000).
- Stock is changed by "+10 arrived" or "2 damaged", not by typing a total, so two people do not overwrite each other, and the reason is kept.
- Everything can be undone for a while, or asks first when it cannot. Each change says who and when.
- Watch the owner do five jobs without help: add a product, change a price, pack an order, refund one item, put a sale on. If they stop, the page is wrong.

## 9. Google

From Google's own pages, read on 31 December 2026:

- Product data for a shop page **must** have name, picture and one offer with a price above zero and its currency. Availability is recommended, and worth it. It must match what visitors see.
- Pictures there: at least 50,000 pixels in all, in three shapes (1:1, 4:3, 16:9).
- Sizes and colours: each has its own address, such as `?color=green`; the plain address is the canonical one. Parts after `#` do not count as separate pages.
- Filters can make endless addresses. Usually block them in robots.txt or keep them after `#`. An empty combination answers 404.
- Next pages are real links. Google does not press "load more".
- A shopping feed needs the same price, stock and delivery as the page and the checkout.
- Pages opened in advance (`speed.md`) must never include add-to-basket, sign-out or discount links.

## 10. Monthly update

This is `.heat monthly update`. Ask which site if it is not clear. Look first, change second, and ask before anything goes live.

1. **Safety first.** Restore the last backup into a test copy and open an order in it. If that fails, stop and fix it before the rest.
2. **Orders.** List: paid but not sent, sent but not delivered after the usual time, cash not received from the courier, refunds promised and not made, orders marked "check".
3. **A real order** by each payment method, in test mode, on a phone width. Then cancel it and see the stock return.
4. **Products.** Sold out for over a month, no photo, no description, price of zero, stock below zero. Ask the owner for what is new.
5. **Sales and banners.** Take down what has ended. Put up the next with a start and end time, and the shop's time zone.
6. **Updates.** On a copy first, then checkout again, then live. Read what a major version changes.
7. **Site.** Run `scripts/check-site.mjs`. Look at speed for real visitors, pages not found, searches without a result, domain and certificate dates.
8. **Report** on one page: what was sold compared with last month and the same month last year, five best products, refused parcels in percent, what was fixed, what the owner must decide. Real figures only. Say if a month is too small to compare.

## 11. Build it so that it can be tested

What our own full shop taught us (31 December 2026, a made-up brand):

- **One set of rules.** Price, stock, codes, holds and payments live in one file that knows nothing about pages. The server, the tests and a demo without a server all use the same file.
- **Free old holds before every new answer.** A timer alone is not enough: an unpaid order whose time was over still kept the last crate from the next buyer until the timer came round. Do it at the start of the catalogue, the quote and the order.
- **The order carries the total the buyer saw.** If the shop now gets another total, refuse, show the new one and keep everything typed.
- **Rules of cash apply again on a change.** Someone who switches from card to cash must meet the same city and amount limits.
- **The database refuses too** (stock not below zero, code uses not above the limit). When we removed the check in the code, this still held.
- **Leaving early.** An answer that arrives after the visitor went to another page must not draw on it.
- **A demo without a server** can run PostgreSQL inside the browser (PGlite, about 18 MB before compression, so load it only when the shop is used). Set up all sample data in one transaction: it took 4 seconds instead of 12. Wait for the write to disk before saying "ordered", or a quick reload loses the order. Allow one tab to write at a time, and give the old page a second to let go after a reload.
- **Test as a buyer and as the owner,** from the first page to the last, on both sizes, and then break six rules on purpose. Two of our six were not noticed at first; one was a missing test.

What changed when the same shop engine moved from fruit to clothes (31 December 2026):

- **The rules file survived a full change of trade and look.** Only sizes, prices, limits and words changed, and its tests found what we forgot. Keep those tests on their own plain test products, not on what the shop happens to sell this season.
- **Sizes are separate stock.** Show a sold-out size crossed out, do not hide it; say "only 2 left" for the size, not for the piece; never choose a size for the buyer; keep the chosen size when stock refreshes.
- **A return has three answers, not two:** money back and on sale again, money back but not fit to sell, or no. The first one puts the piece back in stock and writes down why.
- **Styles leak between the shop and the owner's page.** A rule that hid the round buttons in "size" also hid the owner's price box. Only using the page like a person showed it. Give each area its own class.
- **A demo on plain file hosting:** store the browser database already compressed and unpack it in the page (18 MB became 6 MB), and load it only when the shop is used.
- **Send pages compressed.** Responsive photo addresses repeat a lot: one product page went from 65 KB to 14 KB.

## 12. Test before launch

Buy, on a phone, with each method. Then: the last item from two phones at once; pay, then close the page before it returns; pay after the hold ended; pay a wrong amount in the test account; press the button five times; go back after paying; refuse a parcel; return one item of three after a discount; change a price while someone is at checkout; lose the connection in the middle.

Then one real order with real money, sent to a real address, and refunded.

## 13. Sources

Read on 31 December 2026, in our own words: Google on [merchant listings](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing), [variants](https://developers.google.com/search/docs/appearance/structured-data/product-variants), [addresses](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites), [paging](https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading), [filters](https://developers.google.com/crawling/docs/faceted-navigation); OWASP on [payment gateways](https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Payment_Gateway_Integration_Cheat_Sheet.html) and [webhooks](https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html); part of the [WooCommerce developer docs](https://developer.woocommerce.com/docs/).

**Only seen in search results, not read:** Baymard on [why people leave](https://baymard.com/blog/cart-abandonment-rate), [Shopify's prices](https://www.shopify.com/pricing) and [countries](https://help.shopify.com/en/manual/payments/shopify-payments/supported-countries/index), the refused-parcel figures, and JazzCash and Easypaisa. JazzCash's test site refused us; Easypaisa gives its guide to merchants. So section 4 says what to check, not how their messages look.
