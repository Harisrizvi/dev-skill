# Studio-level design and motion

Read this for any website, landing page or demo where the look matters. `design-quality.md` explains how to avoid a generic look. This guide is about making something people remember.

Contents: 1 The bar · 2 Find the idea · 3 Three directions · 4 Type · 5 Motion · 6 WebGL, 3D and video · 7 Pictures · 8 Small details · 9 Phone · 10 Fast and usable · 11 The art director · 12 Sources

## 1. The bar

It should look as if a very good studio made it. Every site needs:

- **one strong idea from the brand's own story**
- a first screen people could describe to a friend the next day
- type with a voice, not a default font
- motion that tells the story, not motion added to a finished page
- real photos or video. Never stand-ins built from simple shapes
- an answer to every hover, press and key
- a phone version that was designed, not squeezed
- and it is still fast, clear, accessible and calm under reduced motion

Never: flat boxes, plain card grids, toy colours, default fonts, or one of the usual AI looks.

**The owner's rules, from a design they rejected as bland and cartoonish. These win over anything below:**

1. **Real things are sold with real photos or video,** properly licensed. No computer-made products unless they pass for real photos. If no photo site can be reached, ask for access. Never draw them instead.
2. **No illustrated scenery, flat cartoon colours or toy shapes** unless the owner asks: no drawn hills, circle suns, blob buttons or chunky letters.
3. **Aim for cinematic and expensive:** real light, texture and depth, rich controlled colour, refined type, lots of space.
4. **Nothing covers a headline, logo or price,** at any scroll position or width. This also ends the trick of standing a product in front of its own name.
5. **Compare side by side** with the best sites the owner has named and with the last demo they approved. If the new one looks weaker than any of them, reject it.
6. **The colours look professional and the site is complete.** A marketplace with a striking first screen was rejected as "not professional" and "not a complete site". One white or near-white ground, one dark ink, one accent used for buttons. Then the pages people expect: menu, search, list, places, help, about, host, footer, and a home page that answers who, what, how much, how it works and what if it goes wrong.
7. **The owner's opinion beats the maker's score.**

## 2. Find the idea

- List how the thing is made, what it does, where it comes from, what it is called and what it changes. **Look for a verb**: rain, fold, burn, pour, tune. An idea with a verb can move and be touched. An idea that is only a mood cannot.
- **Let the page behave like the product.** A site for a soft chair can have a pointer that sinks and springs back. A perfume that fades can be told in words that evaporate.
- Test it with one sentence: "It is the site where …". If the sentence would suit a competitor, keep looking.
- Use the strongest effect rarely, on the moment that matters most. Bring it back once, with a new meaning.
- If the obvious effect belongs to another subject, drop it, however good it looks.
- One world. Sections are places or moments in it, not separate posters.

## 3. Three directions

For a new site or a big redesign, show **three very different directions** and wait for a choice. They must differ in idea, type, colour, picture **and** in what the visitor does. Three colour versions of one layout count as one direction. A useful split is a **place**, an **object** and **language**.

Each needs a working first screen, two or three more moments and its own phone version: enough to judge the feeling, not a finished site. **For a shop, marketplace or service, build the whole home page and one inner page as well.** People judge those by whether they look like a real business, and a poster cannot show that. Read `design-log.md` first and do not repeat anything in it. Add the new ones after.

## 4. Type

- Choose the typeface from the subject: its signs, labels, scripts, tools, period. Say why in one sentence. If the reason is "clean and modern", choose again.
- Give type a job in the picture: light falls on it, water fills it, the photo leaves room for it. Every letter stays readable.
- Large type can be drawn into the canvas so that light falls on it, but nothing may cover it. Keep the real heading in the page, in the same place and see-through, for screen readers, search and copying.
- Set display type very large and tight, and text plain and readable. Two families at most.
- Load only what is used: one weight, one language, cut down to the needed letters where the licence allows.
- Other scripts are shapes with their own rules. Never break up joined letters, and have a reader check them.
- Digits that roll need the width of each digit, or gaps appear beside the 1.

## 5. Motion

