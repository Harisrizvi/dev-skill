# Design that does not look generated

For a website or demo that has to impress, read `studio-design.md` as well. Read this one when judging how something looks, choosing colours, or building a dashboard or staff screen. The short design and animation rules are in `SKILL.md`.

Contents: 1 Before drawing · 2 Signs of a generic design · 3 Fixing an existing design · 4 Colour · 5 Dashboards and staff screens · 6 Charts · 7 Motion on long pages · 8 Checking · 9 Sources

## 1. Before drawing

- Write one sentence: who it is for, what they must do, and what it should feel like. Every later choice answers to it.
- List things from the subject's own world: its materials, tools, words, shapes and colours. The design comes from that list. If it would suit a competitor after changing the name, it is not finished.
- Choose **one** memorable thing and keep the rest quiet.
- Persuading pages may surprise. Working screens should start with the work, not a slogan.
- Adding to an existing product: find the nearest existing part and match it.

## 2. Signs of a generic design

One can be a choice. Several together say nobody chose.

- Purple-to-blue gradients, gradient text, glowing blurred shapes behind everything
- A small pill above the headline, then headline, one line, two buttons
- Three equal cards with an icon, a title and two lines; every section the same shape
- Emoji as icons, or icons that add nothing
- Tiny widely spaced capitals above every heading
- Everything rounded the same, everything in a box, everything centred
- Every section fading up as you scroll
- **Invented numbers, logos, quotes or faces.** This one is always wrong
- Vague headlines ("Unlock your potential") that fit any company

Do not swap one uniform for another: cream paper with a serif, or black with one neon colour, are now just as common.

## 3. Fixing an existing design

1. Mostly good? Polish only: spacing, alignment, type sizes, contrast. Do not restyle it.
2. Try removing before adding. Take out each decoration; if nothing is lost, leave it out.
3. Fix order and emphasis before colour. In a blurred or greyscale screenshot the main thing should still stand out.
4. Change the source (shared component, colour value), not each page.

## 4. Colour

- One accent, used for what can be acted on or matters most. If everything is accented, nothing is.
- Name colours by job (`surface`, `text`, `danger`), not by look.
- Build scales in OKLCH: equal steps in lightness look equal, which HSL does not manage. Mix with `color-mix(in oklab, …)` and use `in oklab` gradients to avoid grey middles.
- Tint greys slightly towards the main colour. Keep pure black and pure white for a reason.
- Measure contrast, in every theme and state: 4.5:1 for text, 3:1 for large text and control edges. Look at text over photos and gradients at the worst point.
- Dark mode is designed, not inverted: lighter surfaces for what is nearer, and less vivid colours.

## 5. Dashboards and staff screens

- Name the person, the question, and what they do next. One main question per screen.
- **First view answers "is anything wrong?"** without scrolling, with the action beside the problem. For staff that is usually: what is happening now, what is next, what needs me.
- Three to six headline numbers. Each has a comparison or target; a number alone says little. Count only what can still be acted on: empty places on something that has already started are not "still to sell".
- Finished and cancelled items go below or behind a filter, never mixed with live ones.
- The same figure means the same thing everywhere. Write each definition once: which dates, which time zone, refunds in or out.
- Test with a small set whose totals were worked out by hand.
- Missing is not zero. Show "no data yet" or "could not load", and when it was last updated.
- Colour follows good and bad, not up and down: rising complaints are not green. Add a word or shape as well.
- Numbers: right-aligned, same-width digits, sensible rounding, units shown. Put the columns people need first, because on a phone the rest is off the side.
- Do not refresh so that rows move while someone is about to press.

## 6. Charts

- One or two numbers need no chart. Over time: line. Comparing: bars, sorted. Exact values: table.
- People judge position and length well, and angle and area badly. Avoid pies beyond two or three parts, and never 3D.
- Bars start at zero. Lines need not, but say so.
- Show an unfinished period differently (dashed), or it looks like a fall.
- Label lines directly rather than with a legend. Few colours; grey for context. No rainbow.
- Do not use two vertical scales on one chart. They can suggest any relationship.
- Give the main point in words, and the data in a table, for people who cannot see it.

## 7. Motion on long pages

- Plan it like a story: one peak, quiet before and after. If every section performs, none stands out.
- Vary the method. The same effect repeated becomes wallpaper.
- The first screen is complete and readable **before** heavy graphics arrive, and if they never do.
- Anything that moves by itself for more than five seconds beside other content needs a way to pause, stop or hide it (WCAG 2.2.2). The reduced-motion setting alone is not enough, because many people never set it.
- Scrolling stays under the reader's control.

## 8. Checking

- Look at the real page, not the code, at 320, 375, 768, 1024, 1440 and one very wide size. Layouts often break *between* the usual sizes.
- Photos: check the crop at each size. Heads and products get cut off.
- **Stretch it with believable data**, never "aaaaaa". Put the bad data in through the same place as the demo data:
  - a long name with accents and a one-letter name; a long email; a missing photo or job title (no stray dash left behind)
  - counts of 0, 1 and 1,284; a thousand rows; the longest translation; browser text at 200%
- For each long text decide: **wrap** names and titles, **cut the end** of extra details with a way to see the rest, **cut the middle** of file names, and **never cut** prices, dates or totals.
- States: hover, focus, pressed, disabled, loading, empty, error.
- Write scores only next to what was seen. Score your own work before showing it (`studio-design.md`, section 11), and call it a filter, not proof.

## 9. Sources

Rules are in our own words. Facts: [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). Ideas from: [emilkowalski/skills](https://github.com/emilkowalski/skills) (read 30 December 2026), [Nutlope/hallmark](https://github.com/Nutlope/hallmark), [abdiraimov-otabek/dashboard-design-skill](https://github.com/abdiraimov-otabek/dashboard-design-skill), [meodai/skill.color-expert](https://github.com/meodai/skill.color-expert) (CC BY 4.0), [oil-oil/oil-ui](https://github.com/oil-oil/oil-ui), [nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft), [tw93/Waza](https://github.com/tw93/Waza), [MengTo/Skills](https://github.com/MengTo/Skills), [jezweb/claude-skills](https://github.com/jezweb/claude-skills).
