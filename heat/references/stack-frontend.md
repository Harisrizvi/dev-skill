# Front-end tools and how to use them

Read this when choosing or using HTML, CSS, Tailwind, JavaScript, TypeScript, React, Next.js, Astro, build tools or front-end tests. Design, animation and phone rules are in `SKILL.md`. Topics were checked against the roadmap.sh full-stack and front-end roadmaps; the advice comes from official documentation and well-regarded repositories (December 2026). Versions are in `laws-and-dates.md`.

Contents: 1 Choosing · 2 HTML · 3 CSS · 4 Tailwind · 5 JavaScript · 6 TypeScript · 7 React · 8 Next.js · 9 Data and state · 10 Speed · 11 Offline · 12 Tools and tests

## 1. Choosing

Use what the project already has. For something new, pick the simplest row that fits.

| Building | Start with |
| --- | --- |
| One page or a small brochure site | Plain HTML, CSS and a little JavaScript |
| Content site: blog, docs, marketing | Astro, or the client's CMS. It sends little JavaScript by default |
| App with login, data and pages that must be found in search | Next.js, or React Router in framework mode |
| Tool behind a login, with a separate API | React with Vite |
| Phone app | Expo |
| Team already knows Vue, Svelte or Angular | Nuxt, SvelteKit or Angular. Skill in the team beats fashion |

**Where pages are made:** ahead of time for content that is the same for everyone; on the server per request for personal or fast-changing pages; in the browser only for private tools where search and first load matter less. Mix them per page.

## 2. HTML

- Use the element made for the job: `button` for actions, `a` for going somewhere, `label` for every input, `dialog` for modals, `details` for simple show and hide. Built-in elements bring keyboard and screen-reader support for free.
- Forms: correct `type`, `name`, `autocomplete` and `inputmode`. They should still submit if JavaScript fails, where practical.
- Images: `width` and `height` always, `srcset` and `sizes` for large ones, `loading="lazy"` only below the first screen.
- Web components (custom elements, shadow DOM, templates) suit widgets that must work on any site or framework. Inside one React or Vue app, ordinary components are simpler.
- ARIA only when no HTML element does the job. Wrong ARIA is worse than none.

## 3. CSS

- Layout: grid for two directions, flexbox for one, `gap` for spacing. Let content set the size; avoid fixed heights.
- Fluid sizes with `clamp()`. Components that adapt to their container use container queries; page layout uses media queries.
- Put colours, spacing and type sizes in custom properties. Use `@layer` to control which styles win instead of `!important`.
- Before using a new feature check its Baseline status. "Widely available" is safe; "newly available" needs a fallback for older browsers.
- **Let the browser do it:** `popover` for menus and tips, `dialog` for modals, `<details name>` for accordions, `@starting-style` to animate things appearing, view transitions between pages, anchor positioning to attach a tip to its button. They replace JavaScript packages and handle focus and Escape better. Current support is in `laws-and-dates.md`; the page must still work without the newer ones.
- `text-wrap: balance` on headings, `scrollbar-gutter: stable` so pages do not shift, `light-dark()` for themes.
- **Rows that survive long content:** `min-width: 0` on the text part, `flex-shrink: 0` on avatars, badges and buttons, `overflow-wrap: anywhere` on emails and links.
- Style `:focus-visible`, never remove outlines without a replacement. Support dark mode only if it is designed and tested.

## 4. Tailwind

- Version 4 is set up in CSS: `@import "tailwindcss";` and design values in `@theme`. The `@tailwind` lines and a JavaScript config belong to version 3. With Vite use `@tailwindcss/vite`.
- It needs Safari 16.4, Chrome 111 or Firefox 128 and later. Stay on 3.4 if older browsers matter.
- **Never build class names from pieces.** `bg-${color}-600` produces no CSS. Map each option to a full class name.
- Some names moved from 3 to 4: `shadow` is now `shadow-sm`, `rounded` is `rounded-sm`, `outline-none` is `outline-hidden`, `ring` is `ring-3`. Use the upgrade tool on a branch and compare the pages by eye.
- Repeated class lists mean a missing component, not a reason for `@apply`.
- Set the project's own colours, type and spacing. The defaults are why many sites look the same.
- shadcn/ui copies component code into the project: you own it, must maintain it, and should restyle it.

## 5. JavaScript

- `const` first, `let` when it changes, never `var`. `===`. ES modules.
- `fetch` does not fail on a 404 or 500: check `response.ok`. Set a time limit with `AbortSignal.timeout()`, and cancel old requests when a new search begins.
- Independent requests run together with `Promise.all`; use `Promise.allSettled` when one may fail. Every promise is awaited or handled.
- One listener on a parent instead of hundreds on children. Debounce typing; use `IntersectionObserver` rather than scroll events.
- Insert text with `textContent`. Data from outside is checked before use.
- `localStorage` is for harmless preferences only. Any script on the page can read it, so no tokens or personal data.
- Money is whole numbers of the smallest unit, or a decimal library. `0.1 + 0.2` is not `0.3`.

## 6. TypeScript