- **Write the beats before opening a tool:** what is seen, what is understood, what changes. One peak, with quiet around it.
- One progress value from 0 to 1 per sequence, so scrolling back undoes everything exactly. One clock for the whole page: with GSAP and Lenis, let `gsap.ticker` drive both.
- **One signature.** Choose a duration and a custom curve that suit the subject, save them once, use them everywhere. A stock ease on everything is a tell.
- Overlap movements so that nothing stops dead. For text that crosses the screen: fast, slow in the middle where it is read, then fast.
- Let speed matter as well as position: a fast scroll can bend, blur or splash, then settle.
- Hold gestures build up and fall back when let go. Say on the button that it is a hold.
- Pin a scene only while something is changing. Leave a stop with nothing arriving, so people can read.
- **Stop the scroll anywhere and look.** Headlines tied directly to scroll freeze half cut. Let the scroll start them and let them run on their own clock.
- **One line at a time.** When headlines take turns in the same place, the old one must be fully gone before the next starts. On a fast scroll, jump to the newest and skip the ones between. Prove it: scroll slowly, fast, and back and forth while a script counts the visible headlines on every frame. The answer must never be two. Test a jump from far above as well: an "on enter" event can fire after the update and switch the first headline back on.
- An animation library may take over the CSS position of what it moves. Shake a wrapper, not the centred element itself, or it jumps out of place.
- Reveals should come from the subject. Fading up in every section is the generic one.
- Reduced motion is its own design: the same story in still frames. It is not a blank page or a missing button.

## 6. WebGL, 3D and video

Use it when the idea needs matter: liquid, light, smoke, cloth, depth. If CSS can do it, use CSS.

- **Real text, links and buttons stay in HTML.** The canvas holds light and matter only.
- A shader over good pictures often beats real-time 3D: two renders of the same view, joined by a simulation, look rich and run on phones.
- Paint or light needs two layers: colour that stays fixed to the world, and texture that moves. Move both and it looks like a filter.
- For a fixed camera, a sequence of rendered frames driven by scroll gives film quality. Load a few frames spread over the whole sequence first, then fill in between. If you make in-between frames by software, rest only on the truly rendered ones.
- **Lighter frame sequences:** send only the true frames, plus one small picture that says how things move between each pair, and let a shader bend one frame into the next. In one test this cut the opening on phones from 4.4 MB to 1.1 MB. Check it by leaving out every second true frame, rebuilding it, and comparing with the real one: it must beat a plain fade.
- **A light the visitor can move over a still picture:** render the scene once as plain colour, once as surface direction and depth, once as daylight. A small shader can then light it from any point, with real shadows, and go from night to sunrise. Three small pictures, no 3D model, and it runs on a phone.
- Two renders of one scene, one shaded and one in full light, joined through a moving shape, let a light travel across the picture for the price of two pictures.
- Simulations: run them small, draw them large. Limit the time step, or a slow frame makes them explode.
- Steps down, never up: resolution first, effects next. A quality change in the middle of a scroll is noticed. Stop drawing when off screen.
- Give the smallest screens their own settings from the first day. Use `highp` and simple noise, because sine-based noise breaks on some phones.
- Compile shaders and upload pictures before they are needed, or the first scroll stutters.
- The first heading and picture are visible before any script runs. Let the entrance move them, not reveal them from nothing (`speed.md`, section 2).
- Always have an answer for: no WebGL, a lost context, a slow connection. When graphics come back after being lost, anything you drew yourself (a simulation, an environment) is empty and must be made again.
- Real models the visitor can turn or change: `webgl-3d.md`.

## 7. Pictures

