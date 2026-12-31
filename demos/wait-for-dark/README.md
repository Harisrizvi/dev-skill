# Halvane, wait for dark

**Halvane is a made-up brand.** Nothing here is for sale. The shop runs only inside your browser: orders stay on your own device, payments are a test page, and nothing is sent to anyone. Please type made-up details.

[See it live](https://harisrizvi.github.io/dev-skill/demos/wait-for-dark/)

It was built to show what the [heat](../../heat/SKILL.md) skill can do. The idea: clothes that look ordinary until a light hits them. Fire the camera flash, change the lamp on the velvet jacket, order something, then open the owner's page at the bottom to see the other side of the order.

This folder holds the finished files, made smaller for the web, not the working source. To run it on your own computer, start a small web server in this folder and open the address it gives:

```sh
python3 -m http.server 8000
```

## Licences

The page, its words and its own code are under the repository's [MIT licence](../../LICENSE). These parts are not. They keep their own licences:

| Part | By | Licence |
| --- | --- | --- |
| Photographs, loaded from Unsplash and not kept in this folder | [Amari Shutters](https://unsplash.com/@asnanya), [Lhon Karwan](https://unsplash.com/@lhonkarwanhamasalih), [Allan Lainez](https://unsplash.com/@17allansfilms), [Y.A](https://unsplash.com/@_ya) and [Faheem Ahmed](https://unsplash.com/@faheem_2911) | [Unsplash licence](https://unsplash.com/license). Some are cropped or shown darker |
| Bodoni Moda, Jost (`img/`, reduced to the letters used) | Their project authors | SIL Open Font License, in [licences](licences) |
| PGlite, the database in the browser (`pg/` and part of `c/`) | Electric | Apache 2.0, in [licences](licences) |
| PostgreSQL, inside PGlite | PostgreSQL Global Development Group | PostgreSQL licence, in [licences](licences) |

The people in the photographs have nothing to do with this demo or with a brand called Halvane.

## Not tested yet

A real phone, Safari, Firefox and real payment accounts. It was checked in Chromium at six sizes, by keyboard and with reduced motion.
