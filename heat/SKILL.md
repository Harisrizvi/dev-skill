---
name: heat
description: A developer playbook for building websites, web apps, back ends (including Cloudflare and Supabase) and mobile apps with modern design, animation, security and testing, and for writing and editing anything on them, such as web pages, blog posts, articles, product and service copy, emails, interface text and SEO. Use this skill whenever the user writes ".heat" or "/heat", or says "use heat" or "heat skill", anywhere in a message, even with no other instructions or in the middle of other work. Also use it when they say "/heat learn", "/heat improve" (or with a dot, with or without a topic) "/heat next stage", "/heat continue", "/heat monthly update", or ask to add something to heat.
---

# heat

A playbook built from studying top-rated GitHub repositories and advanced CodePen work. It is meant to grow: each lesson worth keeping gets added.

## What the call means

| The user writes | Do this |
| --- | --- |
| `.heat` and a task | Do the task using the rules below |
| `.heat` alone | Apply it to the work already in the conversation. If there is none, ask in one line what they want to build |
| `.heat improve` | Find the weakest area of this skill and improve it. Follow `references/improving.md` |
| `.heat improve` and a topic | The same, for that topic only |
| `.heat learn:` and a lesson or link | Save that one lesson. Follow `references/improving.md` |
| `.heat next stage`, `.heat continue` | Carry on teaching heat, following `ROADMAP.md` in the skill's repository, beside the `heat` folder. A plain "continue" is not this |
| `.heat monthly update` | Monthly care of a live site or shop. Follow `references/monthly.md` |

`/heat …` means the same as `.heat …`.

## How to work

1. **Look before building.** Read the existing site or code first. If they already have a design, keep it and change only what they asked for. A redesign nobody requested wastes their time, even a good one.
2. **Pick the sections that apply.** A landing page does not need the database rules. Do not recite the rules; let them show in the work.
3. **Look like a premium studio made it.** For any new site, page or demo, read `references/studio-design.md` and `references/design-log.md` first. One strong idea from the brand's story, three very different directions, then wait for a choice. Real things are shown in real, licensed photos, never drawn; nothing covers a headline, logo or price. Compare it side by side with the sites the owner admires: weaker than any means rejected, whatever score you gave. Ordinary stacked sections with small effects read as amateur, however tidy they are.
4. **Write original code.** Learn how an effect works, then build your own version. Check the licence before using anyone's code or components.
5. **Check the result.** Open it at phone and desktop widths, use it by keyboard, try bad data, and look for console errors. For anything people sign in to, book, buy or cancel, go through the awkward situations in `references/quality.md` too: repeats, too late, already done, signed out, failed half way. If you cannot run it here, say what was not checked.
6. **Preview before publishing.** Show the result and wait for a yes before anything goes live. Save the old version first so it can be restored, then test the real address afterwards.
7. **Explain in plain language.** Say what changed and what is left, briefly.

If a rule conflicts with what the user asks, or with the conventions of the project, follow the user and the project. Library versions change, so confirm version-specific details in current documentation.

## Which guide to read

The rules in this file are the short version. Before starting, read the guides that match the job, and only those.

