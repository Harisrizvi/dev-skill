# Cloudflare and Supabase

Read this when a site or app runs on Cloudflare (Workers, Pages, D1, R2, KV, Turnstile) or uses Supabase. General rules for APIs, PostgreSQL and releases are in `engineering.md` and `stack-backend.md`. Limits and prices change, so check the official page before relying on a number. Both sites give any docs page as plain text: add `.md` for Supabase, `/index.md` for Cloudflare.

Contents: 1 Before touching a live project · 2 Cloudflare: pages and files · 3 Cloudflare: Worker code · 4 D1 · 5 Turnstile and R2 · 6 Supabase: who can read what · 7 Supabase: keys and login · 8 Supabase: changes and launch · 9 Checks · 10 Sources

## 1. Before touching a live project

- **Know which database a command will hit.** Cloudflare's newer `cf d1` commands act on the live database unless given `--local`. A Wrangler binding with `"remote": true` makes local development write to live data. Read the config first, name the target to the user, and get a yes before changing live data.
- **Previews are not automatically safe.** A preview bound to the live D1, KV or R2 reads and writes live data. Give previews their own resources. Preview addresses are public by default: protect private ones with Cloudflare Access.
- Check whether pushing a branch deploys it, and whether the deploy command also runs migrations.

## 2. Cloudflare: pages and files

- New work: Workers with static assets. Cloudflare builds new features there. Pages still works, so do not move a healthy site for fashion.
- Set `not_found_handling` on purpose. `404-page` for content sites. `single-page-application` answers **every** unknown address with the home page and `200`, so search engines see missing pages as real (soft 404s). Use it only for true apps.
- In single-page mode, opening an `/api/…` address in the browser returns HTML even though `fetch` works, which breaks sign-in callbacks. Add those paths to `run_worker_first`.
- `_headers` covers static files only. Responses made by Worker code must set their own security headers.
- Files with a hash in the name: `max-age=31556952, immutable`. Two matching `_headers` rules join their `Cache-Control` values into a contradiction; remove the first with `! Cache-Control`, then set it again.
- Keep the previous release's hashed files for a while. Someone with an old page open will still ask for them.
- Static files ignore `Range` requests, so Safari may not play video. Serve video from R2 or a video service.
- Test addresses on your own domain need `noindex` or Access.

## 3. Cloudflare: Worker code

- `wrangler types` generates `Env`; never write it by hand. Set `compatibility_date` to today on new projects, and move it forward on old ones only with tests.
- **No request data in variables outside the handler.** One running copy serves many people, so it leaks between them.
- Every promise is awaited, returned or passed to `ctx.waitUntil()`; otherwise it may be dropped without an error. Call it as `ctx.waitUntil`, never pulled out of `ctx`. Work that must not be lost goes to a Queue or Workflow.
- Memory is 128 MB and shared: stream large bodies. The free plan allows about 10 ms of processing per request; waiting on a database does not count.
- Secrets go in with `wrangler secret put`, never in `vars`. Deploying a `vars` entry with the same name **deletes the secret**. List needed names in `secrets.required` so a missing one stops the deploy. Ignore `.dev.vars*` and `.env*` in Git.
- Use bindings, not Cloudflare's public API, to reach D1, R2, KV or another Worker. Outside PostgreSQL: Hyperdrive, and place the Worker near the database.
- Turn on logs **and** traces before launch (separate switches), and write logs as JSON.
- Compare secrets with `crypto.subtle.timingSafeEqual` on hashes of both values.

## 4. D1

- Always `prepare(…).bind(…)`. `batch()` is one transaction: all or nothing. Use it for changes that belong together.
- It bills rows **read**, not rows returned, so a missing index costs money as well as time. Run `explain query plan`: `SCAN` is bad, `SEARCH … USING INDEX` is good. Run `PRAGMA optimize` after adding an index.
- **A write may have been saved even though it timed out.** D1 retries reads by itself, never writes. Give each write a unique key and use `on conflict (key) do nothing` before retrying.
- At most 100 values per query, so split large inserts. Keep big text and files in R2 (2 MB row limit).
- Time Travel can restore any minute of the last 7 days (free) or 30 (paid), but it **overwrites the live database**. Note the current bookmark before a risky migration. Keep your own export too.

## 5. Turnstile and R2

- The widget alone protects nothing. The server must send the token to `siteverify`. Tokens last five minutes and are for one use, so reset the widget after a failed form.
- If the check itself fails, refuse politely and keep what was typed.
- R2 is private by default. `r2.dev` is for testing; use your own domain live, and switch `r2.dev` off, or it stays a way around Access. Private files need `Cache-Control: no-store`, or the cache can hand them out later.

