{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width:760px),(max-aspect-ratio:3/4)').matches;
const K = phone ? 'm' : 'd', clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t, ease = x => x * x * (3 - 2 * x);
const span = (x, a, b) => clamp((x - a) / (b - a));
gsap.registerPlugin(ScrollTrigger);
let lenis;
if (!reduce) { lenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
const scroll = (y, dur) => { if (lenis) lenis.scrollTo(y, dur ? { duration: dur, easing: x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2, force: true } : { immediate: true, force: true }); else scrollTo(0, y); };

// the star of the screen, as a clip path that can grow from any point
const starPath = (x, y, r) => Array.from({ length: 16 }, (_, i) => { const a = Math.PI / 8 * i, k = i % 2 ? 1 / Math.cos(Math.PI / 8) : 1.4142; return `${(x + r * k * Math.cos(a)).toFixed(1)}px ${(y + r * k * Math.sin(a)).toFixed(1)}px`; }).join(',');

/* One line at a time. The old line is fully gone before the next one is allowed to appear,
   and a fast scroll skips the lines in between. */
function Voice(box) {
  const items = [...box.children]; let on = 0, want = 0, phase = 'in', tw;
  const enter = d => {
    on = want; const el = items[on]; if (!el) { phase = 'in'; return; }
    phase = 'in'; gsap.set(el, { visibility: 'visible', opacity: 1, x: 0 });
    if (!reduce) tw = gsap.fromTo(el.children, { x: -44 * d, opacity: 0 }, { x: 0, opacity: 1, duration: .7, stagger: .06, ease: 'expo.out' });
  };
  return i => {
    if (i === want) return; const d = i > want ? 1 : -1; want = i;
    if (phase === 'out') return;
    const el = items[on]; tw?.kill();
    if (!el || reduce) { if (el) el.style.visibility = 'hidden'; return enter(d); }
    phase = 'out';
    tw = gsap.to(el, { opacity: 0, x: 34 * d, duration: .2, ease: 'power2.in', onComplete() { gsap.set(el, { visibility: 'hidden', x: 0 }); enter(d); } });
  };
}
const scene = (id, fn, ahead = '120% 0px') => { // tells a scene where it is, only while it can be seen
  const s = { p: 0, near: false, seen: false };
  s.st = ScrollTrigger.create({ trigger: id, start: 'top top', end: 'bottom bottom', onUpdate: t => { s.p = t.progress; fn(s.p); }, onRefresh: t => { s.p = t.progress; s.near && fn(s.p); } });
  new IntersectionObserver(e => { s.seen = e[0].isIntersecting; if (s.seen) fn(s.p); }).observe($(id));
  s.when = new Promise(r => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { s.near = true; o.disconnect(); r(); } }, { rootMargin: ahead }); o.observe($(id)); });
  return s;
};
const lazy = (root, after) => Promise.all($$('[data-src]', root).map(i => { i.src = `${i.dataset.src}-${K}.webp`; i.removeAttribute('data-src'); return i.decode().catch(() => {}); })).then(after);

