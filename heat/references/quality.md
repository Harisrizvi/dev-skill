# Finding what is wrong before users do

Read this when fixing a bug, reviewing code, writing tests, or checking a feature before release. It covers what goes wrong when people do not follow the happy path. Security basics are in `engineering.md`.

Contents: 1 Fixing bugs · 2 Awkward situations · 3 Breaking the business rules · 4 Threat model · 5 Tests that notice · 6 Unsteady tests · 7 Reviewing a change · 8 Messy old code · 9 Before saying "done" · 10 Sources

## 1. Fixing bugs

1. **Build one quick command that fails because of this exact bug**, before forming theories. Then cut it down to the fewest steps and least data that still fail. If it fails only sometimes, repeat it many times or add load until it fails often. If you cannot make it fail, collect evidence; do not guess at a fix.
2. **Change nothing until you can say the cause in one sentence that explains every symptom.** A cause that explains only some of them is wrong or incomplete.
3. Write down three to five possible causes, likeliest first, each with what you would see if it were true. The first idea alone is a trap. Test them one change at a time and drop what the evidence rules out.
4. If it used to work, find the change that broke it (`git bisect`) before reading everything.
5. Write a test that fails because of the bug, fix the cause rather than the place it showed, and see the test pass.
6. Search for the same mistake elsewhere. It is rarely alone.
7. Start every temporary log line with the same odd tag, such as `[DBG-7f]`, so one search finds and removes them all. Put the cause in the commit message.

The same symptom after a fix means the cause was wrong: start again, do not stack a second fix on top. After three failed ideas, stop and report what is known, what is ruled out and what is missing.

## 2. Awkward situations

Walk every important journey through this table. Most real complaints come from here, and a site can pass all its tests and still fail most of it.

| Situation | What good looks like |
| --- | --- |
| Slow, or no connection | Says it is working; can be retried; nothing lost |
| Nothing there yet | Says why it is empty and offers the first step |
| Any refusal: invalid, too many tries, server error | **Everything typed is still there**, except passwords and card details |
| Signed out half way through | Returns to the same place after signing in |
| Pressed twice, refreshed, Back button | Happens once |
| Someone else changed it first | Says so; never silently overwrites |
| Already done, or too late | Says that, not "done" again |
| Partly worked | Says which part did and which did not |
| Zero, one, thousands; very long names | Layout and wording hold ("1 place", not "1 places") |
| Just before, at and after a time limit | Decided on purpose, tested on each side |
| Something in progress now | Still visible to staff until it ends, not only until it starts |

- **An error must be true for the action that failed.** One shared "Nothing was booked" page is false when a cancellation failed.
- Give the fact, the reason if there is one, and the next step. Do not blame the person.
- Success messages come from what really happened, held on the server. Never build one from the web address: anyone can send a link that shows it.
- Count clicks, fields and waits for the main journey and agree a limit. Cut steps in this order: remove, choose a sensible default, ask later, merge.

## 3. Breaking the business rules

Scanners do not find these, because every request looks normal. For each rule ("six places at most", "one free trial") try:

- Zero, negative, fractions, huge numbers.
- **Repeating it.** A limit per request is not a limit per person. Decide what the limit applies to, and count what they already hold.
- Two at the same moment. Check and change in one transaction.
- Skipping a step, or doing steps out of order.
- Doing it after the deadline, on something cancelled, or on something already used.
- Free holds that block everyone else: limit them, make them expire, or ask for payment.
- Referring yourself, stacking discounts, refunding more than was paid.
- Keeping paid features after a downgrade.
- Sending your own price, role, owner or time. The server decides all four.

An email address is a weak identity: people have several. State what the limit really stops, and tell the owner what it does not.

## 4. Threat model

One page, before building login, payments, uploads, sharing or anything with private data. OWASP's four questions: What are we building? What can go wrong? What will we do about it? Did we do a good job?

- Draw where data crosses from less trusted to more trusted. At each crossing ask: could someone pretend to be another, change data, deny doing it, see too much, stop the service, gain rights? (STRIDE)
- Each real risk ends as one of: fixed, with a test · removed from the design · accepted by a named person.
- If a security check itself fails, refuse. Do not let people through.
- **Server fetches a user's address:** allow a fixed list if possible. Otherwise check the resolved address, turn off redirects, and block private ranges and cloud metadata (`169.254.169.254`). Block lists alone get bypassed.
- **Files:** watch for double extensions, SVG and HTML that run scripts, archives that unpack huge or outside their folder, and XML that loads outside entities.
- Do not compress a response that mixes a secret with text an outsider controls. The size can leak the secret (BREACH).

## 5. Tests that notice

