# Product planning, UX and handover

Read this when starting a product, scoping work, designing flows, planning research, or handing over. It builds on the author's own framework, corrected and extended with research in December 2026. Rules marked **(source)** come from GOV.UK, NN/g, W3C or Baymard; the rest is good practice.

Contents: 1 Pick the skills · 2 What each product needs · 3 Discovery · 4 Research · 5 Flows and forms · 6 Honest design · 7 Accessibility · 8 Languages · 9 Running the work · 10 Handover, upkeep and closing down

## 1. Pick the skills the project needs

1. **Discover:** the product, its users, the reason for it and the countries it serves.
2. **Classify:** one or more of the product types below.
3. **Sort each skill:** must have, useful, nice to have or not needed. Tell the user only about the choices that matter.
4. **Flag specialist work:** legal, tax, medical, financial, security audit, formal accessibility audit. Say what a qualified person must decide.
5. **Agree** deliverables, how each will be judged done, owners and approvals.
6. **Build it and check it against what was agreed,** then launch with monitoring, support and a review date.

Approval is a role held by a named, qualified person, not a skill level. An AI never holds it. Instead of claiming expertise, say what was checked, how, and what is still unverified.

## 2. What each product type needs

These are the parts people forget. Add only what the project calls for.

| Type | Easily missed |
| --- | --- |
| Company website | Form delivery tested, spam protection, who edits content, local profile, analytics, redirects from the old site |
| Online store | Stock reservation, separate payment, delivery and return states, taxes, refunds, price history, EU withdrawal function, matching product feeds |
| SaaS or web app | Tenant isolation, roles, audit log, failed payments, cancellation, data export, account deletion, onboarding |
| Marketplace | Seller checks, payouts, who covers refunds and negative balances, disputes, moderation with appeals |
| Mobile app (see `apps.md`) | Account deletion, privacy labels, permission wording, offline state, old versions still in use, store testing time, age rating |
| Booking | Time zones, clock changes, slot holds, double-booking prevention, deposits, cancellation cutoff |
| Publishing or media | Editorial workflow, rights, moderation, corrections, archive, search |
| Internal tool | Permissions, audit trail, bulk actions, imports and exports, training |
| AI product | See `ai-features.md` |
| Health, finance, education, children | Specialist review from the start, stricter privacy, audit trail |

For selling, payments and bookings read `growth-commerce.md`. For building and security read `engineering.md`. For laws and store rules read `laws-and-dates.md`.

## 3. Discovery and scope

- Turn a requested solution back into a problem: "[user] cannot [goal] because [cause]; it costs [measure]; it is solved when [measure moves]". **(source: reframing)**
- Write down what is out of scope.
- List assumptions and test the riskiest first (damage if wrong × lack of evidence), with the cheapest throwaway test. Set the pass mark before testing. Stopping is a valid result. **(source)**
- If nobody can say why a feature is wanted, question the feature. **(source)**
- Prioritise by user value, risk reduced and effort. Legal, security and accessibility needs are not traded away in a score.
- Acceptance criteria cover errors, empty, loading, no-permission and keyboard cases, not only the happy path.
- For a small brochure site, one page is enough: audience, main task, proof, limits, success measure, out of scope.
- Positioning: for whom, what they use today, the one difference that matters, and proof. If these cannot be stated, do not spend on traffic yet.

## 4. User research

- To learn why something fails and how to fix it, watch people or talk to them. To learn how many, use analytics, surveys or measured tests. **(source)**
- Five people per round finds problems if you fix and test again. It never supports a percentage. Use 20 or more for measured tests and about 15 per group for card sorting. **(source)**
- Include disabled people and people with low confidence online. Get consent, collect little and delete recordings on time.
- Personas come from research, or are labelled as assumptions. Never present invented or simulated users as evidence.

## 5. Flows, forms and small states

- Ask only for what is needed now, and say why when it is not obvious.
- Keep visible labels, mark both required and optional fields, and accept different formats for phones, cards and names. **(source)**
- On an error: keep what was typed, show a message at the field and a summary at the top, and always check on the server too. Do not show an error before the person has finished typing. How to build it: `forms-components.md`.
- Checkout: guest option, full cost early, delivery *date* rather than speed, account offered after purchase. **(source)**
- Fix the interface before adding a tutorial. Swipe-through intro cards did not improve performance. Help people in the moment instead. **(source)**
- Empty states explain what goes there and offer the first action. Never show "no records" while still loading. **(source)**
- Preview, edit and undo beat confirmation boxes. Keep confirmation for things that cannot be undone.
- Loading, failure and too-late states are designed with the main screen, not left to the end. The full table is in `quality.md` section 2.

## 6. Honest design

- Price, renewal date and how to cancel sit beside the buy button. Boxes start unticked.
- Leaving is as easy as joining: a cancel button in account settings, at most one offer that can be skipped, and instant written confirmation.
- No fake countdowns, invented scarcity, hidden fees, guilt-trip wording or a harder-to-find "Reject".
- Cookie banner: "Reject" as easy as "Accept", and nothing optional loads before the choice where consent is required.

## 7. Accessibility

- Build to WCAG 2.2 AA by default. It is every builder's job; specialists audit.
- Automated tools find roughly half the problems at best. Also test by keyboard, at 200% zoom and with a screen reader. Never claim compliance from a scan.
- Test these most often broken parts: focus visible and not hidden, focus moved into and out of dialogs, errors announced, images of text, contrast, and touch target size.

## 8. Languages and regions

- Build the structure from the start even with one language, because adding it later is costly: UTF-8, `lang` set, whole translatable sentences (never joined pieces), room for text to grow, logical CSS (`margin-inline-start`).
- Do not assume one format for names, addresses, phones or dates. **(source)** Format dates, numbers, currency and plurals with `Intl`.
- Right-to-left: set `dir` in HTML, wrap unknown text in `<bdi>`, mirror directional icons but not logos or media controls, and test with a real language. **(source)**

## 9. Running the work

- Small batches, visible progress, one named decision-maker. The method (Scrum, Kanban) matters less than finishing small things.
- Record scope changes with their effect on time and cost before doing them.
- Record decisions that are hard to reverse: context, options, choice, consequences.

## 10. Handover, upkeep and closing down

**Handover**
- [ ] Client owns the domain, DNS, hosting, store, analytics and payment accounts
- [ ] Code, licences for fonts, images and components, and design files
- [ ] Secrets changed and old access removed
- [ ] Run, deploy, restore and roll-back steps tried by the person receiving them
- [ ] Known issues, accessibility status, running costs and renewal dates
- [ ] Content guide and training
- [ ] Support contact, what is covered, and the end date

**Upkeep:** agree who installs updates, how often restores are tested, response times, and what counts as new work.

**Closing down:** tell users and API clients early, stop billing first, offer data export, delete data as promised, revoke keys, cancel suppliers, remove store listings, keep redirects and HTTPS, and keep the domain so nobody else can take it over.
