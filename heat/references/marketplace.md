# A marketplace: many sellers, one site

For sites where other people sell: tours, classes, rooms, services, second-hand goods. The shop rules (`shop.md`) still hold for payment and checkout. This guide covers what is new when the seller is someone else and what is sold is a place on a date.

## 1. Before building

- A marketplace has three users: the buyer, the seller and the owner. Draw one page for each before the home page. Most of the work is in the last two.
- Look at the big sites first, feature by feature, and write down who already does it. Then improve it, replace it or leave it out. Never say "nobody has this" after one search.
- Use a payment company that is licensed to split money between sellers. Do not keep sellers' money in your own account. Which one, and the tax on it, depends on the country: ask an accountant.
- Start with few sellers in one place. Ten good listings beat a map with one pin in each city.

## 2. Finding and choosing

- On every card in the list: photo, price, length, place, group size, and who it is not for. In Baymard's tests people left when price or length was missing from the list.
- A map of the meeting place on the page itself, beside the words. A street name means nothing to someone who has never been there. Baymard found this missing or hidden on 67% of the sites it tested. Add how long it takes to get there.
- **Search by a sentence** ("3 hours, Rs 5,000, something quiet") works with plain filters and scores. Show two to four answers, and give the reason for each in numbers: "30 minutes to spare, Rs 200 under". If nothing fits, say which limit to loosen and by how much. Never quietly show something over the limit.
- **Compare** two to four, on the same rows in the same order: price, length, included, difficulty, rating, group, cancelling, who should skip it. On a phone keep them side by side, with the label above the row.
- **Who should not book it** is written with the seller and must be a real reason ("two steep climbs in soft sand"). "Not for people who hate fun" is advertising.
- Reviews only from people who went. Show how many there are beside the rating. A new listing says "new", not 0 or 5 stars.

## 3. A place on a date

- The number of places is a limit in the database, on the row of that date. Take places in one statement: `update … set taken = taken + n where id = … and state = 'open' and starts > now() and taken + n <= places`. No row back means sold out. Reading the number first and saving afterwards sold 6 of 4 places when 20 people tried at once.
- An exclusion constraint is for one thing with one user at a time, such as a room or a guide. For a group with places, use the counter above and `check (taken between 0 and places)`. The same check stops a seller cutting the places below what is sold.
- Copy price and commission onto the booking. If the owner changes the commission tomorrow, today's sale keeps today's.
- Changing the date: take the new place first, then give back the old one, in one transaction. Lock both dates in the same order every time (`order by id for update`). If the new date is full, nothing changes.
- Say what happens with too few people: the smallest number it runs with, how many are booked, and the day it is decided. Refund on that day without being asked.
- Save the start as a moment plus the time zone name. Cancelling limits count in the seller's time zone, and the page says so.

## 4. Friends who each pay

- One link. The group votes, the organiser picks, then the places are held for a stated time (Airbnb used up to 72 hours for homes).
- Split in whole units of the smallest coin and hand the left-over ones out, so that the shares add up to the price. 10,000 between three is 3,334 + 3,333 + 3,333.
- The booking is confirmed only when every share is paid. If time runs out, free the places and refund everyone who paid.
- A payment that arrives after that is marked for refund. It must not open the booking again.
- Tell people before they pay: who has paid, when it ends, and what happens if a friend does not pay. Let one person pay the rest.

## 5. Changing, cancelling, weather

- Show the exact refund before the person confirms. Every rule in one line with a real date: "Free until Friday 1 January, 09:00".
- A short time to change your mind after booking (24 hours, or 1 hour for a late booking) forgives wrong dates. Withlocals does this.
- When the seller cancels, everything goes back, the fee too, without the buyer asking.
- **Weather:** the seller calls off the date once. Each booking gets a link with three choices: a new date, something else, or the money. Say by when. **No answer means a refund.** Never a voucher by default.
- Something else that costs less: pay back the difference. Costs more: say so before the choice.

## 6. The money

