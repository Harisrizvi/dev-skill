# dev-skill

A developer skill for [Claude](https://claude.com/claude-code). The skill is called **heat**, so you start it with `/heat`.

## See what it makes: Halvane, wait for dark

**[Open the live demo](https://harisrizvi.github.io/dev-skill/demos/wait-for-dark/)** on a computer or a phone.

[![The first screen of the Halvane demo: a person in a dark jacket and fur hat under a stormy evening sky, a round camera button, and the headline "Wait for dark."](docs/halvane-desktop.jpg)](https://harisrizvi.github.io/dev-skill/demos/wait-for-dark/)

**Halvane is a made-up brand.** Nothing is for sale. It is a full shop to play with: sizes, basket, checkout, order page and owner's page all work, but the payments are a test and your order never leaves your own browser.

Clothes that look ordinary until a light hits them. You fire the flash, change the lamp, and choose an evening that lights up like a window.

![Four more desktop screens: a velvet jacket in red brake light, the same jacket in a cold blue doorway, a sequin dress in a flash, and an order page](docs/halvane-sections.jpg)

![Four phone screens: the opening, the first jacket in the row of clothes, the lamp choice, and the page of a dress in deep green light](docs/halvane-phone.jpg)

The photographs are by [Amari Shutters](https://unsplash.com/@asnanya), [Lhon Karwan](https://unsplash.com/@lhonkarwanhamasalih), [Allan Lainez](https://unsplash.com/@17allansfilms), [Y.A](https://unsplash.com/@_ya) and [Faheem Ahmed](https://unsplash.com/@faheem_2911) on [Unsplash](https://unsplash.com/). The [files and all licences](demos/wait-for-dark) are in this repository.

## Abgil, one day

**[Open the live demo](https://harisrizvi.github.io/dev-skill/demos/abgil/)** on a computer or a phone.

[![The first screen of the Abgil demo: a square glass bottle on a turquoise ledge, star-shaped sunlight on the wall, and the hour painted in light above the headline "A perfume is a clock"](docs/abgil-desktop.jpg)](https://harisrizvi.github.io/dev-skill/demos/abgil/)

**Abgil is a made-up brand.** There is no such perfume house, nothing is for sale, and the reservation is only a demo: it asks for no details and sends nothing.

A perfume is a clock, so the whole site is one day of the same light: dawn on the bottle, rain in the story, noon on the perfume page, an oil lamp for the reservation.

![Four more desktop screens: rain over hills, a copper still in sunlight, the perfume page at noon, and the bottle beside an oil lamp at night](docs/abgil-sections.jpg)

![Four phone screens: the bottle at midday, the word Tomorrow cut out in orange light, the copper still, and the perfume page](docs/abgil-phone.jpg)

The bottle, ledge and lamp are 3D renders. The three photographs are by Syrio, Hari Samynaath and Gannu03, from Wikimedia Commons, cropped and recoloured. The [code and all licences](demos/abgil) are in this repository.

## heat

It helps Claude plan, design, build, write and check websites and apps. It is a set of short rules, plus twenty-two detailed guides that Claude opens only when a job needs them.

![The first screen of a demonstration site built with heat: a cross-section of a rocky shore under water, with the headline "Walk where the sea was"](docs/example-desktop.png)

*The opening of Slackwater, a demonstration booking site built with heat. Scrolling lowers the tide.*

## What it covers

| Guide | Topics |
| --- | --- |
| [SKILL.md](heat/SKILL.md) | The short rules: design, animation, 3D, front end, phones, back end, security, testing |
| [product.md](heat/references/product.md) | Scope, research, forms, accessibility, languages, handover |
| [stack-frontend.md](heat/references/stack-frontend.md) | HTML, CSS, Tailwind, TypeScript, React, Next.js, speed |
| [stack-backend.md](heat/references/stack-backend.md) | Node.js, PostgreSQL, Redis, Docker, AWS, CI/CD, monitoring |
| [cloudflare-supabase.md](heat/references/cloudflare-supabase.md) | Workers, D1, Turnstile, R2, row level security, keys, launch checks |
| [engineering.md](heat/references/engineering.md) | Architecture, access, security, releases, incidents |
| [quality.md](heat/references/quality.md) | Fixing bugs, awkward situations, business-rule abuse, tests that notice, code review |
| [studio-design.md](heat/references/studio-design.md) | Studio-level websites: finding the idea, type, motion, WebGL, phone design, scoring |
| [shop.md](heat/references/shop.md) | Choosing the system, checkout, payments, cash on delivery, returns, the owner's page |
| [marketplace.md](heat/references/marketplace.md) | Many sellers on one site: finding, places on a date, friends who each pay, weather, payouts |
| [apps.md](heat/references/apps.md) | Phone apps: offline use, reminders, plans, health data, screens, app stores |
| [monthly.md](heat/references/monthly.md) | The monthly update of a live site or shop: what to look at, the report, what to ask first |
| [launch.md](heat/references/launch.md) | Testing a whole site, launch day and the week after |
| [check-site.mjs](heat/scripts/check-site.mjs) | A small program that checks a site you own before launch. Needs only Node |
| [speed.md](heat/references/speed.md) | Finding what is slow, instant Back, long lists, product pages |
| [sign-in.md](heat/references/sign-in.md) | Accounts, reset links, sessions and a list of attacks to try |
| [data-recipes.md](heat/references/data-recipes.md) | Tested steps for orders, limits, jobs, live changes and backups |
| [forms-components.md](heat/references/forms-components.md) | Forms, dialogs, search, keyboard focus and accessible parts |
| [webgl-3d.md](heat/references/webgl-3d.md) | Real 3D models: file size, memory, colour, light, loading, failing safely |
| [design-quality.md](heat/references/design-quality.md) | Avoiding the generic AI look, colour, dashboards, charts |
| [writing.md](heat/references/writing.md) | Every kind of web copy, and which format to use when |
| [content-seo.md](heat/references/content-seo.md) | Keywords, technical SEO, audits |
| [growth-commerce.md](heat/references/growth-commerce.md) | Analytics, tests, email, shops, bookings, app stores |
| [ai-features.md](heat/references/ai-features.md) | Chatbots, AI features and agents |
| [laws-and-dates.md](heat/references/laws-and-dates.md) | Laws, deadlines, versions and browser support, with links and the date checked |

Three more files are not guides for a job: [improving.md](heat/references/improving.md) says how the skill improves itself, [design-log.md](heat/references/design-log.md) lists past designs so that none is repeated, and [sources.md](heat/references/sources.md) holds the lesson log and an honest record of what was read.

## Install

**Claude Code on Mac or Linux**

```sh
git clone https://github.com/Harisrizvi/dev-skill.git
mkdir -p ~/.claude/skills
cp -r dev-skill/heat ~/.claude/skills/
```

**Claude Code on Windows (PowerShell)**

```powershell
git clone https://github.com/Harisrizvi/dev-skill.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Copy-Item -Recurse dev-skill\heat "$HOME\.claude\skills\"
```

If you already have a skill folder called `heat`, rename it first. Start a new session after installing.

## Use

| Write | What happens |
| --- | --- |
| `/heat build a booking page for a dog groomer` | Claude does the job using the rules |
| `.heat` | Claude applies the rules to the work already in the conversation |
| `/heat improve` | Claude finds the weakest part of the skill, researches it and improves it |
| `/heat improve design` | The same, for one topic |
| `/heat learn: <something>` | Claude saves one lesson or link to your copy |
| `/heat continue`, `/heat next stage` | Claude carries on with the [roadmap](ROADMAP.md): websites, shops, apps, money apps |
| `/heat monthly update` | Monthly care of a live site or shop, with a checklist |

Improving and learning show you the changes first and push only after a yes. An owner can give that yes once, for every round that passes its tests.

To update, run `git pull` in the cloned folder and copy `heat` across again. This replaces any lessons you taught your own copy, so save those first.

## Know its limits

- It is guidance, not a guarantee. Check the result, above all for security, accessibility and anything legal.
- Laws were checked on 24 December 2026, package versions and browser support on 30 December 2026. All go out of date. Lines marked † still need confirming.
- It has been tried on three full demonstration projects only: Slackwater, Abgil for design, and Halvane for shops. Abgil and Halvane have not been tested on a real phone, in Safari or in Firefox. We rebuilt parts of Slackwater after adding the quality guides and compared:

  | Same project | Before | After |
  | --- | --- | --- |
  | Awkward situations handled (repeat bookings, too late, done twice, failures) | 0 of 7 | 7 of 7 |
  | Small automatic breakages noticed by its tests | 39 of 74 (53%) | 85 of 97 (88%) |

  Read this with care. The same author wrote the rules, the project and the checks, the seven situations were chosen because they looked weak, and some tests were added after seeing which breakages were missed. The first run with the new guides, before that, scored 65%.
- The Supabase rules were tried on one small task: a bookings table where people see only their own rows. We attacked it on a real PostgreSQL database set up like an older Supabase project.

  | Same task, 13 checks | Old rules only | New rules |
  | --- | --- | --- |
  | Passed | 2 | 13 |

  This flatters the new rules. The old ones never mentioned Supabase, and only what they say was applied; Claude would often add some protection from its own knowledge. The same author wrote the rules, both versions and the checks. The Cloudflare half was read from official documentation but not tried.
- The guides for Next.js, Tailwind, PostgreSQL, Kubernetes, Docker, AWS, mobile apps, pricing and AI features have not been tried on a project yet.
- It is not made or endorsed by Anthropic or by the projects listed as sources.

## Help improve it

Open an issue or pull request. A good rule is short, general, gives its reason and links to a source. Please leave out passwords, client details and text copied from elsewhere.

## Credit and licence

The rules are written in our own words. The projects and documentation they draw on are listed in [sources.md](heat/references/sources.md) and at the end of [quality.md](heat/references/quality.md), [design-quality.md](heat/references/design-quality.md) and [cloudflare-supabase.md](heat/references/cloudflare-supabase.md). Released under the [MIT licence](LICENSE), except the photographs, fonts and libraries in the demos and the pictures of them, which keep their own licences: [Abgil](demos/abgil/README.md#licences), [Halvane](demos/wait-for-dark/README.md#licences).
