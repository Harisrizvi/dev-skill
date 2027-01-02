# Apps people use every week: booking, gym and health

Read this for any phone app, native or installed from the web, with accounts, bookings, plans, reminders, offline use or health data. Places on a date are in `marketplace.md`, one-person slots in `growth-commerce.md` section 9, accounts in `sign-in.md`, store dates and numbers in `laws-and-dates.md`. Read 1 January 2027.

Contents: 1 Which kind of app · 2 Offline · 3 Two phones, two people · 4 Reminders · 5 Plans and the door · 6 Health data · 7 Screens · 8 Stores · 9 Checks · 10 Sources

## 1. Which kind of app

| Choose | When | What it costs |
| --- | --- | --- |
| A good website | People book now and then | Nothing to install |
| Installable web app | Regular customers, one small team, no store wanted | On iPhone people must add it by hand from the Share menu, and messages work only after that. No reminders without a server |
| Native with Expo | Weekly use, reminders that must come, health sensors, strong offline use | Store review, two platforms, old versions that stay in use |

Say this choice and its yearly cost in plain words before building. Do not make a store app that is only the website in a frame: Apple refuses it.

## 2. Offline

**Sort every action into one of two lists before writing code.**

| Nobody else is waiting for it | Other people are waiting for it |
| --- | --- |
| Logging a workout, notes, favourites, reading my bookings | Booking, cancelling, moving, paying |
| Save on the phone, show it at once, send later | Needs a connection. Offline, say "Not booked. You are offline." and give the phone number |

- **Never show "Booked" before the server has said yes,** and never set a reminder before it either. A saved-for-later booking looks like a place, and someone else may have it by then.
- The same for cancelling: until the server answers it is not cancelled, and the free-cancellation time is when the server receives it. Say so.
- Screens read only from the phone's own database. The network fills that database; it never feeds a screen directly. So the next booking, its address and the entry code open in a basement.
- Show "Updated 09:40" when the data may be old.
- **The list of things to send:** an ID made on the phone, so a repeat is harmless. No signal or a server fault: keep it and wait longer each time. Signed out: keep it until the same person is back. **Refused for good (409, 422): take it out of the line, show it to the person with the reason, and carry on.** Otherwise one bad item blocks everything behind it for ever.
- Send when the app opens, when it comes to the front and when the signal returns. Background work is a bonus: the system decides if and when. In web apps, background sync is missing from some main browsers.
- Web apps: ask for lasting storage (`navigator.storage.persist()`) after the person saves something, and still treat the server as the real copy. Safari deletes a site's data after seven days of use without a visit; an app on the home screen keeps its own count. Each installed copy has its own storage, so it starts signed out.

- **Press again must mean the same booking.** Make the booking's number when the person decides, and keep it until the server answers. If the answer gets lost, the second press finds the first booking instead of making another.
- **An old answer can arrive last.** A refresh sent before the booking may come back after it, and the new booking vanishes from the screen. The server notes the time before it reads, and the phone ignores an answer older than the one it has.
- Redraw by comparing with what is **on the screen**, not with the data before this refresh: two refreshes at once otherwise leave the old screen standing. Never redraw under someone who is typing.
- **Web app, opening without a network:** keep the page, script, styles and fonts in one cache per version, and photos in another that survives updates. Fetch the photos once in the quiet after opening. Never cache the server's answers there. A new version waits until the app is closed; if the server says this version is too old, it takes over at once.

## 3. Two phones, two people

- **Do not let the phone's clock decide who wins.** One phone with the wrong date beats every later change. Keep a version number on the server: an edit says which version it started from, and if that is old, the person sees both and picks. Most things are better as new lines (a log) than as one line that is changed.
- **Signing out clears the phone:** saved data, things waiting to be sent, reminders and the message address (push token). If something is not sent yet, say so first. Otherwise the next person on that phone sees the notes, and the first person's entries are saved under the second's name.
- **Account deleted on another device:** the server answers "gone" (410), not "sign in again", and the phone then clears itself.
- iPhones can keep the saved login after the app is removed. On the first start after installing, clear it.

## 4. Reminders

**Two kinds, and a booking app needs both.**

| Set on the phone | Sent by the server |
| --- | --- |
| Works without a signal | Works when the plan changed and the app was not opened |
| Good for "your class is in an hour" | Needed for moved, cancelled, place now free |

