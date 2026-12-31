# Back-end, database, hosting and automation tools

Read this when choosing or using Node.js, REST, logins, PostgreSQL, Redis, Git, Linux, Docker, AWS, CI/CD, Terraform or monitoring. The principles (access checks, releases, reliability) are in `engineering.md`; this is how to apply them with each tool. Topics were checked against the roadmap.sh full-stack, back-end, DevOps and AWS roadmaps; the advice comes from official documentation, OWASP and well-regarded repositories (December 2026).

Contents: 1 Choosing · 2 Git and GitHub · 3 npm · 4 Node.js · 5 REST and other APIs · 6 JWT, OAuth and sessions · 7 PostgreSQL · 8 Redis and caching · 9 Live updates and queues · 10 Linux server · 11 Docker · 12 AWS · 13 CI/CD · 14 Terraform and Ansible · 15 Monitoring · 16 Networks, scaling and failure · 17 Other tools by name · 18 Where the roadmap is dated

## 1. Choosing

- Use the language the team knows. TypeScript on Node.js is a good default beside a web front end; Python for data and AI work.
- PostgreSQL unless there is a clear reason not to. It also handles JSON, search, simple queues and vectors well enough for most products. SQLite suits small single-server apps. Add a special database only when PostgreSQL has been measured and falls short.
- **Hosting, simplest first:** static host → managed platform with a managed database → containers on a managed service → own server → Kubernetes. Move down only when a limit is really reached. Kubernetes needs people to run it.
- Small team and one app: one repository, one app, one database, one worker for background jobs.

## 2. Git and GitHub

- Short-lived branch → small pull request → checks pass → review → merge → delete branch. The main branch is protected and always ready to release.
- One purpose per commit. The message says why. Do not mix formatting with behaviour.
- `git revert` for anything already shared; do not rewrite shared history. `git switch`, `git restore`, `git stash` and `git bisect` solve most trouble. Look at `git status` and the diff before every commit.
- `.gitignore` before the first commit: `.env`, `node_modules`, build output. Turn on secret scanning and push protection.
- README: what it is, how to run it, settings needed, how to test and deploy. Add a licence if others may use it.

## 3. npm

- `npm ci` in CI and builds. Exact Node version in `.nvmrc` and `engines`.
- Before adding a package: is it needed, maintained, small, suitably licensed, and really the intended name? Fewer packages mean fewer risks.
- Read what `npm audit` says and judge whether the flaw is reachable. Never run `npm audit fix --force` blindly.
- Publish packages from CI with trusted publishing rather than a long-lived token.

## 4. Node.js

- Express is familiar, Fastify is faster with built-in validation, Hono suits edge platforms, NestJS suits big teams wanting structure. Any works; follow the project.
- Use an active LTS version. Check settings with a schema at start-up and stop with a clear message if one is missing.
- Never block the event loop: no heavy loops, large synchronous file work or huge JSON in a request. Use a worker thread or a job queue.
- Stream large files. Set limits on body size, time and connections.
- One central error handler. On SIGTERM stop taking requests, finish current ones, close the database, then exit.

## 5. REST and other APIs

- Addresses are plural nouns (`/orders/42/items`); the method is the verb. GET never changes anything. PUT and DELETE can be repeated safely; POST needs an idempotency key where repeats would hurt.
- `200` read, `201` created with its address, `204` nothing to return, `400` malformed, `401` not signed in, `403` not allowed (or `404` to hide that it exists), `409` conflict, `422` failed validation, `429` too many, `500` our fault.
- Describe it in OpenAPI, and generate types and docs from that so they cannot drift apart.
- **CORS** decides which other websites' scripts may read a response in a browser. It is not login and does not protect an API. List exact origins; with cookies `*` is not allowed. Never echo back any origin that asks.
- **GraphQL** when many different clients need different shapes; then limit depth and cost, batch lookups and check permission per field. **gRPC** between internal services. **tRPC** when one TypeScript team owns both ends. Otherwise REST.

## 6. JWT, OAuth and sessions

- **For a normal website, use server sessions in a secure cookie.** They can be ended at once. OWASP also prefers them over JWT unless there is a specific need.
- **JWT** suits short-lived access between services or for mobile and outside clients. It is normally *signed, not encrypted*: anyone holding it can read it, so put nothing private in it.
  - Fix the accepted algorithm in code; check signature, issuer, audience and expiry. Use an asymmetric key when several services verify.
  - Minutes, not days. Pair with refresh tokens that change on every use, and end the whole session if an old one is reused.
  - Changed roles do not reach a token until it expires, so check important permissions in the database.