/* numerals made of light */
const H0 = 370, H1 = 1130, wid = {}, mc = document.createElement('canvas').getContext('2d');
const measure = () => { mc.font = '200px Hed'; for (let d = 0; d < 10; d++) wid[d] = mc.measureText(d).width / 200; }; measure();
const clock = m => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')}`;
function Hour(root) {
  const h = $$('.hour', root); h.forEach(e => e.innerHTML = [0, 1, 'c', 2, 3].map(k => k === 'c' ? '<span class="c">:</span>' : `<span><b>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].join('</b><b>')}</b></span>`).join(''));
  const reels = h.map(e => [...e.querySelectorAll('span:not(.c)')]); let shown = '';
  const set = m => { const s = clock(m).replace(':', '').padStart(4, ' '); if (s === shown) return; shown = s; reels.forEach(r => r.forEach((e, i) => { const c = s[i]; e.style.width = c === ' ' ? '0' : wid[c] + .012 + 'em'; gsap.to(e.children, { yPercent: -100 * (+c || 0), duration: reduce ? 0 : .55, ease: 'back.out(1.5)', overwrite: true }); })); };
  set.again = m => { shown = ''; set(m); }; return set;
}
function Track(root, dip = 1) { // a dotted path with a knob on it
  const t = $('.track', root) || root, path = $('path', t), knob = $('.knob', t); let w = 0, h = 0, at = 0;
  const place = p => { at = p; const y0 = h - 8, c = dip > 0 ? -h * .62 : h * 1.5, y = (1 - p) ** 2 * y0 + 2 * p * (1 - p) * c + p * p * y0; knob.style.left = p * w + 'px'; knob.style.top = y - (dip < 0 ? h * .3 : 0) + 'px'; };
  place.fit = () => { w = t.clientWidth; h = t.clientHeight; const k = dip < 0 ? h * .3 : 0; path.setAttribute('d', `M0 ${h - 8 - k}Q${w / 2} ${(dip > 0 ? -h * .62 : h * 1.5) - k} ${w} ${h - 8 - k}`); place(at); };
  return place;
}