| The job involves | Read |
| --- | --- |
| A new product, scope, user research, forms, accessibility, languages, handover | `references/product.md` |
| HTML, CSS, Tailwind, JavaScript, TypeScript, React, Next.js, Astro, front-end tools and speed | `references/stack-frontend.md` |
| **Forms, buttons, dialogs, search, accessible parts** | `references/forms-components.md` |
| Node.js, REST, JWT and OAuth, PostgreSQL, Redis, Git, Linux, Docker, AWS, CI/CD, Terraform, monitoring tools | `references/stack-backend.md` |
| **A slow page, long lists, product and category pages** | `references/speed.md` |
| **Accounts, sign-in, password reset, roles** | `references/sign-in.md` |
| **Orders, payments, bookings, limits, background jobs, backups** | `references/data-recipes.md` |
| **Anything on Cloudflare or Supabase** | `references/cloudflare-supabase.md` |
| Back end, APIs, login, security, releases, moving a site, monitoring, test planning | `references/engineering.md` |
| **The week before launch, launch day, checking a live site** | `references/launch.md`, and run `scripts/check-site.mjs` |
| Fixing a bug, reviewing code, writing tests, checking a feature before release | `references/quality.md` |
| **A website, landing page or demo where the look matters** | `references/studio-design.md` and `references/design-log.md` |
| **A real 3D model on a page**, three.js, React Three Fiber, WebGL | `references/webgl-3d.md` |
| Choosing a look, colours, a dashboard or staff screen, or a design that feels generic | `references/design-quality.md` |
| **Anything that sells: shop, basket, checkout, cash on delivery, orders, returns** | `references/shop.md` |
| **Many sellers on one site, or places on a date: tours, classes, hosts, split payments, payouts** | `references/marketplace.md`, with `shop.md` for payment |
| **Phone apps: booking, gym, health, plans, reminders, offline use** | `references/apps.md` |
| Ads, analytics, A/B tests, email sending, subscriptions, marketplaces, bookings, app stores | `references/growth-commerce.md` |
| A chatbot, AI feature or agent, or safe use of AI for coding | `references/ai-features.md` |
| Writing or editing any words | `references/writing.md` |
| Keywords, SEO, content planning and audits | `references/content-seo.md` |
| Anything that depends on a law, deadline, store rule or software version | `references/laws-and-dates.md`, then confirm it is still current |

**Know the limits.** Having a guide does not make heat a lawyer, accountant, doctor or security auditor. Work out which skills the project needs, do those well, say plainly what was not checked, and send high-risk or regulated decisions to a qualified person. Ask before anything irreversible, public, paid or that shares private data.

## Improving heat

This skill does not change by itself. For `improve` and `learn`, read `references/improving.md` first and follow all of it. Always: pick the best few sources over thousands, say what was really read, keep private details out, show the changes, and ask "Ready to push?" before pushing, unless the owner gave a standing yes for rounds that pass their tests. After an `improve`, make one demo that passes `references/studio-design.md` and show it; it goes on GitHub only after its own yes.

If the user corrects you while heat is in use and the correction would help next time, offer once, at the end, to add it. Where the rules came from is in `references/sources.md`; it is not needed for a job.

## Rules

### Design

- Keep the owner's design. Change only what was asked for.
- When a redesign is wanted, first list what gives the old one its character (lettering, shapes, signature interaction) and carry that into the new one. A redesign that drops it can feel worse than the original.
- If a design is rejected, ask which parts failed and offer clearly different directions. Do not polish the rejected idea.
- On a dark page, let colour come from the content. Glow and reflections taken from the real screenshots tie everything together.
- Body text: at most about 65 characters a line. Large headings: slightly tighter letter spacing.
- Use tabular numbers wherever digits change, such as prices and counters.
- Rows of cards should be full and aligned. Avoid boxes inside boxes inside boxes.
- Nested corners: inner radius = outer radius minus the gap.
- Show real product screens, large and cropped, instead of small floating mockups.
- Test with believable bad data: a long name, a one-letter name, no photo, exactly one item, a thousand items.
- Nothing moves unless the person caused it. Reserve space for what arrives late, and do not hide a jump behind a fade.
- Avoid the generic look: purple gradients, pill above the headline, three equal icon cards, everything boxed and centred. Never invent figures, logos or faces.
- Staff screens answer "what needs me now?" first, with finished and cancelled items out of the way.

### Animation