- **Plan them again, do not add them one by one.** After every sync: remove all reminders this app set, then set them from the current bookings. That one habit fixes moved classes, cancelled bookings, double reminders and a changed account.
- iPhone keeps only the 64 soonest; the rest are dropped without a word. Planning again at each opening refills them. Android loses them all at a restart unless they are set again (`expo-notifications` does it).
- Work out the moment from the place's local time and zone, never by adding 24 hours. Show the place's time, and say so when the phone is in another zone.
- Android may be late, up to an hour or more on a sleeping phone. Exact alarms need a permission that new installs do not have, and the automatic one is only for alarm and calendar apps. A class reminder does not need it: send it earlier and **write the start time in it**, not "in 1 hour".
- **Ask at the right moment:** after the first booking, with a button such as "Remind me an hour before". iPhone asks once only. If refused, the app works the same and the bookings screen says reminders are off. Check again before setting any, because people change it in Settings.
- **A locked phone is read by everyone.** No treatment, doctor, diagnosis or weight: "You have a booking at 18:00". Apple's review rules say the same. Let people choose to show more.
- Separate switches for reminders, changes and offers. Offers are off until asked for. On Android make a channel for each, since its sound and importance cannot be changed by the app later.
- One message for one thing. Tapping it opens that booking, also when the app was closed.
- **Offer "Add to my calendar" too.** A calendar file with an alarm works without permission, without a signal and on every phone. Its title is as quiet as a message ("Booking at 18:30"). Say that it does not change by itself when the booking moves.
- Web messages on iPhone: only for an app on the home screen, only after a tap, and each must show something, or Safari takes the permission away.

## 5. Plans and the door

