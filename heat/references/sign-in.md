# Accounts and sign-in, step by step

Read this when building or checking sign-up, sign-in, password reset, email changes, "Sign in with…" or roles. The policy (password length, hashing, passkeys first) is in `engineering.md` section 3, and OAuth and JWT in `stack-backend.md` section 6. First choice is still a maintained library or service; then use this list to test it. Read 31 December 2026.

Contents: 1 Do you need accounts · 2 Never say who has an account · 3 Limiting guesses · 4 Reset links · 5 Changing things · 6 Sessions · 7 Other sites · 8 Sign in with… · 9 Two steps · 10 Who may see what · 11 Attack it · 12 Sources

## 1. Do you need accounts

A shop can take orders without them: a guest checkout, then a private link in the order email. No password kept is no password lost. If you do need accounts, an emailed code or link plus passkeys is less to protect than passwords.

## 2. Never say who has an account

The same words are not enough. **The time gives it away:** 34 ms for a real account, 1 ms for an unknown one, because only the real one had a password to check.

- At sign-in, no such account? Check the password against a stored dummy hash anyway.
- When someone forgot a password, answer at once, and do the looking-up and sending in the background.
- Sign-up: "Check your email" to everybody. Write to an existing owner "you already have an account".

Some products choose to show it, for ease. Then decide it on purpose, and never for health, dating or money.

## 3. Limiting guesses

- Count failures per account *and* per address, since attackers use many addresses.
- **A plain lock lets anyone lock the owner out.** Keep a way in: a device that signed in before is not blocked, and neither is a link by email or a passkey.
- Slow password checks are themselves a target. Limit how many run at once.
- Save email addresses in small letters, with a unique index on that. Do not remove dots or `+tags`.

## 4. Reset links

- 32 random bytes, an hour at most, tied to one person. **Store only its SHA-256.** A leaked database must not contain working links or sessions.
- **Build the address from your own settings, never from the request.** The `Host` header is chosen by the visitor: ours happily sent a real customer a link to `evil.test`.
- Asking again ends the older link.
- **Use it up in one step** (`delete … returning`) before the slow password work. Otherwise two requests at once both succeed.
- The reset page sends `Referrer-Policy: no-referrer`, `Cache-Control: no-store`, and loads nothing from other companies.
- Opening the link changes nothing; mail scanners open links. Only the button does.
- Afterwards: end every session and every other link, and write to the owner that it changed. With two-step sign-in, ask for the second step too.

## 5. Changing things

- Email, password, payout details, deleting: ask for the password or passkey again if the last time was not minutes ago.
- A new email address counts only after a link sent *there* is pressed. Until then the old one still works, **and the old one is told**, with a way to stop it.

## 6. Sessions

- New random ID at every sign-in and whenever rights change. In the database keep only its hash.
- Signing out deletes it on the server. Offer "sign out everywhere".
- Ends after some weeks unused. Staff and owner screens: hours, with a fixed end.

## 7. Other sites

- **Changing requests:** refuse when `Origin` or `Sec-Fetch-Site` says another site, plus the framework's own tokens. `GET` never changes anything.
- **"Send them back where they were":** do not test for a leading `/`, because `//evil.test` and `/\evil.test` pass. Read it as an address and compare:

```js
const u = new URL(next, ORIGIN);
const go = u.origin === ORIGIN ? u.pathname + u.search : '/';
```

(In a `try`: a broken address goes home.)

## 8. Sign in with…

- Recognise people by the provider's own ID (`sub`), not by email. Emails change hands.
- Join it to an existing account only if the provider says the email is verified **and** yours was verified too. If yours never was, someone may have signed up first with that address and be waiting: drop their password and sessions.
- Check that `state` is present as well as equal. Missing on both sides also counts as equal.
- The provider's token is not your session. Make your own.

## 9. Two steps

- Passkeys: let a library check them. More than one per person, with names, so that a lost phone is not a lost account.
- App codes: accept each code once only, stop after about five wrong ones, and turn it on only after one correct code.
- Ten recovery codes, shown once, stored hashed, each used once.
- Emailed codes: tied to the person and the address, single use, few tries.
- "I lost everything" must be as hard as signing in, or it becomes the way in. For staff, a second person approves.

## 10. Who may see what

- Every query for one record includes the owner: `where id = $1 and customer_id = $2`. Reply `404`, not `403`, so it does not confirm that the record exists.
- Hidden buttons protect nothing. Test each address of the owner's page as a visitor, a customer and a dismissed member of staff.
- Guest order pages: a long random link, not an order number people can count up from.
- Files count too: invoices and exports need the same check.

## 11. Attack it

Nineteen checks. A plain reading of our older rules passed five.

- [ ] Known and unknown address: same words, same time (sign-in, forgot, sign-up)
- [ ] Forgot password with a false `Host` header
- [ ] Older link after asking again · used link · one link twice at once
- [ ] An open session elsewhere, after a reset and after sign-out
- [ ] Twelve wrong passwords from twelve addresses; then the owner still gets in
- [ ] `next=//evil.test` and `next=/\evil.test`
- [ ] A form posted from another site
- [ ] `Bo@` and `bo@` are one person
- [ ] Email change: the old address is warned and still works
- [ ] Someone else's order number, invoice and export

## 12. Sources

In our own words. [The Copenhagen Book](https://thecopenhagenbook.com/): sessions, reset, email, OAuth, two steps. OWASP cheat sheets: [forgotten password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html), [forged requests](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html). Known-device rule and the figures: our own test.
