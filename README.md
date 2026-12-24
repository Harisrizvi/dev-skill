# dev-skill

A developer skill for [Claude](https://claude.com/claude-code). The skill is called **heat**, so you start it with `/heat`.

## heat

It helps Claude plan, design, build, write and check websites and apps. It is a set of short rules, plus nine detailed guides that Claude opens only when a job needs them.

![The first screen of a demonstration site built with heat: a cross-section of a rocky shore under water, with the headline "Walk where the sea was"](docs/example-desktop.png)

*The opening of Slackwater, a demonstration booking site built with heat. Scrolling lowers the tide.*

## What it covers

| Guide | Topics |
| --- | --- |
| [SKILL.md](heat/SKILL.md) | The short rules: design, animation, 3D, front end, phones, back end, security, testing |
| [product.md](heat/references/product.md) | Scope, research, forms, accessibility, languages, handover |
| [stack-frontend.md](heat/references/stack-frontend.md) | HTML, CSS, Tailwind, TypeScript, React, Next.js, speed |
| [stack-backend.md](heat/references/stack-backend.md) | Node.js, PostgreSQL, Redis, Docker, AWS, CI/CD, monitoring |
| [engineering.md](heat/references/engineering.md) | Architecture, access, security, releases, incidents |
| [writing.md](heat/references/writing.md) | Every kind of web copy, and which format to use when |
| [content-seo.md](heat/references/content-seo.md) | Keywords, technical SEO, audits |
| [growth-commerce.md](heat/references/growth-commerce.md) | Analytics, tests, email, shops, bookings, app stores |
| [ai-features.md](heat/references/ai-features.md) | Chatbots, AI features and agents |
| [laws-and-dates.md](heat/references/laws-and-dates.md) | Laws, deadlines and versions, with links and the date checked |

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
| `.heat learn` and a lesson or link | Claude studies it and adds it to your copy |
| `.heat improve` | Claude looks for lessons in the current conversation |

To update, run `git pull` in the cloned folder and copy `heat` across again. This replaces any lessons you taught your own copy, so save those first.

## Know its limits

- It is guidance, not a guarantee. Check the result, above all for security, accessibility and anything legal.
- Laws and versions were checked on 24 December 2026 and go out of date. Lines marked † still need confirming.
- It has been tried on one full demonstration project, with no comparison against working without it. The guides for Next.js, Tailwind, PostgreSQL, Docker, AWS, mobile apps, shops and AI features have not been tried on a project yet.
- It is not made or endorsed by Anthropic or by the projects listed as sources.

## Help improve it

Open an issue or pull request. A good rule is short, general, gives its reason and links to a source. Please leave out passwords, client details and text copied from elsewhere.

## Credit and licence

The rules are written in our own words. The projects and documentation they draw on are listed at the end of [SKILL.md](heat/SKILL.md). Released under the [MIT licence](LICENSE).
