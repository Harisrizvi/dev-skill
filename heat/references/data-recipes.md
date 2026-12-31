# Orders, jobs and backups that survive trouble

Read this when building anything where a repeat, a crash or two people at once costs money or data: orders, payments, bookings, coupons, sending jobs, migrations, backups. The rules are in `stack-backend.md` and `engineering.md`; these are the exact steps. Each was run on a real PostgreSQL 16 with crashes and crowds. Read 31 December 2026.

Contents: 1 One order, however often it is sent · 2 Limits · 3 Several rows · 4 Jobs · 5 Telling other systems · 6 Changing a live table · 7 Backups · 8 Connections · 9 Checks · 10 Sources

## 1. One order, however often it is sent

Looking for the key first and saving it afterwards does not work: twenty presses at once made twenty orders and twenty charges. **The database must decide who was first.**

If everything happens in your own database, one transaction with a unique key is enough. With a payment company in the middle:

1. **Transaction A.** `insert into keys (user_id, key, body) … on conflict do nothing`, then `select … for update` on that key. Same key, other contents: refuse (422). Reply already saved: return it. Order already made for this key: use that one. Otherwise take stock and make the order as *awaiting payment*. Commit.
2. **Call the payment company outside any transaction, with your order number as *its* idempotency key.** If your server dies here, the retry gets the same charge back, not a second one. If the company has no such key, ask it what happened to the order before charging again.
3. **Transaction B.** Save the charge, mark it paid, save the reply. Commit.

- The key comes from the browser, made once when the checkout opens, not at each press. Store it per user. Delete keys after a day or more.
- `awaiting payment` for too long: a regular job asks the company, then finishes or releases the stock. No reply does not mean no charge.

## 2. Limits

"One use each", "two tickets a person", "one booking per slot": counting and then inserting lets a crowd through, because each sees the count from before the others. Ten at once used a single coupon ten times.

| Limit | Let the database hold it |
| --- | --- |
| One | `unique (customer, code)` and treat the error as "already used" |
| No overlap (rooms, tables) | `exclude using gist` on the room and time range |
| Up to a number | One row with a counter: `update … set used = used + 1 where used < allowed` |
| Anything harder | `select … for update` on the parent row (the customer, the event) first, then count |

## 3. Several rows

Two baskets with the same two items in a different order wait for each other, and PostgreSQL cancels one. On a busy pair of products this cost 185 of 200 orders. **Always take rows in the same order: sort the basket by product number before touching stock.** Still try again, two or three times, on errors `40P01` and `40001`, from the start of the transaction.

## 4. Jobs

A table does for most sites. The job is saved in the same transaction as the order, so there is never one without the other.

```sql
update jobs set tries = tries + 1, run_at = now() + interval '5 minutes'  -- the loan
where id = (select id from jobs where not done and not dead and run_at <= now()
            order by run_at, id for update skip locked limit 1)
returning *;
```

- **The loan matters.** Marking a job "taken" loses it for ever if the worker dies. Here it simply comes back. Make the loan longer than the longest job.
- It can therefore run twice. Give the outside service a key, or record what was done.
- On failure: save the reason, wait longer each time, and after about five tries set `dead`. Someone must see the dead ones.
- Index only the waiting ones. Long transactions anywhere in the database slow the queue, so run reports elsewhere or keep them short.

## 5. Telling other systems

Do not call a mail, stock or payment service inside a transaction: it cannot be undone, and it holds locks while you wait. Save "tell them" as a job (section 4). Every outside call has a timeout, and the total of all tries fits inside the time the visitor will wait.

## 6. Changing a live table

- `set lock_timeout = '2s'` (less on a busy site) and **try again after a pause, some thirty times**. Without it, one long report makes a harmless `alter table` block every visitor behind it.
- The rest is in `stack-backend.md`: one step at a time, and code that works with both the old and the new table.

## 7. Backups

- **`pg_dump` leaves out logins and their rights.** Our restore looked fine and the app could not sign in. Also run `pg_dumpall --roles-only`. That file holds password hashes, so keep it as safe as a secret. Managed hosts often do not allow it: keep a script that makes the roles.
- Restore into `template0`, stop at the first error (`pg_restore --exit-on-error`, or `psql -X -v ON_ERROR_STOP=1`), then run `analyze`, or the site will be slow for hours.
- **A restore passes when the app signs in and shows yesterday's last order**, not when the command ends. Write down how long it took.
- A nightly copy loses up to a day of orders. A shop wants point-in-time recovery as well. Uploaded files need their own backup.

## 8. Connections

- Connections = servers × pool size, and it must stay under the database's limit with room for you to get in.
- A pooler in *transaction* mode forgets anything set on the connection. Use `set local`, and transaction-level locks (`pg_advisory_xact_lock`).
- Set `statement_timeout` and `idle_in_transaction_session_timeout` for the app's user, so one forgotten transaction cannot hold up the shop.

## 9. Checks

- [ ] The same order twenty times at once: one order, one charge
- [ ] Server killed just after charging, then a retry: one charge
- [ ] Baskets in opposite order, forty at once: none lost
- [ ] Each limit, ten at once
- [ ] Worker killed holding a job: the job is still done
- [ ] Restored to an empty server and signed in as the app

A test with one visitor proves none of these. Fire the requests together (`Promise.all`) at a real copy of the database, not a stand-in.

## 10. Sources

In our own words. PostgreSQL: [isolation and locks](https://www.postgresql.org/docs/current/mvcc.html), [backup](https://www.postgresql.org/docs/current/backup-dump.html), [`alter table`](https://www.postgresql.org/docs/current/sql-altertable.html). Brandur Leach: [idempotency keys](https://brandur.org/idempotency-keys), [queues in PostgreSQL](https://brandur.org/postgres-queues). [Strong Migrations](https://github.com/ankane/strong_migrations).