- **OAuth 2 / OpenID Connect** ("Sign in with…"): authorization code flow with PKCE (`S256`), exact redirect addresses, and `state` or `nonce` checked. The implicit and password flows are obsolete. OAuth gives access; OpenID Connect says who the person is.
- Identify people by the provider's user ID, not email. Link accounts only when the email is verified.
- Companies may ask for SAML or OIDC single sign-on. Buy it rather than writing it.

## 7. PostgreSQL

**Design**
- Start normalised. Let the database enforce truth: foreign keys, `not null`, `unique`, `check`.
- `timestamptz` for moments, `text` rather than `varchar(n)` without a real limit, `numeric` or whole cents for money, `snake_case` names. IDs: `bigint` identity, or UUIDv7 when they must be made elsewhere.
- For time ranges use `>= start and < end`, not `between`. Use `not exists`, not `not in`, because one null breaks it.

**Speed**
- Find slow queries with `pg_stat_statements`, then read `explain (analyze, buffers)` on realistic data. Do not guess.
- Index what is filtered, joined and sorted. **Foreign keys are not indexed automatically.** In a multi-column index put columns tested for equality first, then the range or sort. Every index slows writing, so remove unused ones.
- **N+1:** one query for a list, then one more per row. Join or fetch in a batch. Log query counts in development, since ORMs hide this.
- For long lists page by the last seen value (`where (created_at, id) < (…) order by … limit 20`), because large offsets get slower.
- Use a connection pool. Serverless functions need an external pooler or they exhaust connections.

**Safety**
- Changes that belong together go in one transaction. Keep it short and never call an outside service inside it.
- Default isolation does not stop two people overwriting each other. Update in one statement (`set stock = stock - 1 where stock > 0`), lock with `select … for update`, or use a version column. At stricter levels be ready to retry.
- On a busy table: `create index concurrently`, set a `lock_timeout`, and add constraints as `not valid` before validating. Even a quick `alter table` that has to wait makes everyone behind it wait, which is why the timeout matters.
- A failed `create index concurrently` leaves an invalid index behind. Drop it, then try again.
- Adding a column with a fixed default is quick, and so is `now()`. A default worked out per row (`gen_random_uuid()`, `clock_timestamp()`), an identity column or a stored generated column rewrites the whole table: add it empty and fill it in batches.
- **Big tables, one step per release or transaction:** unique rule: build the index `concurrently`, then attach it with `add constraint … unique using index`. Not null: add `check (x is not null) not valid`, validate, `set not null`, drop the check. Filling old rows: small batches with pauses, outside the migration's transaction.
- **Avoid a `deleted_at` column by default.** Every query must remember it, and foreign keys no longer protect you. Move deleted rows to an archive table instead, unless people really need undo. Personal data must truly go.
- `unique` allows many nulls. Use `unique nulls not distinct` if only one is allowed.
- The app's database user is not the owner and cannot drop tables. Never expose the database to the internet.

**ORMs:** Prisma or Drizzle save time and give types. Read the SQL they produce, review generated migrations, and write plain SQL for reports.

**Meaning search (pgvector)**
- Without an index the search is exact, and often fast enough. Measure before adding one. Then HNSW first.
- **It can quietly return too few rows.** An HNSW index looks at 40 candidates by default (`hnsw.ef_search`), and `where` filters apply afterwards. Raise it, or turn on `hnsw.iterative_scan`. Compare with an exact search to see what is missed.
- The same model must make the stored and the searched vectors. Changing model means remaking them all. An index holds up to 2,000 dimensions as `vector`, 4,000 as `halfvec`.
- Names, codes and short words need keyword search as well. Join the two lists by rank (reciprocal rank fusion), not by adding unlike scores.

## 8. Redis and caching

- First fix the query or add an index. Then cache, in this order: browser and CDN, then application.
- **HTTP headers:** files with a hash in the name `public, max-age=31536000, immutable`; HTML `no-cache` (stored, but checked each time); personal pages `private` or `no-store`. `no-cache` does not mean "do not store".
- **Redis** suits caching, sessions, rate limits, short locks and simple queues. It is not the main record of anything important unless saving to disk is set up and tested.
- Every cache key has an expiry, slightly randomised so they do not all end together. Set a memory limit and a policy: `allkeys-lru` for a cache, `noeviction` for queues and sessions.
- Put the tenant or user in the key for private data. Decide how each entry is cleared before adding it. The site must still work, slowly, with the cache off.
- Password, TLS and private network only. Since version 8 Redis is licensed under AGPL or two source-available licences; Valkey is the BSD-licensed fork.

