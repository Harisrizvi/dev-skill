# Forms, components and accessibility in code

Read this when building anything people fill in, press, open, search or delete. What to ask and why is in `product.md` section 5; the tools are in `stack-frontend.md`. Read 31 December 2026.

Contents: 1 Which element · 2 Fields · 3 Refusing a form · 4 Sending · 5 Where the keyboard goes · 6 Telling people who cannot see · 7 Search and slow replies · 8 Building components · 9 Checks · 10 Sources

## 1. Which element

Use what the browser already has. A `role` changes only what is announced: `<div role="button">` promises a button and gives no keyboard at all. No ARIA is better than wrong ARIA.

| Need | Use | Watch |
| --- | --- | --- |
| Go somewhere / do something | `<a href>` / `<button>` | Never swapped |
| Must answer before going on | `<dialog>` with `showModal()` | Holds the keyboard, closes on Escape. Give it a title and a visible way out. If the choice cannot be undone, start on the safe button |
| Small menu, tip, picker | `popover` | It does not hold the keyboard |
| Show more | `<details>` | |
| Pick one of a few / of many | Radio buttons / `<select>` | A home-made list box takes days to get right. Take a tested one |
| Type and choose | A tested combobox library | Say how many results there are |

## 2. Fields

- One full-name field, unless the parts are needed separately. No title. Allow accents, apostrophes and one letter. `spellcheck="false"` on names and codes.
- **Accept what people type.** Strip spaces, dashes, brackets and dots from phones, cards and postcodes, then check. Refusing "0300 123-4567" is your mistake, not theirs.
- `type="tel"` for phones. `inputmode="numeric"` for codes and cards, never `type="number"`, which adds arrows and drops zeros at the front.
- `autocomplete` on every personal field (`name`, `email`, `tel`, `street-address`, `postal-code`, `one-time-code`, `current-password`, `new-password`). Never block pasting.
- Address: separate lines only if you know the countries. Otherwise one large box.
- Do not ask twice for the same thing in one task: offer "same as delivery" (WCAG 3.3.7).
- The field's width hints at the answer. A placeholder is not a label.

## 3. Refusing a form

Check when they press the button, not while they type. Turn off the browser's own bubbles (`novalidate`) once your messages work, and always check again on the server.

1. Keep everything typed, right and wrong. **React 19 clears the fields after a form `action` ends, even when you returned errors.** Use `onSubmit`, or send the values back and set them as `defaultValue`.
2. At the top: "There is a problem", with **a link to each field**. Move the keyboard to it.
3. At each field: the same words, joined with `aria-describedby`, and `aria-invalid="true"` only while wrong.
4. "Error: " at the start of the page title.
5. Say how to fix it, in the label's words: "Enter a phone number with 10 or 11 digits, like 0300 1234567", not "Invalid phone".

Not eligible, sold out, no permission: that is not a mistake in the form. Explain it on its own page or in place, with what to do next.

## 4. Sending

- **Do not disable the button.** While sending, `disabled` throws the keyboard off it. Before sending, a grey button does not say what is missing. Use `aria-disabled`, ignore more presses in code, and change the words to "Sending…".
- The server must still survive two presses (`engineering.md`).
- A real `action` and `method`, so the form works before the script arrives.
- If it fails: say so beside the button, keep the text, let them try again.

## 5. Where the keyboard goes

Lost focus sends a keyboard user back to the top of the page. Decide the place each time:

| What happened | Put focus on |
| --- | --- |
| Window closed | The button that opened it |
| Item deleted | The next item, or the list's heading if none are left. **The button that opened the window has gone too** |
| New page without a full load | The new `h1` (`tabindex="-1"`), and change the title |
| Step 2 of a form | The step's heading |
| More results loaded | The first new one |

- Under a sticky header set `scroll-padding-top` to its height plus a little, or tabbing backwards goes underneath it (WCAG 2.4.11).
- Everything that drags also works by tapping (WCAG 2.5.7). Pressable things are at least 24 × 24 pixels, and 44 for the main ones.
- Choosing an option never sends the form or changes page by itself.

## 6. Telling people who cannot see

- "Saved", "3 results", "Added to basket": a `role="status"` area. **It must be on the page, empty, before the words arrive.** Added together with its text, it is often not read.
- `role="alert"` interrupts. Keep it for what cannot wait.
- Do not also announce something you moved the keyboard to; it is read twice.

## 7. Search and slow replies

- **An old, slow answer can arrive after a new, fast one and overwrite it.** Ignore or cancel (`AbortController`) every request except the last.
- An emptied box empties the results. Loading, nothing found and failed look different.
- Filters, tabs, search and page number live in the address, so Back, refresh and sharing work. Scrolling back returns to the same place.

## 8. Building components

- Pass content in (children, slots) rather than adding a switch for each case. Three true/false options make eight versions; use one named `variant`.
- Every control passes on its `id`, `name`, `ref`, `aria-*` and `disabled`. A pretty input that swallows them cannot be used in a real form.
- Colour, space, type and corner values have names in one place. A component uses names, not raw values.
- Build all states at once: normal, hover, keyboard focus, pressed, disabled, loading, error, empty, very long text.
- `useEffect` is for things outside React. Values you can work out, and replies to a click, do not belong there. To reset a part for a new item, give it a new `key`.

## 9. Checks

- [ ] Finish the main task with the keyboard only, and never wonder where you are
- [ ] Send it wrong, then right. Nothing had to be typed twice
- [ ] Press the button twice quickly: one order
- [ ] After each delete, `document.activeElement` is not `body`
- [ ] Slow down the first search reply: the last one still wins
- [ ] 320 pixels wide, and text at 200%
- [ ] A screen reader, for real. **axe passed the old version of our test form, which failed twelve of these sixteen behaviours**

## 10. Sources

In our own words. GOV.UK Design System: [validation](https://design-system.service.gov.uk/patterns/validation/), [error summary](https://design-system.service.gov.uk/components/error-summary/), [names](https://design-system.service.gov.uk/patterns/names/), [addresses](https://design-system.service.gov.uk/patterns/addresses/). [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/) and [WCAG 2.2, explained](https://www.w3.org/WAI/WCAG22/Understanding/), W3C. [React `<form>`](https://react.dev/reference/react-dom/components/form).