- Ask the owner for photos and video first. Say exactly which: subject, angle, light, shape, room for text.
- Otherwise use properly licensed ones and keep the licence, the author and the link. "Found online" is not a licence. If a library blocks automated access, do not work around it: ask. Check photo access before designing: the big libraries need a free key for searching, and open collections such as Wikimedia limit how fast you may load. Openly licensed is not the same as good enough: holiday and blog photos never look expensive.
- 3D renders are only for a product that does not exist yet, and only when they pass for real photos beside a real one. Say on the page that they are renders. Spend the time on material and light: small dents, uneven roughness, one strong low light, something out of focus.
- Read the licence on the photo's own page, not in a search list. CC BY needs the author, the licence and a note of changes. CC BY-SA also asks you to share your edited version under the same licence, so ask before using it for a client.
- Bright flat shapes in a render, such as a flame, look like paper. Give them a coloured edge, a pale centre and a soft glow.
- **Look for a series, not single pictures.** Several photos of the same clothes and person by one photographer look like a campaign; the best single photos from ten people look like a mood board. Choose the series first and let it suggest the idea, the colours and the words.
- **One piece in several real lights** (the same shoot under a street lamp, a sign, brake lights) is a strong control for a product page: the visitor changes the lamp, not a filter. Use only photos that exist; do not recolour one photo and call it another light.
- Photo beside empty page: take the photo's own edge colours, from top to bottom, carry them on as the page background and fade the photo's edge into it. The words then stand in the photo's own air.
- Unsplash: search with a free access key, load each picture from the address the service gives, credit the photographer and Unsplash with links, and report each photo you use to its download address. A licence for the photo is not permission from the people, brands or places in it: ask before a real shop suggests they endorse it.
- Text over photos: the automatic accessibility checker skips it. Photograph the page with the words hidden and measure against the real pixels, in every state and width.
- Grade everything to one palette so that photos, renders and page colours feel like one place.
- Never fake people, places, reviews or results.

## 8. Small details

- Every control answers on hover, focus, press and release, in the same material as the idea.
- Button words say what happens, and change while it happens.
- Give curious people one or two things to find. Nothing important may be hidden there.
- Sound is off until asked for.
- **In a shop, the best moment and the choosing are the same thing.** Pressing the fruit, packing the crate or picking from the tree puts it in the basket. A beautiful opening followed by an ordinary product grid is two sites.
- **No weak section.** After the opening, put a screenshot of every section side by side. If one looks like it came from a plainer site, it is not finished. Give each section its own trick, but take every trick from the same material, such as one light seen at different hours.
- Look at the joins: the end of a pinned scene, the menu over changing colours, the last line of text, the footer.

## 9. Phone

- Start from an empty upright screen. What does the idea look like held in one hand? A new crop, new line breaks, the control near the thumb.
- Render or shoot pictures again for the upright shape instead of cutting the middle out of a wide one.
- A wide word can break into two rows and stay huge. Stretching each letter across the screen makes it unreadable.
- Open every label and pop-up on the narrowest screen. They are the first things to run off the edge.
- Hover does not exist: give each hover idea a tap or a scroll version.
- Do not send phone visitors away with "open this on a computer".

## 10. Fast and usable

- The first words and a first picture appear before any heavy file. A tiny blurred copy holds the place.
- Set a limit before starting. A good one for a rich page: under 1 MB before the first screen is complete, and the rest loaded in order of need. Pictures below the first screen often sneak into that first load through CSS backgrounds, so check the network list.
- Scroll scenes need a way past them, a keyboard path, and real headings in order.
- A canvas needs a text alternative that says what it shows. Moving decoration is hidden from screen readers.
- Text over moving pictures: measure contrast at the worst moment, not the best.

## 11. The art director

Before anyone sees the work, take screenshots of every moment on desktop and phone, and score each from 1 to 10 like a strict art director who did not make it:

| Score | Question |
| --- | --- |
| Idea | Could only this brand have it? Can you say it in a sentence? |
| Typography | Would you know the site from its type alone? |
| Motion | Does it tell the story? Would removing it lose meaning? |
| Detail | Do the joins, states and edges hold up at full size? |
| Phone | Would it win on its own, without the desktop version? |

- **Anything under 9: fix it or start again.** Three fixes to the same weak idea means the idea is the problem.
- Beside each score, write what was seen that earned it. A number alone is worth nothing.
- Put screenshots beside the owner's named sites and the last approved demo, at the same size. Weaker than any of them means rejected, whatever the numbers say.
- Show the scores, what was rejected and what is still untested. The maker's own score is a filter, not proof. The owner decides.

## 12. Sources

Read on 30 December 2026. How much was read is in `sources.md`. Written in our own words, no code or artwork copied.

Studios on their own work, on Codrops: a luxury chair maker (Noho), Bonhomme, Emotion Agency, Telha Clarke, Trionn, The Spark, What the Rain Saw, and kinetic type with GSAP. Seen in a browser: [Oryzo](https://oryzo.ai), [Lusion](https://lusion.co) (first screen only), and the winners lists of [CSS Design Awards](https://www.cssdesignawards.com). Sections 6, 9 and 10 also come from building and testing three directions of our own.