**A passing test proves nothing until you have seen it fail.** Before trusting a suite, break the code on purpose: turn `>` into `>=`, delete a permission check, skip an email, return early. Each break should turn a test red. The ones that do not are the gaps. Undo every break afterwards.

- Confirm the untouched code passes first. If a test is already failing, every break looks caught.
- Do not choose all the breaks yourself: people pick ones they already test. A tool (Stryker for JavaScript) or a short script that flips every condition gives a fairer score. On our demonstration site hand-picked breaks scored 100% while automatic ones scored 65%.
- Some missed breaks do not matter. Read the list and close the ones that touch money, safety, access or messages; do not chase 100%.

Breaks that suites most often miss:

- [ ] Each side of every limit and deadline, and exactly on it
- [ ] Each part of an `and` / `or` condition alone
- [ ] Signed-in sessions really end; signing in replaces the old session
- [ ] What messages contain, who gets them, and who must **not**
- [ ] Private links and personal data are absent from logs
- [ ] Private pages are not cached; security headers are there in production mode
- [ ] Test copies of the site are hidden from search, the real one is not
- [ ] The refusal, not just the success, and that nothing was saved

- Check results a user or the database would see, not that a function was called.
- Fake only what is outside your control (payments, email, time). A fake that accepts anything tests nothing.
- Work out the expected answer another way: by hand, or from the written rule. A test that repeats the code's own sum agrees with its mistakes.
- Email journeys: open the captured message and follow its link. Wait for it by checking repeatedly, never a fixed pause.
- Accessibility checks must include pages after a form is sent and behind sign-in, not only the home page. Automatic tools find only some problems, so use a keyboard too.
- Picture comparisons: same machine type, fixed clock and data, moving parts hidden. Look at a change before approving it.
- Made-up data only, never a copy of real customers.

## 6. Unsteady tests

A test that sometimes fails has a cause: waiting a fixed time, sharing data, depending on order, the real clock, a different machine, or an outside service. Name which, then fix that. Running it again hides it.

## 7. Reviewing a change

- Read what it is meant to do first, then the riskiest part: login, permissions, money, deletion, data changes, build scripts. These get a careful look however small.
- Keep changes small. Google calls about 100 lines reasonable and 1,000 usually too many. Tidying goes in a separate change from new behaviour.
- For each finding: where, what input or state makes it fail, and the smallest fix. If you cannot describe the failure, ask a question instead.
- Before reporting a security problem, confirm an outsider controls the input and can really reach the code. False alarms bury real ones.
- Order by harm. Mark each point as must fix, optional or for information. Leave formatting to tools.
- Check two things separately: does it do what was asked, and is it well made? Good code can still solve the wrong problem.
- Approve when it clearly leaves the code better, even if not perfect. If a reader does not understand a part, make the code clearer; an explanation in the review is lost.
- **Describing a change:** the first line says what it does, as an order ("Limit bookings per person"). Below: why, how it was checked, what else it could affect, and how to undo it.
- Look for what is missing: the test, the error path, the limit, the undo.

## 8. Messy old code

- Start where files are both large and often changed. Ugly code nobody touches can wait.
- Suggest specific steps, not a rewrite. Something odd may be there for a reason: ask, or check the history.
- Before changing untested code, write tests for what it does today.

## 9. Before saying "done"

- Write down at the start what will prove it works, as things that can be run or seen. Check those, not a feeling.
- Open the real result. "The tests pass" and "it works" are two claims.
- List what was not checked. A dropped requirement is reported, never quietly removed.

## 10. Sources

Rules are in our own words. Facts: [OWASP threat modelling](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) and [SSRF](https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html), [Google on small changes](https://google.github.io/eng-practices/review/developer/small-cls.html). Ideas from: [Google's review guide](https://google.github.io/eng-practices/) and [mattpocock/skills](https://github.com/mattpocock/skills) (read 30 December 2026), [tw93/Waza](https://github.com/tw93/Waza), [Trystan-SA/product-engineer-skills](https://github.com/Trystan-SA/product-engineer-skills), [petrkindlmann/qa-skills](https://github.com/petrkindlmann/qa-skills), [amElnagdy/guard-skills](https://github.com/amElnagdy/guard-skills), [utkusen/sast-skills](https://github.com/utkusen/sast-skills), [UnitOneAI/SecuritySkills](https://github.com/UnitOneAI/SecuritySkills), [agamm/claude-code-owasp](https://github.com/agamm/claude-code-owasp), [awesome-skills/code-review-skill](https://github.com/awesome-skills/code-review-skill), [ksimback/tech-debt-skill](https://github.com/ksimback/tech-debt-skill), [Leonxlnx/unlazy](https://github.com/Leonxlnx/unlazy). The awkward-situation and test lists also come from breaking our own demonstration site.