## 9. Live updates and queues

- Asking again every 30 seconds is fine for much. **Server-sent events** for one-way updates (status, AI text): simple and reconnects itself, but needs HTTP/2 or browsers allow only about six per site. **WebSockets** for two-way (chat, shared editing): needs login checks, heartbeats, reconnecting and a shared channel between servers.
- Jobs may run twice, so make them safe to repeat. Limit retries, wait longer each time, and move failures to a place someone looks at.
- A table-based queue in PostgreSQL (tested query in `data-recipes.md`) or BullMQ on Redis is enough for most. Kafka is for very large streams.
- To save data and send a message reliably, write both in one transaction (an "outbox" table) and send from there.

## 10. Linux server

Only if a managed platform will not do. Keep a second connection open while changing SSH or the firewall, so you are not locked out.

- Sign in with SSH keys; turn off password and root login. A normal user with `sudo`.
- Firewall open only for 80, 443 and SSH (limited to known addresses or a VPN). Automatic security updates.
- Run the app as its own user under systemd, with restart on failure. Nginx or Caddy in front for HTTPS; Caddy renews certificates by itself.
- Rotate logs, watch disk space, set the clock to UTC, back up off the machine.
- Useful: `journalctl -u app -f`, `systemctl status app`, `ss -tlnp`, `df -h`, `free -h`, `curl -I`, `dig`.

## 11. Docker