## 6. Supabase: who can read what

The browser talks straight to the database, so **these rules are the security**. Two locks, both needed: *grants* say whether a role may touch a table, *row level security (RLS)* says which rows.

```sql
create table public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000)
);
create index on public.notes (user_id);
alter table public.notes enable row level security;
revoke all on public.notes from anon, authenticated;
grant select, insert, update, delete on public.notes to authenticated;

create policy "read own" on public.notes for select to authenticated
  using ((select auth.uid()) = user_id);
create policy "add own" on public.notes for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy "change own" on public.notes for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "delete own" on public.notes for delete to authenticated
  using ((select auth.uid()) = user_id);
```

- Turn RLS on for **every** table the API exposes, in the migration that creates it. Older projects grant everything to everyone automatically, so revoke first.
- One policy per action. Always name the role **and** test ownership: `to authenticated` alone lets every signed-in person see every row. People using anonymous sign-in are `authenticated` too.
- Update needs `using`, `with check` and a select policy. Without the select policy it changes nothing and gives no error.
- RLS works on rows, not columns. If people must not change `role`, `price` or `paid`, grant update on the allowed columns only, or keep those in another table.
- **Holes people miss:** views skip RLS unless made `with (security_invoker = true)`. `security definer` functions skip it, and anyone may call them by default: keep them in a private schema, set `search_path = ''`, check the user inside and revoke `execute`. Storage has its own policies, and a public bucket serves any file to anyone with the address.
- Never decide access from `user_metadata`; people can edit their own. Use `app_metadata` or a table. Role changes there reach a token only when it refreshes.
- Speed: wrap calls as `(select auth.uid())`, index the columns policies use, avoid joins inside policies, and filter in the query as well.

## 7. Supabase: keys and login

- `sb_publishable_…` (older: `anon`) may be in the browser. `sb_secret_…` (older: `service_role`) **ignores RLS**: server only, one per service, never in a `NEXT_PUBLIC_` or `VITE_` variable. Code using it must do its own access checks.
- On the server confirm who is calling with `getClaims()`, which checks the token's signature. `getSession()` trusts a cookie anyone can forge. Use `getUser()` where a sign-out on another device must count at once.
- Edge Functions check the user themselves. New keys are not tokens: send them as `apikey`, not `Bearer`.
- Deleting or banning someone does not end tokens already issued. Keep them short-lived and check important actions in the database.
- Mail scanners open links and use up one-time sign-in links. Link to a page with a button, or send a code.

## 8. Supabase: changes and launch

- Change the database only through migration files, tried locally with `supabase db reset`. Edits in the live dashboard make the two drift apart. `migration repair` edits the history, not the tables.
- Error `42501` means a missing grant or a refused `with check`. Look at grants first. Never "fix" it by turning RLS off or using the secret key.
- **Before launch:** Security and Performance Advisors clean · own email sender (the built-in one is for testing) · email confirmation and CAPTCHA on sign-up · backups that match how much the owner can lose. Free projects can be paused when quiet and have no downloadable backups, so tell the owner.

## 9. Checks

Test access as a visitor, person A and person B, never as the owner or with the secret key, because both skip RLS:

- [ ] Visitor reads nothing private
- [ ] A cannot read, change or delete B's row, **and B's row is unchanged afterwards**. A blocked update gives no error, only no rows. Try it with no filter too: a filtered update can look safe only because reading is blocked
- [ ] A cannot add a row as B, or hand a row to B
- [ ] A cannot raise their own role, price or limit
- [ ] Views, functions and storage give the same answers
- [ ] A made-up address on the live site returns `404`
- [ ] The form refuses a missing, wrong or reused Turnstile token
- [ ] The same write sent twice is saved once

## 10. Sources

Read in the official documentation repositories on 30 December 2026, in our own words. **Cloudflare:** [static assets](https://developers.cloudflare.com/workers/static-assets/), [previews](https://developers.cloudflare.com/workers/previews/), [limits](https://developers.cloudflare.com/workers/platform/limits/), [secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [D1](https://developers.cloudflare.com/d1/best-practices/), [Turnstile](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [R2 public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/), [cloudflare/skills](https://github.com/cloudflare/skills). **Supabase:** [row level security](https://supabase.com/docs/guides/database/postgres/row-level-security), [securing your API](https://supabase.com/docs/guides/api/securing-your-api), [API keys](https://supabase.com/docs/guides/getting-started/api-keys), [going into production](https://supabase.com/docs/guides/deployment/going-into-prod), [supabase/agent-skills](https://github.com/supabase/agent-skills).