- Use it for anything that will be maintained. Keep `strict` on and add `noUncheckedIndexedAccess`.
- Types vanish when the code runs. Check data from forms, APIs, storage and environment variables with a schema (such as zod) and take the type from the schema.
- `unknown` instead of `any`. Avoid `as` except where you know more than the compiler, with a comment.
- Describe states so impossible ones cannot be written: `{ status: 'loading' } | { status: 'error', message } | { status: 'done', data }`.
- Version 7 is a much faster rewrite. It removed `target: es5` and `baseUrl`, and changed defaults such as `types: []`. Version 7.0 had no programming interface for other tools; 7.1 added a new, different one. Check that linters, framework plugins and build tools support it before upgrading, or keep version 6 beside it.

- TypeScript 7 crashed for us on Windows inside a very long folder path. If the type check dies without a type error, try a short path.

## 7. React

- Organise by feature (`features/booking/…`), with shared pieces in `components`. Features do not import from each other; pages combine them. Import files directly rather than through big `index` files. *(bulletproof-react)*
- **Most effects are unnecessary.** Work out values while rendering. Put the results of a click in the click handler. Reset a component with a new `key`. Effects are only for connecting to something outside React, and they clean up after themselves.
- Lists need a stable `key` from the data, not the index, when items can move.
- React Compiler is stable and handles most `useMemo`, `useCallback` and `memo`. Turn it on for new work and follow the Rules of React. Measure before optimising by hand.
- Keep state as low as possible. Things a user would bookmark or share (filters, tab, page) belong in the URL.
- Start independent requests together, and wait for each only where it is used. Requests made one after another are the usual cause of slow pages.
- Every data view has loading, empty, error and success. Put error boundaries around sections so one failure does not blank the page.
- Do not start new projects with Create React App.

## 8. Next.js

- Components run on the server by default. Add `'use client'` only on the small interactive parts, and pass them only the fields they show, because props reach the browser.
- Read data in server components directly. Do not call your own API route from them.
- **Server actions are public web addresses.** Inside each one check who the user is, whether they may do this, and the input. A check in a layout or proxy is not enough.
- Put all database access in one server-only folder that checks permission and returns only the needed fields.
- Only `NEXT_PUBLIC_` variables reach the browser, and those are visible to everyone.
- **Caching changed between versions; read the docs for the installed one.** With Cache Components on, nothing is cached unless marked `'use cache'` with a `cacheLife`, and per-request parts sit inside `<Suspense>`. Never cache one person's data for another.
- Use the built-in image, font, metadata, sitemap and robots features. Give images real `sizes`.
- Install security updates quickly, and check the project's version against `laws-and-dates.md` before other work. Critical flaws that let strangers run code were fixed in December 2025 and again in October 2026.
- From version 16: `cookies()`, `headers()`, `params` and `searchParams` must be awaited, `middleware.ts` became `proxy.ts`, `next lint` is gone, and `revalidateTag` takes a second argument. Older tutorials are wrong on all four.

## 9. Data and state

| Kind | Keep it in |
| --- | --- |
| From the server | TanStack Query, SWR or the framework's loader, not a global store |
| Filters, tabs, page number | The URL |
| Form in progress | The form, or a form library when complex |
| One component | `useState`, or `useReducer` when several values change together |
| Truly global (theme, signed-in user) | Context, or a small store such as Zustand |

After saving, refresh the affected data. For instant updates, show the change at once and undo it visibly if saving fails.

## 10. Speed

- **Main image or heading (LCP):** in the HTML from the start, never lazy-loaded, `fetchpriority="high"`, right size, modern format, near the visitor.
- **Response to taps (INP):** short event handlers, split long work, fewer elements, fewer outside scripts.
- **Jumping (CLS):** reserve space for images, ads, embeds and late content. Check on a slow connection with an empty cache, and after loading too: error messages that push the button down, "Save" becoming "Saving…", a menu that removes the scrollbar. Give the fallback font matching sizes (`size-adjust`).
- Fonts: one or two families, only needed weights, WOFF2, hosted with the site, preload the main one.
- Finding the slow part, instant Back, long lists: `speed.md`.
- Load heavy parts (maps, editors, charts, 3D) when needed. Check the size of a package before adding it.
- Test on a mid-range phone with a slow connection, then trust field data over lab scores.

## 11. Offline and installable apps

- Add a service worker only when offline use or push is a real need. A bad one can keep serving an old site for a long time.
- Save versioned files first; ask the network first for pages. Delete old caches, and tell users a new version is ready. Know how to remove it before shipping it.
- **Apps that must work without a signal:** decide what works in aeroplane mode, then test that, after the app is force-closed, and after updating from the previous version with old data on the phone. Save on the device first and send later, give records their ID on the device, make sending safe to repeat, and decide what wins when two devices changed the same thing. Show what is not sent yet. Bookings and payments are not saved for later: `apps.md`.

## 12. Tools and tests

- Vite for building, ESLint or Biome for mistakes, Prettier or Biome for formatting, one of each. Run them and the type check in CI.
- One package manager per project, lockfile committed, Node version written down.
- Unit tests with Vitest for logic. Component tests find things as a user would, by role and label. Playwright for the few journeys that matter most.
- Use the browser's tools: network for slow requests, performance for slow taps, and the accessibility tree for names and roles.
