# Making a site quick, and shop pages search can use

Read this when a page feels slow, before launch, or when building long lists and product pages. The short rules are in `stack-frontend.md` section 10 and `content-seo.md` section 7. Read 31 December 2026.

Contents: 1 Find which part is slow · 2 The first screen · 3 Pressing things · 4 Back and next · 5 Other people's scripts · 6 Product and list pages · 7 Checks · 8 Sources

## 1. Find which part is slow

The time until the main picture or heading shows is four times added together. Fix the biggest; shrinking a picture does nothing if it is waiting for a script.

| Part | Usual cause | Fix |
| --- | --- | --- |
| Waiting for the page itself | Redirects, slow database, far away, not cached because of `?utm_…` in the address | Cache near the visitor, ignore tracking words in the cache key |
| Before the picture starts loading | Put in by script or CSS | A real `<img>` in the HTML |
| Loading it | Too large | Right size, AVIF or WebP |
| **Loaded but not shown** | Hidden until a script, font or intro finishes | Section 2 |

Measure with a slow phone setting *and* look at real visitors' figures. Test the page people land on from an advert, not only the home page.

## 2. The first screen

**Never start the main picture or heading at `opacity: 0` and let a script reveal it.** It is the commonest fault of beautiful sites. On our test page (slow 4G, slow processor) it showed the picture at 2.8 seconds instead of 0.8, and with scripts blocked the page stayed empty.

- An entrance in CSS alone, starting at once, moving `transform` or opening a mask while something is already visible.
- If the script must drive it, the HTML shows the finished state, and the script sets the start only if it arrives very early.
- An intro is short, plays once per visit, and the page is loading behind it.
- A video: a real `poster`, and the poster is the main picture.

## 3. Pressing things

- **Show that the press worked, then do the work.** Change the button, wait for the next frame, then filter:

```js
await new Promise(r => requestAnimationFrame(() => setTimeout(r)));
```

- Long lists: `content-visibility: auto` with `contain-intrinsic-size` on each row, and hide or show rows rather than rebuilding them. With 1,500 products a filter went from 128 to 56 ms on a slow processor. Better still, send 24 at a time.
- Break up work longer than 50 ms. A promise alone does not give the browser a turn; `setTimeout` or `scheduler.yield()` does.

## 4. Back and next

Shoppers go back and forth all the time. The browser can keep the last page ready in memory and show it at once, at the same place, **unless something stops it**:

- `Cache-Control: no-store` on the page. Keep it for account, checkout and order pages. For the rest, `no-cache` (or `private, no-cache`).
- An `unload` listener, also in outside scripts. Use `pagehide`.
- Check in Chrome's tools: Application, Back/forward cache. It gives the reason.
- When a kept page returns (`pageshow` with `persisted`), refresh the basket count and stock, and sign out visibly if they signed out.

The next page: a small speculation rule loads it while the finger or mouse rests on the link. Ours appeared in 24 ms instead of 224. Browsers without it ignore it. **Never on links that do something** (sign out, add to basket), and count visits only when the page is really shown.

## 5. Other people's scripts

Chat, maps, reviews, video, tags: each can cost more than your whole page. List them with an owner and a reason, and remove those without. Load the rest after consent and when needed: a picture of the map until it is pressed.

## 6. Product and list pages

- **One address per product.** Colours and sizes are choices on that page, unless people search for them by name; then give each its own address.
- Price, stock, name and picture are in the HTML the server sends, the same as in the structured data and in the ad feed.
- Sold out: keep the page, say so, offer similar things or a message when it returns, and mark it `OutOfStock`. Gone for good: 301 to a true replacement, otherwise 404 or 410. Not to the home page.
- **Filters multiply.** Five filters make thousands of near-equal addresses. Choose the few people really search for ("wool rugs"), give them their own page with words of their own, and link to them. The rest point their canonical to the plain list and are not linked for crawlers.
- Page 2 has its own address and can be reached by a link, also with scripts off.
- Categories need a few useful sentences: how to choose, care, delivery. Not a wall of keywords at the bottom.

## 7. Checks

- [ ] Main picture under 2.5 seconds on the slow phone setting
- [ ] Scripts blocked: heading, picture, price and links are there
- [ ] Back is instant and at the same place
- [ ] The slowest press on the longest list
- [ ] After loading, wait ten seconds and scroll: nothing jumps
- [ ] A sold-out product, a removed product, a filtered list

## 8. Sources

In our own words. web.dev: [the largest picture](https://web.dev/articles/optimize-lcp), [instant Back](https://web.dev/articles/bfcache), [long tasks](https://web.dev/articles/optimize-long-tasks), [page size](https://web.dev/articles/dom-size-and-interactivity), read in Google's older open copy (last changed October 2023). Section 6 is general practice; Google's own shop pages were blocked, so confirm there. The figures are from our own test page on one machine.