- First ask whether it should move at all. Things used constantly should not animate.
- Entering or leaving: ease-out. Moving on screen: ease-in-out. Never ease-in for interface elements.
- Keep interface animation under 300ms. Drawers and modals can take up to 500ms.
- Animate `transform` and `opacity`. Avoid animating width, height, top or left.
- Never grow from `scale(0)`. Start near 0.95 with opacity 0.
- Pressed buttons: `scale(0.97)`, about 160ms.
- Use transitions or springs where the user can interrupt. Keyframes restart from zero.
- While dragging, follow the finger exactly. On release, use a spring that starts at the finger's speed.
- Always support `prefers-reduced-motion`.
- Anything that moves by itself for over five seconds beside other content also needs a pause button.

### Techniques from the pens

| Effect | How it is built | Source |
| --- | --- | --- |
| Holographic card | Pointer position stored in CSS variables. These drive rotation, a moving highlight and stacked gradients mixed with `color-dodge` | [Simey](https://codepen.io/simeydotme/pen/wvOYJKg) |
| Layered 3D card | Pointer mapped from -1 to 1, then the card and photo move by different amounts. Tilt runs only on hover, with a short ease as it begins | [Jhey](https://codepen.io/jh3y/pen/EaVNNxa) |
| Scroll story without JavaScript | Named `view-timeline`, `animation-range` per element, sticky and fixed layers, `clip-path` reveals. Wrapped in `@supports` and a reduced-motion check, so other browsers get a plain page | [Jhey](https://codepen.io/jh3y/pen/MWLPMYL) |

Write our own versions of these. Do not copy pen code or artwork.

### 3D and WebGL

- Build one continuous world with a camera that travels on scroll, not a separate effect in each section. Real HTML sections set the camera stops, so text, links and keyboard use still work.
- Pause the camera while a caption is being read, and fade the caption out as the camera leaves.
- Light sells it more than detail: few light sources, reflections, soft falloff, near-black everywhere else. Add faint noise to dark gradients to hide banding.
- Metal and glass need something to reflect. Never ship a model as exported, and free its memory when it closes: `references/webgl-3d.md`.
- Fake the glow with additive planes or sprites. Full-screen bloom is heavy on integrated graphics.
- Lower the resolution automatically when frames run slow, and move by elapsed time, so a slow screen still shows the opening on time.
- Give a normal page with real images when WebGL or scripts are missing, and still camera stops for reduced motion.
- Words and buttons appear before heavy graphics finish loading.
- Check every stop by eye at desktop, upright phone, sideways phone and a very short phone. Text over a bright screen is the usual failure.

### Front end

- Real HTML first: one `h1`, ordered headings, a `main` element, labelled inputs, alt text, visible keyboard focus.
- Main content should appear within 2.5 seconds. Never hide the first heading or picture until a script reveals it: `references/speed.md`.
- React: do not store what can be calculated. Keep state close to where it is used. Keep components small.
- After a refusal, a delete, a closed window or a new page, decide where the keyboard goes. Do not disable a submit button. Details: `references/forms-components.md`.
- A little duplication is cheaper than the wrong abstraction. Think before adding a dependency.
- Never put untrusted text into `innerHTML`. Never use `eval`.

### Phones

- Inputs at 16px or larger, otherwise iPhones zoom the page. Never disable zoom.
- Put hover effects inside `@media (hover: hover) and (pointer: fine)`.
- Full-height heroes: `100svh`. App screens: `100dvh`.
- Respect the notch with `env(safe-area-inset-*)`.
- Test on a real phone. Emulators hide these problems.

### Mobile apps (Expo and React Native)

- Prefer native navigation, tabs, sheets and menus over rebuilding them.
- Use Reanimated and Gesture Handler so motion stays off the JavaScript thread.
- Tab switches should not slide.
- Nothing looks booked, cancelled or paid until the server says so. Own notes save on the phone first. Offline, reminders, door codes, health data: `references/apps.md`.
- Judge smoothness on a release build, on the slowest supported phone.
- Before store submission: a working demo account, a live back end, and a privacy form that matches what the app really does.

### Back end

- Organise by business area. Inside each: entry point, domain logic, data access.
- Validate every input at the edge (zod, ajv or typebox) and fail early.
- Handle errors in one central place. Known errors get a clear reply. Unknown ones are logged and the process restarts.
- Keep the app stateless. Sessions and files live in outside storage.
- Structured logs with one ID per request. Shut down cleanly on SIGTERM.
- Commit the lockfile and deploy with `npm ci`.

### Databases and scaling

- Measure first, then optimise.
- Store money as decimals, never floating point.
- Change a live database in steps that work with both old and new code; never drop a column in the release that stops using it.
- Let the database refuse repeats and hold limits (unique keys, one-statement updates). Checking first and saving after fails in a crowd: `references/data-recipes.md`.
- A backup counts only after a test restore, in which the app signs in.
- Before any database command, know whether it hits the live one. Local and live are often one flag apart.
- Start caching with cache-aside plus an expiry time.
- Sharding, splitting databases and duplicating data all add real complexity. Use them only when measurements demand it.

### Security

- HTTPS everywhere. No secrets in code, pages or bundles.
- Parameterised queries only. Escape output.
- Rate limits, body size limits, secure headers, and limits on login attempts.
- Hash passwords with Argon2id; scrypt if it is unavailable, bcrypt only in older systems.
- On every request, check on the server that this user may act on this exact record. Being logged in is not enough.
- A limit per request is not a limit per person. Try to beat each business rule by repeating, going late, going twice at once and skipping steps.
- When the browser talks straight to the database (Supabase, Firebase), the access rules are the security. Test them as a visitor and as two different people.
- Sign-in, reset links and email changes: use a maintained library, then attack it with the list in `references/sign-in.md`.
- Least privilege; never run as root. Check redirects. Hide error details from users.
- Scan dependencies regularly and use two-factor sign-in on publishing accounts.

### Content, SEO and trust

Read the matching file before starting:

- **Writing or editing any words** (pages, blogs, articles, product copy, emails, buttons, error messages): `references/writing.md`. It says which format to use when, gives a recipe for each, and has the accuracy and final checks.
- **Planning, keywords, SEO, audits or handover:** `references/content-seo.md`.
- **A whole website or an article meant to rank:** both.

These rules always apply:

- Start each site with discovery: purpose, audience, offering, goals and place. Never carry over keywords, copy, page structure or schema from another project without checking they fit.
- Never invent facts, reviews, statistics, credentials or case studies. Use a clearly marked placeholder or ask, because made-up claims damage the owner's credibility.
- Check facts at the source, not from memory. Never describe content as 100% accurate or guaranteed; list what still needs confirming.
- Lead with the answer, use plain words, and cut anything a competitor could also say.
- Give each page one purpose, one main topic, one search intent and one clear next step. Do not make a page for every keyword variation; they end up competing.
- Write for people first. Use search terms where they help, with no target density.
- Every page gets a unique title, a useful description, a descriptive URL and links to related pages.
- Before launch, confirm Google can reach every page that matters, that each `noindex` or block is there on purpose, and that a made-up address returns a real `404`.
- Structured data must match what visitors can see.
- Check Google's current documentation for policy questions, and never promise rankings or traffic.

### Testing

- Put most effort into tests that exercise the API or component from outside.
- Test names say what is tested, in which situation, and what is expected.
- Arrange, act, assert. Each test creates its own data.
- Measure animation speed on the real graphics chip with the window in front. Covered windows and preview panes are slowed down. If a number looks bad, compare it with a blank page before blaming the code.
- Test contact forms with a simulated send, and tell the owner that a real message is still untested.
- Cover failures too: timeouts, slow replies and server errors.
- Prove the tests work: break the code on purpose and see a test fail. Tests that never fail are decoration.
- Fixing a bug: first build one quick check that fails every time because of it. Then find the cause in one sentence, fix it, and keep the check as a test.
- After any refused or failed form, everything typed is still there.
- One simple browser test that visits every page is cheap and catches a lot. Before and after a launch also run `scripts/check-site.mjs`.