- Keep a **list of credit movements** (bought, used, returned, expired), not one number. The balance is their sum, and every argument at the desk can be answered. Using the last credit and taking the place happen in one transaction.
- Returning a credit is allowed once per booking, whoever cancels and however many phones they use.
- **Waiting list:** while cancelling is still free, the first in line gets the place, pays one credit and is told. After that, tell everyone who waits and let the first to press have it: nobody should pay for a place they can no longer leave.
- Decide and write on the screen: when a pass ends (end of day, in the gym's zone), whether a freeze moves that date, what happens to bookings after the end date, and what a late cancel or no-show costs.
- **The code at the door:** a fixed code or picture can be sent to a friend. Make a code from a secret on the phone and the time, changing every 30 seconds. The door accepts the current and the previous one, **once each**, and this works without a signal on the phone. Turn the brightness up. A phone with a wrong clock fails, so staff need a name search too. If the code is typed, six digits do not say whose they are: compare them only with the people booked in the next 45 minutes, and refuse if none or two match.
- How it must be paid depends on what it is. A gym visit, a class in a room or a treatment is used outside the app, so Apple wants a card or Apple Pay, not its own purchase system. Live lessons for a group inside the app and recorded classes do need its system in most countries. One to one may use either. Look it up for each country (`laws-and-dates.md`).

## 6. Health data

Not legal advice. Anything that diagnoses, doses or measures needs a specialist before the first line of code.

- **Collect less.** "Anything the trainer should know?" filled with an injury is health data. Ask only what changes the service, say who sees it, make it optional, and give it an end date.
- A booking can be health data by itself: the name of the clinic or the class is enough. Treat those lists the same way.
- Never in adverts, analytics, crash reports, message texts, web addresses or logs. Look at the real network traffic to check.
- On the phone: the login goes in the system's safe store (`expo-secure-store`), the database is encrypted, and neither goes into phone backups. **Prove the encryption:** if the app was built without SQLCipher, `expo-sqlite` ignores the key and saves plain text without an error. Ask `PRAGMA cipher_version` and stop if it is empty. Expo Go never has it.
- Staff see only what their job needs, and each look at a health note is recorded.
- Apple Health and Health Connect: ask for each kind when it is used, not at the start. Apple does not tell the app when reading is refused, so "no data" and "refused" look the same: write "No data. You can check access in Settings". Never for adverts, never sold, never written with made-up values.
- Do not copy Apple's Activity rings or use them as decoration.
- Say "not a medical device" where it is true, and tell people to ask a professional. Google asks for that line in the store text of health apps that are not one.

## 7. Screens

- **Open on the next booking,** not on adverts: when, where, the code, the way there, change it. With none, show the next free places.
- Three to five tabs with words under the icons, always visible, each keeping its place. A tab goes somewhere; it does not do something.
- Let people look around before signing in. Ask for an account when they book.
- No tour. One line of help where it is needed.
- Book again what they booked before in two taps. That is most of the use.
- Every screen in six states: first time, loading, empty, offline with old data, refused, and full of data. Design offline as a normal state, not as an error.
- The main button sits low, near the thumb, above the system bar. Sheets close by dragging and by a button. Android's back gesture closes the top layer first.
- Text grows with the phone's own setting up to 200% without cutting times and prices. Every control has a name and is at least 44 pt (iPhone) or 48 dp (Android).
- **Large text breaks small things first.** At 200%, label columns and time columns need a width in `rem`, not in pixels; a long title needs a limit from the screen width (`min(2.9rem, 13.5vw)`); rows with a time, a name and a state must wrap. Otherwise "Thursday" breaks in the middle of the word.
- **Words over photos: measure on the smallest phone as well.** On a short screen the title moves up into the bright part of the photo, and a shade made for a tall phone misses it. One booking screen had 6:1 at 844 high and 1.3:1 at 568.
- The line about the home screen on iPhone must say that the new icon starts signed out.
- Dragging on a chart or a dial: start one drag exactly on every line and label drawn over it, because decoration on top swallows the press. Keep room under it for the longest list; when the list gets shorter the page can move under the finger. Give it arrow keys too.
- When a choice has no exact answer ("very hard" on a day with nothing very hard), say that this is the closest, and link to everything that day.
- The look follows `studio-design.md`: an app also needs an idea, real photos and its own type. Platform habits win for back, tabs, sheets and permission windows.

## 8. Stores

- **Start the slow parts first:** company account and its checks, privacy page, test group. Google's test for new personal accounts alone takes 14 days with 12 people.
- Health, money and other regulated services are published by the company that provides them, not by a person or the developer. A copy of one template for many gyms is refused unless each gym publishes its own, or one app holds them all.
- **Delete my account** inside the app, without an email or a call, plus a web page for Google that works without the app. Say what is kept and why. If a store subscription is running, explain that it continues until cancelled there, with the link.
- Every app on Google Play fills in the health form, also those with no health features.
- Give reviewers a working account with bookings in it, and keep the server on.
- **Old versions live for months.** Never change the meaning of an answer the old app reads. Send the app version with each call, and have a screen that says "please update" before you need it.
- Updates sent past the store (Expo Update) are for the app's own JavaScript and pictures, within the store rules. New permissions, native parts or a changed purpose need a new build and review.

## 9. Checks

Try each one on a real phone, on a release build. Write down which were only tried in a simulator.

1. Book in aeroplane mode. It must not look booked.
2. The gym moves the class, then cancels it. What did the phone say, with the app closed?
3. Eighty bookings ahead; restart the phone; does the seventieth reminder come?
4. A class in the week the clocks change, and the same with the phone in another zone.
5. The signal goes just after pressing. Press again.
6. Two phones change the same thing; one has the wrong date.
7. Sign out, and let another person sign in. Look for notes, reminders and unsent items.
8. One unsent item the server refuses. Do the others go?
9. Delete the account on one phone and open the other.
10. Send a picture of the entry code to a friend.
11. Read every message on a locked screen as a stranger would.
12. Refuse every permission, then use the whole app.
13. Update from the previous version with unsent items on the phone.
14. The largest text size, the smallest phone, and a screen reader for one whole booking.

Items 1 to 11 were run with simulated phones on PostgreSQL, except the restart in 3 and the other zone in 4. Then a whole made-up club app was built: items 1, 5, 7, 9, 10 and 11 again in Chromium or against its server, plus opening with no network at all. None was run on a real phone.

## 10. Sources

How much was read is in `sources.md`. Mostly the owners' own documents: Android (offline first, alarms, Doze, message permission, channels, backup), Apple (review rules, account deletion, messages, health data, web push), Google Play policy, Expo, WebKit, MDN, web.dev and OWASP's mobile standard. The split in section 2, planning reminders again, clearing the phone and the door code come from our own trial. Section 7's "open on the next booking" and "book again in two taps" are our judgement, not from a study.