```dockerfile
FROM node:26-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:26-slim
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build --chown=node:node /app/package.json ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

- Separate build and final stages; copy the package files first so installs are cached; `.dockerignore` includes `.git`, `.env` and `node_modules`.
- Small official base image, pinned (by digest for strict builds), rebuilt often for security fixes. Scan it in CI.
- Not root. No secrets in the image or build arguments; use build secrets and runtime settings. Never mount the Docker socket into a container.
- **Published ports can bypass a UFW firewall.** Bind databases to `127.0.0.1` or do not publish them.
- Set memory limits, a health check and log rotation. Data lives in volumes that are backed up, never in the container.
- Compose is good for development and small single servers. Do not mount source code in production.

## 12. AWS

- **First day:** MFA on the root user, then stop using it; a budget alert; people sign in through IAM Identity Center; no long-lived access keys. New accounts get time-limited credits, not the old 12-month free tier, so check current terms.
- Apps get a *role* with only the permissions needed. Never put keys on a server or in code.

| Service | Use it for | Watch out for |
| --- | --- | --- |
| EC2 | A virtual server you maintain | Updates and backups are yours. Use Session Manager instead of open SSH |
| RDS | Managed PostgreSQL | Private network, automatic backups, tested restore |
| S3 | Files and static sites | Keep Block Public Access on; serve through CloudFront; short-lived signed links for uploads and private files |
| VPC | Private network | Only the load balancer is public. NAT gateways cost money even when idle |
| Route 53 | DNS | Export records before changes |
| SES | Sending email | Starts in a sandbox; needs SPF, DKIM, DMARC, and bounce handling |
| Lambda | Short, uneven work | Time limits, cold starts, database connections |
| ECS Fargate | Containers without servers | Often a better step than Kubernetes |

- For a small project a simpler platform is usually cheaper once your time is counted. Data leaving the cloud, NAT and idle resources cause most surprise bills.

## 13. CI/CD with GitHub Actions

- On a pull request: install, lint, type check, test, build. On merge: build once, deploy to staging, check, then deploy the same build to production.
- `permissions: contents: read` at the top, more only for the job that needs it.
- **Sign in to the cloud with OIDC** for short-lived access instead of stored keys. Limit it to the exact repository and branch or environment.
- Lock third-party actions with GitHub's workflow lockfile, or pin to a full commit SHA. A tag can be moved.
- Titles, branch names and comments are untrusted: pass them through `env`, never straight into a script. Avoid `pull_request_target` with code from outside.
- Production needs an approval, one deployment at a time, a health check and a quick way back.

## 14. Terraform and Ansible

- **Terraform or OpenTofu** creates infrastructure; **Ansible** sets up what is inside servers. With containers on a managed service Ansible is often unnecessary. A single small site may need neither, only written steps.
- Keep state in shared, encrypted, locked storage, never in Git, because it can contain secrets. Separate state for staging and production.
- Read the plan every time. Look for "destroy" and "replace", above all on databases, and protect those from deletion.
- No manual changes in the console afterwards; they get lost or fought over. Pin versions.
- Terraform's licence is no longer open source (BSL). OpenTofu is the open-source fork. For most companies using it internally either is fine.

**If Kubernetes is already in use**
- The liveness check covers only the process. Checking the database there restarts everything when the database is slow, which makes it worse. Use readiness for that, and a startup check for slow starters.
- Set memory and CPU requests and a memory limit. Run at least two copies, spread out, with a disruption budget, and update without going below the needed number.
- Exact image version, never `latest`. Not root, no extra privileges, and no service token mounted unless used.
- See the difference (`kubectl diff`) before applying, and check the context: many accidents are the right command on the wrong cluster.

## 15. Monitoring

- **Start with:** an outside uptime check, error tracking, structured logs and alerts on disk, memory and failed backups. A managed service is quickest.
- **One summary line per request**, written at the end: route, status, user ID, time taken, database time, request ID, release. It answers most questions during an incident. No emails, tokens or typed content.
- Next: request rate, errors, slowness (95th percentile, not the average) and queue length. OpenTelemetry keeps you free to change supplier. Prometheus with Grafana if you can look after it.
- Tracing (following one request through several services) pays off once there are several services. Pass the request ID along, keep all errors and a sample of the rest, and leave personal data out.
- `/health` says the process is alive. A separate readiness check covers the database. If the alive check fails whenever the database does, every server restarts at once.
- Monit and pm2 restart things on one server. They do not tell you whether customers can check out.

## 16. Networks, scaling and failure

- **What happens on a visit:** DNS turns the name into an address, TLS secures the connection, HTTP asks for the page. When a site is down, check in that order.
- **DNS:** `A`/`AAAA` point to addresses, `CNAME` to another name, `MX` is mail, `TXT` holds proofs such as SPF and DKIM. Lower the TTL a day or more before moving.
- **AWS network:** load balancer in public subnets; app and database in private ones. Security groups allow the app from the load balancer and the database from the app, nothing wider. Use two availability zones for anything that matters.
- **Scaling order:** fix the slow query → cache → bigger machine → more copies behind a load balancer → read replicas → splitting data. Replicas lag, so read your own recent writes from the main database. Auto scaling needs a maximum, or a fault becomes a bill.
- **When a supplier fails:** time limit, a few retries with growing random waits, then stop calling for a while (circuit breaker) and show a reduced page. When overloaded, refuse early with `429` or `503` instead of slowing for everyone.
- **Consistency:** money, stock and bookings need a transaction in one database. Counters and feeds can be slightly behind.
- Microservices solve a problem of many teams. For one team they add network failures and harder testing.

## 17. Other tools by name

Do not switch a working project to any of these for fashion.

| Need | Common choices | Rule of thumb |
| --- | --- | --- |
| Relational database | PostgreSQL, MySQL, MariaDB, SQL Server | Keep what the client has. New: PostgreSQL |
| Document or key-value | MongoDB, DynamoDB, Firebase | Only when access patterns are known and simple. Design around the queries, not like SQL tables. MongoDB: keep together what is read together, but link lists that can grow without end (a document holds 16 MiB at most), and turn on schema validation |
| Search | PostgreSQL search, then Elasticsearch, OpenSearch, Meilisearch or Typesense | Move when ranking or typo handling falls short |
| Analytics over huge tables | ClickHouse, BigQuery | Keep reports off the live database |
| Queues | PostgreSQL table, BullMQ, SQS, RabbitMQ, Kafka | In that rough order of effort |
| Simple hosting | Vercel, Netlify, Cloudflare, Render, Railway | Check commercial-use terms, limits and price at higher traffic. Cloudflare and Supabase: `cloudflare-supabase.md` |
| CI | GitHub Actions, GitLab CI, Jenkins | Use the one beside the code. Jenkins must be maintained |
| Secrets | The platform's own store, AWS Secrets Manager, Vault, SOPS | Platform store first |
| Kubernetes deployment | Helm, Argo CD, Flux | Only if Kubernetes is already justified |
| Watching | CloudWatch, Datadog, New Relic, Grafana with Prometheus and Loki | Managed first; watch the cost of logs |

## 18. Where the roadmap is dated or too simple

It is a learning path for beginners, so its order is not a production recipe.

- It describes JWT as encryption and makes it the default login. It is usually only signed; sessions suit most websites better.
- It calls Redis BSD-licensed and Terraform open source. Both changed.
- It suggests running the database on the same EC2 server as the app and copying files over with `rsync`. Good for learning; for clients use a managed database, repeatable builds and a way back.
- It leaves tests optional and has no main step for TypeScript, Docker, backups or accessibility. Treat those as standard.