/* 1 the day ------------------------------------------------------------------ */
const N = phone ? 24 : 30, day = $('#day'), dayCv = $('canvas', day), paint = Paint(dayCv, DAY, 2);
const SIZE = phone ? [648, 1404] : [1200, 750], TILE = phone ? [27, 58, 290, 270] : [48, 30, 180, 480]; // tile w, h, atlas h, atlas w
const blobs = [], tex = new Map(); let flowTex, busy = new Set(), dirty = true;
const state = { t: reduce ? 0 : .5, intro: !reduce };
const want = i => { // decode a frame only when the light is about to need it, and forget the ones far away
  if (i < 0 || i >= N || tex.has(i) || busy.has(i) || !blobs[i] || !paint) return; busy.add(i);
  createImageBitmap(blobs[i]).then(b => { tex.set(i, paint.texture(b)); b.close(); busy.delete(i); dirty = true;
    if (tex.size > 11) { const f = state.t * (N - 1); const far = [...tex.keys()].sort((a, c) => Math.abs(c - f) - Math.abs(a - f))[0]; paint.free(tex.get(far)); tex.delete(far); } }, () => busy.delete(i));
};
const box = () => { const [iw, ih] = SIZE, W = dayCv.clientWidth, H = dayCv.clientHeight, s = Math.max(W / iw, H / ih); return [(W - iw * s) * (phone ? .5 : .62), (H - ih * s) * .5, iw * s, ih * s]; };
const tile = s => { const [w, h, ah, aw] = TILE, c = s % 10, r = Math.floor(s / 10); return [c * w / aw, r * h / ah, w / aw, h / ah]; };
const drawDay = () => {
  if (!paint) return; const f = state.t * (N - 1); let i = Math.min(N - 2, Math.floor(f)), t = f - i;
  for (const k of [i, i + 1, i + 2, i - 1, i + 3]) want(k);
  if (!tex.has(i) || !tex.has(i + 1) || !flowTex) { const near = [...tex.keys()].sort((a, b) => Math.abs(a - f) - Math.abs(b - f))[0]; if (near === undefined) return; i = near; t = 0; }
  const d = dayCv.width / dayCv.clientWidth, b = box().map(x => x * d), A = tex.get(i), B = tex.get(i + 1) || A, j = Math.min(i, N - 2);
  paint.draw({ box: b, t, px: [1 / SIZE[0], 1 / SIZE[1]], fa: tile(j * 2), fb: tile(j * 2 + 1) }, { A, B, F: flowTex || A });
  dayCv.style.opacity = 1;
};
const hour = Hour(day), sunAt = Track(day), says = Voice($('.say', day)), sun = $('#sun'), cuts = [0, .15, .42, .72];
const toMin = p => Math.round((H0 + (H1 - H0) * p) / 10) * 10;
const showDay = () => { dirty = true; sunAt(state.t); hour(toMin(state.t)); };
let drag = false, touched = false;
const dayS = scene('#day', p => {
  if (state.intro) return; if (p > .002) more();
  gsap.to(state, { t: p, duration: reduce ? 0 : .45, ease: 'power2.out', overwrite: true, onUpdate: showDay });
  if (!drag) sun.value = p * 1000; sun.setAttribute('aria-valuetext', `${clock(toMin(p))} ${toMin(p) < 720 ? 'am' : 'pm'}`);
  says(cuts.findLastIndex(c => p >= c));
});
gsap.ticker.add(() => { if (dirty && dayS.seen) { dirty = false; drawDay(); } });
const frame = i => fetch(`img/day-${K}-${String(i).padStart(2, '0')}.webp`).then(r => r.blob()).then(b => { blobs[i] = b; dirty = true; }).catch(() => {});
const first = [0, N - 1, 0 | N / 2, 0 | N / 4, 0 | N * 3 / 4].filter((x, i, a) => a.indexOf(x) === i);
const more = async () => { if (touched) return; touched = true; const rest = []; for (let s = 4; s; s >>= 1) for (let i = 0; i < N; i += s) if (!first.includes(i) && !rest.includes(i)) rest.push(i); while (rest.length) await Promise.all(rest.splice(0, 4).map(frame)); };
const go = (p, dur) => { state.intro = false; scroll(dayS.st.start + (dayS.st.end - dayS.st.start) * p, dur); };
sun.addEventListener('pointerdown', () => { drag = true; more(); }); addEventListener('pointerup', () => drag = false); sun.addEventListener('input', () => { more(); go(sun.value / 1000, 0); });
$('#play').onclick = () => { if (dayS.p > .95) go(0, 0); go(1, 11); };
$('#mine').onclick = () => { const n = new Date; go(clamp((n.getHours() * 60 + n.getMinutes() - H0) / (H1 - H0)), 2.6); };
const spots = { stop: phone ? [.488, .395] : [.628, .255], oil: phone ? [.488, .615] : [.628, .62] };
$$('.spot').forEach(s => s.onclick = () => { const o = s.getAttribute('aria-expanded') !== 'true'; $$('.spot').forEach(x => x.setAttribute('aria-expanded', 'false')); s.setAttribute('aria-expanded', o); });
addEventListener('keydown', e => { if (e.key === 'Escape') $$('.spot').forEach(x => x.setAttribute('aria-expanded', 'false')); });
// the numerals stand on the wall: hidden by the stopper, dimmed by the glass
const MASK = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 625" preserveAspectRatio="none"><path fill-rule="evenodd" d="M0 0H1000V625H0ZM627 94L559 158L603 204L588 218V243H512Q502 243 502 254V502Q502 512 514 512H742Q754 510 754 498V254Q754 243 744 243H667V218L650 208L699 158Z"/><path fill-opacity=".5" d="M512 243H744Q754 243 754 254V498Q754 510 742 512H514Q502 512 502 502V254Q502 243 512 243Z"/></svg>')}")`;
const fitDay = () => { paint?.size(); const b = box(); if (!phone) $$('.paint', day).forEach(p => Object.assign(p.style, { maskImage: MASK, webkitMaskImage: MASK, maskSize: `${b[2]}px ${b[3]}px`, webkitMaskSize: `${b[2]}px ${b[3]}px`, maskPosition: `${b[0]}px ${b[1]}px`, webkitMaskPosition: `${b[0]}px ${b[1]}px`, maskRepeat: 'no-repeat', webkitMaskRepeat: 'no-repeat' }));
  $$('.spot').forEach(s => { const p = spots[s.dataset.p]; s.style.left = b[0] + p[0] * b[2] + 'px'; s.style.top = b[1] + p[1] * b[3] + 'px'; }); sunAt.fit(); dirty = true; };

/* 2 what you will smell ------------------------------------------------------- */
const smellCv = $('#smell canvas'), sp = Paint(smellCv, WORDS, 1), WORD = ['Minutes', 'Hours', 'Tomorrow']; let wall, words, natural = [2, 2, 3];
const lean = { x: 0, y: 0 }; if (!phone) addEventListener('pointermove', e => { gsap.to(lean, { x: e.clientX / innerWidth - .5, y: e.clientY / innerHeight - .5, duration: 1.1, ease: 'power3.out', overwrite: true }); });
const cutWords = async () => { // the letters are drawn once and used as holes in the screen
  await document.fonts.load('200px Hed'); const c = document.createElement('canvas'); c.width = 1536; c.height = 768; const x = c.getContext('2d'); x.fillRect(0, 0, 1536, 768); x.fillStyle = '#fff'; x.font = '290px Hed'; x.letterSpacing = '-9px';
  WORD.forEach((w, i) => { const m = x.measureText(w), W = m.width + 24; natural[i] = W / 256 * 1.2; x.save(); x.beginPath(); x.rect(0, i * 256, 1536, 256); x.clip(); x.fillText(w, 12, i * 256 + 224); x.restore(); }); return c; };
const smellSay = Voice($('#smell .say')), bell = (p, a, b) => ease(span(p, a, a + .06)) * (1 - ease(span(p, b - .06, b)));
const beats = [[-.2, .3], [.31, .63], [.64, 1.3]];
const drawSmell = p => {
  const i = p < .305 ? 0 : p < .635 ? 1 : 2; smellSay(i); if (!wall) return;
  const q = span(p, [0, .31, .64][i], [.3, .63, 1][i]), asp = smellCv.width / smellCv.height, lit = bell(p, ...beats[i]);
  let c, s, skew; const W = natural[i], L = lean;
  if (phone) { const h = [.17, .27, .44][i] * mix(.94, 1.06, q), w = asp * .90; s = [w / W, h]; c = [0, [.10, .08, .045][i]]; skew = mix(-.05, .03, q) / 1; }
  else { const w = Math.min(asp, 2.1) * [.36, .60, .90][i] * mix(.95, 1.04, q), h = [.24, .29, .31][i]; s = [w / W, h]; c = [-asp / 2 + w / 2 + asp * .045 + q * .02, .01]; skew = [.12, .32, .55][i] + (q - .5) * .10 + L.x * .3; c[1] += L.y * -.03; }
  sp.draw({ c, s, skew, soft: mix(phone ? .0035 : [.004, .007, .010][i], .05, (1 - lit) ** 2), sunlit: lit, word: [W, i, 0, W / 1.2 * 256 / 1536], st: phone ? [asp * .42, asp * [.44, .58, .80][i]] : [[.34, .46, .66][i], .30], tint: [[1.12, 1.08, .98], [1.22, .98, .70], [1.30, .74, .40]][i], drift: [p, 0], gold: [.05, .42, .62][i] }, { W: wall, T: words });
};
const smellS = scene('#smell', p => { if (smellS.seen) smellDirty = true; }); let smellDirty = false, lx = 0, ly = 0;
gsap.ticker.add(() => { if (!smellS.seen) return; if (Math.abs(lean.x - lx) + Math.abs(lean.y - ly) > .001) { lx = lean.x; ly = lean.y; smellDirty = true; } if (smellDirty) { smellDirty = false; drawSmell(smellS.p); } });
if (sp) smellS.when.then(async () => { const [w, t] = await Promise.all([picture('img/wall.webp'), cutWords()]); wall = sp.texture(w); words = sp.texture(t); sp.size(); smellDirty = true; });
else { $$('#smell h3').forEach(h => h.classList.remove('sr')); smellCv.style.background = 'linear-gradient(rgba(2,36,36,.8),rgba(2,36,36,.8)), url(img/wall.webp) center/cover'; }

/* 3 the story: through the screen --------------------------------------------- */
const story = $('#story'), screenI = $('#screen'), lits = $$('#story .lit'), outs = $$('#story .out img'), storySay = Voice($('.say', story));
const storyS = scene('#story', p => {
  const W = innerWidth, H = story.firstElementChild.clientHeight, S = Math.max(W, H), full = Math.hypot(W, H) / 2, unit = S / 3.9;
  const z = span(p, .06, .30), kMax = full / (unit * .315) * 1.12, k = reduce ? 1 : Math.exp(Math.log(1.02) + (Math.log(kMax) - Math.log(1.02)) * z * z * (1.6 - .6 * z));
  screenI.style.transform = `scale(${k})`; screenI.style.visibility = z >= 1 ? 'hidden' : 'visible'; if (reduce) screenI.style.opacity = p > .16 ? 0 : 1;
  outs[0].style.transform = `scale(${mix(1.28, 1.02, ease(span(p, 0, .5)))})`;
  lits.forEach((l, i) => { const a = .47 + i * .26, q = span(p, a, a + .15), cx = W * [.66, .36][i], cy = H * [.36, .40][i], far = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) * 1.03, r = reduce ? (q > .5 ? far : 0) : far * q * q * (3 - 2 * q); l.style.setProperty('--star', starPath(cx, cy, r)); l.style.visibility = r > 0 ? 'visible' : 'hidden'; outs[i + 1].style.transform = `scale(${mix(1.2, 1.02, ease(span(p, a, a + .3)))})`; });
  storySay(p < .15 ? 0 : p < .27 ? 9 : p < .50 ? 1 : p < .565 ? 9 : p < .755 ? 2 : p < .825 ? 9 : 3);
});
storyS.when.then(() => lazy(story, () => {}));

/* 4 how it is made: one long ledge -------------------------------------------- */
const makeCv = $('#making canvas'), lp = Paint(makeCv, LEDGE, 1.5), at = [1.62, 4.4, 7.75, 10.15, 12.75, 15.35].map(x => x / 17), makeSay = Voice($('#making .say')), steps = $('.steps'), focus = { x: at[0], r: .3 }; let la, lb, makeDirty = false;
steps.innerHTML = $$('#making h3').map(h => `<button aria-label="${h.textContent}"></button>`).join('');
const dots = [...steps.children]; dots.forEach((b, i) => b.onclick = () => scroll(makeS.st.start + (makeS.st.end - makeS.st.start) * (i + .42) / 6, reduce ? 0 : 1.5)); let step = -1;
const drawLedge = () => { if (!lp) { makeCv.style.backgroundPosition = `${clamp((focus.x - .08) / .84) * 100}% 50%`; return; } if (!la) return; const asp = makeCv.width / makeCv.height, view = asp / (17 / (17 * 1500 / 6120)), x = clamp(focus.x - view * (phone ? .5 : mix(.62, .55, step / 5)), 0, 1 - view), fx = (focus.x - x) / view;
  lp.draw({ x, view, at: [fx + lean.x * .10, phone ? .50 : .47 - lean.y * .08], r: (phone ? Math.min(.3, asp * .52) : .34) * focus.r, turn: focus.x * 5.2 + .3, warm: ease(focus.x) * .9 }, { A: la, B: lb }); };
const makeS = scene('#making', p => { const f = p * 6, i = Math.min(5, Math.floor(f)), k = clamp(f - i), move = ease(span(k, .70, 1)); // stay on each thing, then walk to the next
  focus.x = mix(at[i], at[Math.min(5, i + 1)], reduce ? 0 : i === 5 ? 0 : move); focus.r = reduce ? 1 : 1 - .45 * Math.sin(Math.PI * (i === 5 ? 0 : move)); const n = i < 5 && k > .85 ? i + 1 : i;
  if (n !== step) { step = n; dots.forEach((b, j) => j === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); } makeSay(n); makeDirty = true; });
let mx = 0, my = 0; gsap.ticker.add(() => { if (!makeS.seen) return; if (Math.abs(lean.x - mx) + Math.abs(lean.y - my) > .001) { mx = lean.x; my = lean.y; makeDirty = true; } if (makeDirty) { makeDirty = false; drawLedge(); } });
if (lp) makeS.when.then(async () => { const [a, b] = await Promise.all([picture(`img/ledge-screen-${K}.webp`), picture(`img/ledge-sun-${K}.webp`)]); la = lp.texture(a); lb = lp.texture(b); lp.size(); makeDirty = true; });
else makeS.when.then(() => { makeCv.style.background = `url(img/ledge-screen-${K}.webp) 0 50%/auto 100%`; makeDirty = true; });

/* 5 reserve, after dark ------------------------------------------------------- */
const res = $('#reserve'), night = Hour(res), moonAt = Track(res), moon = $('#moon'), lamp = $('#lamp'), form = $('#form'), kept = $('.kept'), glow = $$('.paint', res); let burning = true, resSeen = false;
const moonMin = () => H0 + moon.value * 10, part = m => m < 720 ? 'in the morning' : m < 1020 ? 'in the afternoon' : 'in the evening';
const setMoon = () => { night(moonMin()); moonAt(moon.value / 76); moon.setAttribute('aria-valuetext', `${clock(moonMin())} ${part(moonMin())}`); }; moon.oninput = setMoon;
new IntersectionObserver(e => resSeen = e[0].isIntersecting).observe(res);
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); lazy(res, () => {}); readyBase(); } }, { rootMargin: '120% 0px' }).observe(res);
gsap.ticker.add(t => { if (!resSeen || !burning || reduce) return; const f = .93 + .045 * Math.sin(t * 7.3) * Math.sin(t * 2.1) + .03 * Math.sin(t * 13.7 + Math.sin(t * 3)); lamp.style.opacity = f; glow[0].style.opacity = f; });
const smoke = $('#smoke'), sx = smoke.getContext('2d');
const puff = () => { if (reduce) return; const W = smoke.width = smoke.clientWidth, H = smoke.height = smoke.clientHeight, s = Math.max(W, H), nx = (W - s) * .44 + s * .264, ny = (H - s) * (phone ? .5 : .46) + s * .575, o = { t: 0 };
  gsap.to(o, { t: 1, duration: 4.2, ease: 'none', onUpdate() { sx.clearRect(0, 0, W, H); sx.filter = 'blur(4px)'; for (let i = 0; i < 80; i++) { const a = o.t * 1.6 - i * .0075; if (a <= 0) continue; const y = a * s * .42, w = Math.sin(a * 9 + i * .05) * a * s * .045 + Math.sin(a * 21) * a * 5; sx.globalAlpha = clamp(.34 * (1 - a) * (1 - o.t * o.t)); sx.fillStyle = '#bcd0d6'; sx.beginPath(); sx.arc(nx + w, ny - y, 2.5 + a * 17, 0, 7); sx.fill(); } }, onComplete: () => sx.clearRect(0, 0, W, H) }); };
form.onsubmit = e => { e.preventDefault(); burning = false; const m = moonMin(), n = +form.elements.n.value; $('h2', kept).textContent = `${clock(m)} ${part(m)} is yours${n > 1 ? `, on ${n} bottles` : ''}.`; puff();
  const T = reduce ? 0 : 1; gsap.to([lamp, ...glow], { opacity: i => i === 2 ? .45 : 0, duration: .5 * T, overwrite: true }); gsap.to(form, { autoAlpha: 0, duration: .3 * T, onComplete() { form.hidden = true; kept.hidden = false; gsap.fromTo(kept, { opacity: 0 }, { opacity: 1, duration: 1 * T, delay: .7 * T }); kept.focus({ preventScroll: true }); } }); };
$('#relight').onclick = () => { kept.hidden = true; form.hidden = false; gsap.set(form, { visibility: 'visible' }); gsap.to(form, { opacity: 1, duration: .5, overwrite: true }); gsap.to(lamp, { opacity: 1, duration: .7, ease: 'elastic.out(1,.5)', overwrite: true, onComplete: () => burning = true }); gsap.to(glow, { opacity: i => i ? .2 : 1, duration: .7, overwrite: true }); moon.focus({ preventScroll: true }); };

/* the perfume page ------------------------------------------------------------ */
const per = $('#perfume'), home = $('#home'), turnBox = $('.turn'), tc = $('canvas', per), t2 = tc.getContext('2d'), twist = $('#twist'), twAt = Track($('.twist'), -1), TN = phone ? 18 : 36, DEG = 180 / TN, spin = { a: 180, v: 0 }; let base, turns = [], turnOn = false, grab = null, perDirty = true;
twist.step = DEG;
const readyBase = () => base0 ||= picture(`img/noon-${K}.webp`).then(b => { base = b; perDirty = true; }).catch(() => {}); let base0;
const loadTurn = async () => { if (turnOn) return; turnOn = true; await readyBase(); for (const s of [6, 2, 1]) await Promise.all(Array.from({ length: TN }, (_, i) => i).filter(i => i % s === 0 && !turns[i]).map(async i => { turns[i] = await picture(`img/turn-${String(i * 36 / TN).padStart(2, '0')}.webp`).catch(() => 0); perDirty = true; })); };
const PX = .30, PY = .22, PW = .44, PH = .60; // where the turning crop sits in the square picture
const place = (W, H) => { const s = Math.max(W, H * (phone ? 1.06 : 1)); return [(W - s) * .5, (H - s) * (phone ? .42 : .40), s]; };
const drawTurn = () => { if (!base) return; const d = Math.min(devicePixelRatio || 1, 2), W = tc.width = tc.clientWidth * d, H = tc.height = tc.clientHeight * d; const [x, y, s] = place(W, H); t2.imageSmoothingQuality = 'high'; t2.drawImage(base, x, y, s, s);
  const f = ((spin.a / DEG) % TN + TN) % TN, i = Math.floor(f + .001), t = f - i, put = (n, a) => { let g = turns[n % TN]; for (let k = 1; !g && k < TN; k++) g = turns[(n + k) % TN] || turns[(n - k + TN) % TN]; if (!g) return; t2.globalAlpha = a; t2.drawImage(g, x + PX * s, y + PY * s, PW * s, PH * s); };
  put(i, 1); if (t > .02) put(i + 1, t); t2.globalAlpha = 1; }; // blends only while it moves: at rest it always stands on a true frame
const turnTo = a => { spin.a = a; const w = ((a % 360) + 360) % 360; if (document.activeElement !== twist || grab || spin.v) twist.value = w; perDirty = true; };
gsap.ticker.add((t, dt) => { if (per.hidden) return; const k = dt / 16;
  if (!grab) { if (Math.abs(spin.v) > .08) { turnTo(spin.a + spin.v * k); spin.v *= .94 ** k; } else { spin.v = 0; const rest = Math.round(spin.to ?? spin.a / DEG) * DEG, d = rest - spin.a; if (Math.abs(d) > .01) turnTo(Math.abs(d) < .06 || reduce ? rest : spin.a + d * (1 - .82 ** k)); } }
  if (perDirty) { perDirty = false; drawTurn(); twAt((((spin.a % 360) + 360) % 360) / 360); } });
turnBox.addEventListener('pointerdown', e => { if (e.target.closest('input,a')) return; spin.to = null; grab = { x: e.clientX, a: spin.a, l: e.clientX }; turnBox.setPointerCapture(e.pointerId); });
turnBox.addEventListener('pointermove', e => { if (!grab) return; spin.v = (e.clientX - grab.l) * .45; grab.l = e.clientX; turnTo(grab.a + (e.clientX - grab.x) * .45); });
for (const n of ['pointerup', 'pointercancel']) turnBox.addEventListener(n, () => { grab = null; if (reduce) spin.v = 0; });
twist.oninput = () => { spin.v = 0; spin.to = twist.value / DEG; spin.a = ((spin.a % 360) + 360) % 360; };

/* two pages, one address ------------------------------------------------------ */
const iris = $('#iris'), links = $$('header .link'); let page = 'home'; try { history.scrollRestoration = 'manual'; } catch {}
const swap = to => { page = to; home.hidden = to !== 'home'; per.hidden = to !== 'perfume'; document.title = to === 'perfume' ? 'First Rain, the perfume. Abgil' : 'Abgil, one day'; if (to === 'perfume') { loadTurn(); twAt.fit(); perDirty = true; } lenis?.resize(); ScrollTrigger.refresh(); };
const wipe = async (mid, to) => { if (to === 'perfume') await Promise.race([readyBase(), new Promise(r => setTimeout(r, 2500))]); if (reduce) { mid(); return; } if (to === 'perfume' && base) { const [x, y, s] = place(innerWidth, Math.max(innerHeight, 620)); iris.style.background = `linear-gradient(0deg,rgba(2,22,22,.86),rgba(2,22,22,.3) 24%,transparent 40%), url(img/noon-${K}.webp) ${x}px ${y}px/${s}px ${s}px no-repeat`; } else iris.style.background = ''; const W = innerWidth, H = innerHeight, o = { r: 0 }, full = Math.hypot(W, H) / 2 * 1.1, put = () => iris.style.setProperty('--star', starPath(W / 2, H / 2, o.r)); put();
  gsap.timeline().set(iris, { visibility: 'visible', opacity: 1 }).to(o, { r: full, duration: .55, ease: 'power3.in', onUpdate: put }).add(mid).to(iris, { opacity: 0, duration: .7, ease: 'power2.out', delay: .06 }).set(iris, { visibility: 'hidden' }); };
const top = el => el.getBoundingClientRect().top + scrollY;
const route = (id, jump) => { if (id === 'top' || !$('#' + id)) id = 'day'; const to = id === 'perfume' ? 'perfume' : 'home'; links.forEach(l => l.hash === '#' + id ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); if (id !== 'day') state.intro = false, gsap.killTweensOf(state);
  const land = () => { const el = $('#' + id); scroll(id === 'perfume' ? 0 : top(el), 0); const h = $('h1,h2', el); if (jump !== 'load' && h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } ScrollTrigger.update(); };
  if (to !== page) jump === 'load' ? (swap(to), land()) : wipe(() => { swap(to); land(); }, to); else if (jump === 'load' || reduce) land(); else { const far = Math.abs(top($('#' + id)) - scrollY) > innerHeight * 2.5; far ? wipe(land) : scroll(top($('#' + id)), 1.2); } };
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); const id = a.hash.slice(1); try { history.pushState(null, '', a.hash); } catch {} route(id); });
addEventListener('popstate', () => route(location.hash.slice(1) || 'day')); addEventListener('hashchange', () => { const id = location.hash.slice(1) || 'day'; if ((id === 'perfume') !== (page === 'perfume')) route(id); });

// the menu steps aside while you read down a page of text, and comes back when you go up
const head = $('header'); let lastY = 0; addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - lastY) < 6) return; const reading = page === 'perfume' ? y > innerHeight * .5 : y > $('footer').offsetTop - innerHeight * .9; head.classList.toggle('away', reading && y > lastY); lastY = y; }, { passive: true });

/* start ----------------------------------------------------------------------- */
const fit = () => { fitDay(); sp?.size(); lp?.size(); smellDirty = makeDirty = perDirty = true; moonAt.fit(); if (!per.hidden) twAt.fit(); };
fit(); let W0 = innerWidth, rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { fit(); if (innerWidth !== W0) { W0 = innerWidth; ScrollTrigger.refresh(); } }, 80); });
document.fonts.load('200px Hed').then(() => { measure(); hour.again(toMin(state.t)); night.again(moonMin()); }); setMoon(); showDay(); sun.setAttribute('aria-valuetext', `${clock(H0)} am`);
picture(`img/flow-${K}.png`).then(b => { if (paint) { flowTex = paint.texture(b); dirty = true; } });
first.reduce((p, i) => p.then(() => frame(i)), Promise.resolve()).then(() => { document.documentElement.classList.add('ready'); if (!phone) setTimeout(more, 1200); });
if (location.hash && location.hash !== '#day') route(location.hash.slice(1), 'load');
else if (!reduce && scrollY < 40) { // the sun runs back to dawn, once
  gsap.to(state, { t: 0, duration: 2.2, ease: 'power3.inOut', delay: .35, onUpdate: showDay, onComplete() { state.intro = false; } }); gsap.from('#day .say>div:first-child>*', { x: -46, opacity: 0, duration: 1.1, stagger: .12, delay: .5, ease: 'expo.out' });
} else { state.intro = false; state.t = dayS.st.progress; showDay(); }
}