- Keep a ledger, lines that are only added: traveller, seller, platform. The lines of each sale add up to zero. A refund adds opposite lines; it never edits old ones.
- Pay the seller after the day itself plus a day for complaints. Work it out from the ledger, one payout at a time for each seller. Five payout clicks at once must pay once.
- A refund after the payout makes the seller's balance negative. The next payout takes it off first. Show this to the seller in words.
- **Where the money goes,** on the page and on the receipt: seller, costs, platform and bank, in money and not only percent, and adding up to the price. Take it from the same figures as the ledger, never from a separate text.
- Be exact about what a share means. G Adventures and Much Better Adventures show what part of *local spending* stays local. That is a different and partly estimated figure, not a split of what you pay.

## 7. The seller's and the owner's page

- Seller, first screen: the next date, who comes, what they need to know, and what will be paid when. Then: add a date, call off a date, answer a message. It must work with one hand on a phone.
- Adding a listing: save by itself at every step, show the buyer's page while writing, and ask for the "not for you" line.
- A change of price or places never touches bookings already made. A change of time or place asks the buyers.
- Owner: sellers waiting for approval, refunds and complaints that are waiting, payouts that failed. Every decision keeps who, when and why. Check the permission on the server for each listing and each booking: a seller must not open another seller's guests.
- A seller who is removed: stop new sales, deal with each booking, then settle the money.

## 8. Test before launch

1. Twenty people, four places, at the same moment.
2. Three friends, one never pays. Then that friend pays late.
3. Move to a date that is full. Many people moving both ways at once.
4. Commission changed after a sale.
5. Weather, and nobody answers.
6. Seller cuts the places below what is sold.
7. Payout before the day, payout clicked five times, refund after payout.
8. At the end: places taken equal the people booked, and every booking's ledger adds up to zero after a refund.
9. As another seller and as a stranger, open someone's booking by changing the number in the address.

## 9. Learned by building one

A full demo with fifteen experiences, a host's page and an owner's page. These faults were found by testing it, not by thinking about it.

- **Keep the rules in one file** that only knows "ask the database" and "do this in one transaction". The same file then runs on the server and, for a demo, on a small database inside the browser. Tests on the real database cover both.
- **The first date with one place left is a trap.** If the page picks the nearest date, the "+" for people can do nothing, and people think it is broken. Let them ask for two, move to the nearest date that has two, and say so.
- **After someone pays their share, take them back to the group**, not to a finished booking. They want to see who is still missing.
- A friend's link shows the friend's own share only. It must not hold the key to the whole booking.
- **Words about light must match the clock.** The page said "the sky goes orange" at a time when the sun had been down for an hour. Work out sunset for the place and date and compare each sentence with it.
- A day plan needs four checks, each with the numbers shown: overlap, time on the road against time free, a meal, and a big climb in height. Say that road times are estimates.
- On a phone, fold the filters into one line and put results first. Sentence search does most of the work.
- **Seasons belong to the seller.** Ask for the good months in the seller's form, refuse dates outside them, and let a buyer choose the month first. Load the next weeks with the page and fetch other months only when asked, or the first visit becomes slow.
- A link to a date months away must still work after a reload. The page has not loaded that date yet, so fetch it before saying it does not exist.
- Write long waits as hours: "you have 3 hours 30 minutes", not "you have 210".
- Compare at 320 px wide with four items, and with the longest name.
- A seller can never pass a name to the server. It comes from the sign-in, whatever the page sends.
- Test two real browsers pressing "book" on the last place at the same moment, not only twenty calls to the function.

## 10. What the big sites do

Checked on 31 December 2026, and it changes quickly: look again before building.

| Feature | Who has it | What was still open |
| --- | --- | --- |
| Compare | Airbnb, for homes, promised for later in 2026 with a written summary by AI | Experiences, with plain facts |
| Plan a day | GuruWalk's AI looks at opening times, walking distance and rain. Airbnb shows travel times on a shared trip | A check that anyone can follow: "you need 40 minutes, you have 25" |
| Each pays a share | Airbnb announced it for homes in 2017 | Not confirmed for experiences, or as it works today |
| Weather | FareHarbor advises sellers to offer a new date, an indoor plan or a refund | One link where silence means a refund |
| Where money goes | G Adventures and Much Better Adventures, as one score | The split of this one booking |
| Seller's fee | Airbnb: typically 20% of an experience, taken from the host | Shown to the buyer before paying |

Sources and how much was read: `sources.md`.
