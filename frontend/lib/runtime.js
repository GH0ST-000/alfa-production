// Interactions ported 1:1 from the prototype's inline script.
// Differences: the markup is rendered by React (not built with innerHTML), routes are /work etc.
// instead of work.html, and the inquiry form posts to /api/inquiry (Laravel).
// LANG: 'en' (no URL prefix) or 'ka' (/ka/...). Interface text comes from data-* attributes.

export function boot(PAGE, LANG = 'en', T = {}) {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const pad2 = (n) => String(n).padStart(2, '0');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const PN = { index: 'HOME', work: 'WORK', services: 'SERVICES', about: 'ABOUT', contact: 'CONTACT' };
// internal page links: /, /work … and /ka, /ka/work …
const INTERNAL = /^\/(ka)?(\/?(work|services|about|contact))?\/?$/;
const norm = (p) => (p.replace(/\/+$/, '') || '/');

// ------------------------------------------------------------------ work galleries
$$('[data-gallery]').forEach((g) => {
  const sw = $('.switch', g);
  // the soft disc sits behind the active icon
  const placeKnob = () => { const on = $('.switch button[aria-pressed="true"]', g); if (!on) return; sw.style.setProperty('--kw', on.offsetWidth + 'px'); sw.style.setProperty('--kx', on.offsetLeft + 'px'); };
  placeKnob(); addEventListener('resize', placeKnob); if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeKnob);

  if (g.dataset.gallery === 'grid') {
    // work page: bento grids (video / photo)
    $$('.switch button', g).forEach((b) => b.addEventListener('click', () => {
      const m = b.dataset.m; if (sw.dataset.mode === m) return;
      sw.dataset.mode = m; $$('.switch button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); placeKnob();
      $$('.bento', g).forEach((s) => s.classList.remove('live'));
      const ns = $('.bento[data-set="' + m + '"]', g); void ns.offsetWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => ns.classList.add('live')));
    }));
    return;
  }

  const tr = $('.gtrack', g);
  const counts = { video: +g.dataset.nv || 0, photo: +g.dataset.np || 0 };
  const labels = { video: g.dataset.lv || 'Video projects', photo: g.dataset.lp || 'Photo projects' };
  // hover slider: pointer position across the row decides how far it slides (eased); swipe on touch
  const bar = $('.gbar i', g);
  $$('.gset', g).forEach((s) => {
    const row = $('.gstrip', s); let target = 0, cur = 0, raf = 0;
    const max = () => Math.max(0, row.scrollWidth - s.clientWidth);
    const touch = () => matchMedia('(max-width: 760px)').matches;
    const paint = () => {
      const m = max(), p = touch() ? (m ? s.scrollLeft / m : 0) : (m ? cur / m : 0);
      s.classList.toggle('can-l', p > .01); s.classList.toggle('can-r', p < .99 && m > 0);
      if (s.classList.contains('live') && bar) { const vis = row.scrollWidth ? Math.min(1, s.clientWidth / row.scrollWidth) : 1; bar.style.width = (vis * 100) + '%'; bar.style.transform = 'translateX(' + (p * (1 / vis - 1) * 100) + '%)'; }
    };
    const step = () => { cur += (target - cur) * (reduce ? 1 : .09); if (Math.abs(target - cur) < .3) cur = target; row.style.transform = 'translate3d(' + (-cur).toFixed(1) + 'px,0,0)'; paint(); raf = cur !== target ? requestAnimationFrame(step) : 0; };
    s.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || touch()) return;
      const r = s.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - r.left - r.width * .12) / (r.width * .76)));
      target = x * max(); if (!raf) raf = requestAnimationFrame(step);
    });
    s.addEventListener('scroll', paint, { passive: true });
    addEventListener('resize', () => { target = Math.min(target, max()); cur = Math.min(cur, max()); if (touch()) row.style.transform = ''; paint(); });
    s._paint = paint; setTimeout(paint, 50);
    // phones: looping carousel, active card centred with the previous and next peeking in
    const origs = $$('.card', row);
    const mk = (c) => { const k = c.cloneNode(true); k.classList.add('clone'); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; return k; };
    origs.slice().reverse().forEach((c) => row.insertBefore(mk(c), row.firstChild));
    origs.forEach((c) => row.appendChild(mk(c)));
    const mob = () => matchMedia('(max-width: 760px)').matches;
    const mid = (el) => el.offsetLeft + el.offsetWidth / 2;
    const goTo = (el, smooth) => s.scrollTo({ left: mid(el) - s.clientWidth / 2, behavior: smooth ? 'smooth' : 'auto' });
    let cen = null, settle = 0;
    const mark = () => {
      const c0 = s.scrollLeft + s.clientWidth / 2; let best = null, d = 1e9;
      $$('.card', row).forEach((c) => { const dd = Math.abs(mid(c) - c0); if (dd < d) { d = dd; best = c; } });
      if (best !== cen) { if (cen) cen.classList.remove('is-center'); cen = best; if (cen) cen.classList.add('is-center'); }
    };
    s.addEventListener('scroll', () => {
      if (!mob()) return; mark(); clearTimeout(settle);
      settle = setTimeout(() => { if (cen && cen.classList.contains('clone')) { const o = origs[+cen.dataset.n - 1]; if (!o) return; s.style.scrollSnapType = 'none'; s.scrollLeft += mid(o) - mid(cen); mark(); requestAnimationFrame(() => { s.style.scrollSnapType = ''; }); } }, 150);
    }, { passive: true });
    s._center = () => { if (!mob() || !origs.length) return; goTo(origs[0], false); mark(); };
    setTimeout(s._center, 80); addEventListener('resize', () => { if (mob()) s._center(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(s._center);
  });
  $$('.switch button', g).forEach((b) => b.addEventListener('click', () => {
    const m = b.dataset.m; if (sw.dataset.mode === m) return;
    sw.dataset.mode = m; tr.dataset.mode = m;
    $$('.switch button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); placeKnob();
    $$('.gset', g).forEach((s) => s.classList.remove('live'));
    requestAnimationFrame(() => requestAnimationFrame(() => { const ns = $('.gset[data-set="' + m + '"]', g); ns.classList.add('live'); ns._paint && ns._paint(); ns._center && ns._center(); }));
    $('[data-count]', g).textContent = '01—' + pad2(counts[m]) + ' / ' + labels[m];
  }));
});

// one gentle nudge of the switch disc the first time it comes into view, so it reads as a control
$$('.switch').forEach((sw) => {
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((es) => { if (!es[0].isIntersecting) return; io.disconnect(); setTimeout(() => { sw.classList.add('hint'); setTimeout(() => sw.classList.remove('hint'), 1400); }, 900); }, { threshold: 1 });
  io.observe(sw);
});
// running timecode on video cards (HH:MM:SS:FF at 25 fps)
(() => {
  const tick = () => {
    $$('.card video[data-loop]').forEach((v) => { if (v.paused) return; const tc = v.parentNode.querySelector('.tc'); if (!tc) return; const t = v.currentTime || 0; tc.textContent = '00:00:' + pad2(Math.floor(t)) + ':' + pad2(Math.floor((t % 1) * 25)); });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

// ------------------------------------------------------------------ inquiry form -> Laravel
$$('[data-form]').forEach((f) => {
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const note = $('.form-note', f), name = f.elements.name.value.trim(), mail = f.elements.email.value.trim();
    const msg = { invalid: f.dataset.invalid || 'Please add your name and a valid email.', sending: f.dataset.sending || 'Sending…', thanks: f.dataset.thanks || 'Thanks, {name}. We’ll be in touch soon.', error: f.dataset.error || 'Could not send right now. Please try again in a moment.' };
    const shake = () => f.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 350 });
    if (!name || !/^\S+@\S+\.\S+$/.test(mail)) { note.textContent = msg.invalid; shake(); return; }
    const btn = $('.send', f); if (btn.disabled) return;
    btn.disabled = true; note.textContent = msg.sending;
    try {
      const res = await fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name, email: mail, note: f.elements.note ? f.elements.note.value.trim() : '', lang: LANG }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { note.textContent = res.status === 422 ? msg.invalid : msg.error; shake(); return; }
      note.textContent = msg.thanks.replace('{name}', name);
      f.reset(); $$('textarea', f).forEach((t) => { t.style.height = ''; });
    } catch (err) {
      note.textContent = msg.error; shake();
    } finally { btn.disabled = false; }
  });
});
document.addEventListener('input', (e) => { const t = e.target; if (t.matches && t.matches('.field textarea')) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; } });

// ------------------------------------------------------------------ looping work videos: play when on screen
const loopIO = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; v._vis = e.isIntersecting; syncLoop(v); }), { threshold: 0.2 });
const syncLoop = (v) => { const live = v.closest('.gset, .bento').classList.contains('live') && v._vis && !reduce; if (live) { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } } else if (!v.paused) v.pause(); };
$$('video[data-loop]').forEach((v) => { v.muted = true; loopIO.observe(v); });
document.addEventListener('click', (e) => { if (e.target.closest('.switch button')) setTimeout(() => $$('video[data-loop]').forEach(syncLoop), 80); });

// ------------------------------------------------------------------ hero video
const hv = $('#heroVideo'), hp = $('#heroPlay');
const hs = $('#heroSound');
const tryPlay = () => { if (!hv) return; const p = hv.play(); if (p && p.catch) p.catch(() => {}); };
let userMuted = false;
let heroVol = 1;
const showSound = () => { if (!hs || !hv) return; const m = hv.muted; hs.classList.toggle('muted', m); hs.setAttribute('aria-pressed', String(!m)); const t = m ? (hs.dataset.on || 'Sound on') : (hs.dataset.off || 'Sound off'); hs.setAttribute('aria-label', t); $('.lbl', hs).textContent = t; };
const unmute = () => { if (!hv) return; hv.muted = false; hv.volume = heroVol; if (hv.paused && !reduce) { tryPlay(); hp && hp.classList.remove('paused'); } showSound(); };
if (hv) {
  // try with sound first; browsers usually block that until the visitor interacts, so fall back to muted
  hv.muted = false;
  const p = hv.play();
  if (p && p.catch) p.catch(() => { hv.muted = true; tryPlay(); showSound(); }).then(showSound);
  const first = (e) => { if (hs && hs.contains(e.target)) return; if (hv.muted && !userMuted) unmute(); removeEventListener('pointerdown', first, true); removeEventListener('keydown', first, true); };
  addEventListener('pointerdown', first, true); addEventListener('keydown', first, true);
  // fade the sound out when the hero scrolls away, back in when it returns
  let target = 1;
  new IntersectionObserver((es) => { target = es[0].intersectionRatio > .25 ? 1 : 0; }, { threshold: [0, .25, .5] }).observe(hv);
  setInterval(() => { heroVol += (target - heroVol) * .25; if (Math.abs(target - heroVol) < .02) heroVol = target; if (!hv.muted) hv.volume = heroVol; }, 60);
} else if (hs || hp) {
  // no showreel uploaded: hide the video controls
  [hs, hp].forEach((b) => b && (b.style.display = 'none'));
}
let heroHold = true, heroSync = () => {};
if (hv) { const hf = hv.closest('.hero-frame'); heroSync = () => hf.classList.toggle('vplay', !hv.paused && !heroHold); hv.addEventListener('playing', heroSync); hv.addEventListener('pause', heroSync); heroSync(); }
// the hero text stays up for ~3s after the page appears, then gives the stage to the video
const releaseHero = () => setTimeout(() => { heroHold = false; heroSync(); }, 3400);
if (hs && hv) hs.addEventListener('click', (e) => { e.stopPropagation(); if (hv.muted) { userMuted = false; unmute(); } else { userMuted = true; hv.muted = true; showSound(); } });
if (hp && hv) hp.addEventListener('click', () => { if (hv.paused) { tryPlay(); hp.classList.remove('paused'); hp.setAttribute('aria-label', 'Pause video'); } else { hv.pause(); hp.classList.add('paused'); hp.setAttribute('aria-label', 'Play video'); } });
if (reduce && hv) { hv.pause(); hp.classList.add('paused'); hp.setAttribute('aria-label', 'Play video'); }

// ------------------------------------------------------------------ reveals
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
const armReveals = (root) => $$('[data-reveal]', root).forEach((el) => { el.classList.remove('in'); io.observe(el); });

// ------------------------------------------------------------------ pages: real routes, logo wipe between them
const SFX = {};
const playSfx = (name) => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; try { const a = SFX[name] || (SFX[name] = new Audio('/img/sfx-' + name + '.mp3')); a.volume = .7; a.currentTime = 0; const pr = a.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {} };
// dark mode toggle, remembered on this device
const themeBtn = $('#themeBtn');
const themeLabel = (dark) => dark ? (themeBtn.dataset.light || 'Switch to light mode') : (themeBtn.dataset.dark || 'Switch to dark mode');
const setTheme = (t) => { const de = document.documentElement; if (t === 'dark') de.setAttribute('data-theme', 'dark'); else de.removeAttribute('data-theme'); if (themeBtn) { themeBtn.setAttribute('aria-pressed', String(t === 'dark')); themeBtn.setAttribute('aria-label', themeLabel(t === 'dark')); } try { localStorage.setItem('vk-theme', t); } catch (e) {} };
if (themeBtn) { const dk = document.documentElement.getAttribute('data-theme') === 'dark'; themeBtn.setAttribute('aria-pressed', String(dk)); themeBtn.setAttribute('aria-label', themeLabel(dk)); themeBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark')); }
const navLinks = $$('#nav a'), bar = $('#navbar'), wipe = $('#wipe');
const store = { get: (k) => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
const moveBar = (a) => { if (!a) { bar.style.opacity = 0; return; } bar.style.opacity = 1; bar.style.transform = 'translateX(' + a.offsetLeft + 'px)'; };
navLinks.forEach((a) => a.classList.toggle('on', a.dataset.r === PAGE));
$$('.page').forEach((p) => p.classList.add('on'));
requestAnimationFrame(() => moveBar(navLinks.find((a) => a.dataset.r === PAGE)));
addEventListener('resize', () => moveBar(navLinks.find((a) => a.dataset.r === PAGE)));
$('#nav').addEventListener('mouseover', (e) => { const a = e.target.closest('a'); if (a) moveBar(a); });
$('#nav').addEventListener('mouseleave', () => moveBar(navLinks.find((a) => a.dataset.r === PAGE)));
// arriving from another page: start covered, then lift the curtain
const arrived = store.get('vk-wipe') === '1';
if (arrived) { store.set('vk-wipe', '0'); wipe.className = 'wipe static'; $('#wlabel').textContent = PN[PAGE] || ''; }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  const href = a.getAttribute('href'); if (!INTERNAL.test(href)) return;
  e.preventDefault(); closeMenu();
  if (norm(href) === norm(location.pathname)) { scrollTo({ top: 0, behavior: 'smooth' }); return; }
  goTo(href, e.clientX, e.clientY, a.textContent.trim().toUpperCase());
});
// leave with the logo wipe, then load the next page (it lifts the curtain on arrival)
function goTo(href, x, y, label) {
  if (reduce) { location.href = href; return; }
  store.set('vk-wipe', '1');
  $('#wlabel').textContent = label || '';
  wipe.style.setProperty('--x', x + 'px'); wipe.style.setProperty('--y', y + 'px');
  wipe.className = 'wipe'; void wipe.offsetWidth; wipe.classList.add('cover'); playSfx('intro');
  setTimeout(() => { location.href = href; }, 1250);
}
addEventListener('pageshow', (e) => { if (e.persisted) { wipe.className = 'wipe'; } });

// ------------------------------------------------------------------ menus
const lang = $('#lang');
$('button', lang).addEventListener('click', (e) => { e.stopPropagation(); const o = lang.classList.toggle('open'); $('button', lang).setAttribute('aria-expanded', String(o)); });
// language switch: same page in the other language (with the page wipe)
$$('[data-lang]').forEach((b) => b.addEventListener('click', (e) => {
  const L = b.dataset.lang; lang.classList.remove('open');
  if (L.toLowerCase() === LANG || !b.dataset.href) return;
  $('#langCur').textContent = L;
  $$('.mlang [data-lang]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.lang === L))); $$('.lang [data-lang]').forEach((x) => x.setAttribute('aria-checked', String(x.dataset.lang === L)));
  closeMenu(); goTo(b.dataset.href, e.clientX, e.clientY, L);
}));
document.addEventListener('click', () => lang.classList.remove('open'));
const mmenu = $('#mmenu');
let menuY = 0;
const lockScroll = (on) => { const de = document.documentElement, bd = document.body; if (on) { if (de.classList.contains('menu-open')) return; menuY = scrollY; de.classList.add('menu-open'); bd.style.position = 'fixed'; bd.style.top = -menuY + 'px'; bd.style.left = '0'; bd.style.right = '0'; } else { if (!de.classList.contains('menu-open')) return; de.classList.remove('menu-open'); bd.style.position = bd.style.top = bd.style.left = bd.style.right = ''; const sb = de.style.scrollBehavior; de.style.scrollBehavior = 'auto'; scrollTo(0, menuY); de.style.scrollBehavior = sb; } };
const closeMenu = () => { mmenu.classList.remove('open'); lockScroll(false); $$('.mlink .ln', mmenu).forEach((l) => l.classList.remove('in')); $('#menuBtn').setAttribute('aria-expanded', 'false'); };
$('#menuBtn').addEventListener('click', () => { mmenu.classList.add('open'); lockScroll(true); $('#menuBtn').setAttribute('aria-expanded', 'true'); $$('.mlink .ln', mmenu).forEach((l) => l.classList.add('in')); });
// ------------------------------------------------------------------ lightbox for work cards: zooms open from the card, prev/next, photo zoom & pan
const vm = document.createElement('div');
vm.className = 'vmodal'; vm.setAttribute('role', 'dialog'); vm.setAttribute('aria-modal', 'true'); vm.setAttribute('aria-label', T.viewer || 'Media viewer');
const AR = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg>';
vm.innerHTML = '<button type="button" class="vclose" aria-label="' + (T.close || 'Close') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>' +
  '<div class="vbox"><div class="vstage"><button type="button" class="vnav vprev" aria-label="' + (T.prev || 'Previous') + '">' + AR(-1) + '</button><div class="vmedia"></div><button type="button" class="vnav vnext" aria-label="' + (T.next || 'Next') + '">' + AR(1) + '</button></div>' +
  '<div class="vcap"><b></b><span class="vhint"></span><em></em></div></div>';
document.body.appendChild(vm);
let vmFrom = null, heroWas = false, vList = [], vIdx = 0, zoom = 1, panX = 0, panY = 0;
const heroEl = document.getElementById('heroVideo');
const vmedia = $('.vmedia', vm), vbox = $('.vbox', vm);
const setZoom = (z, ox, oy) => {
  const img = $('img', vmedia); if (!img) return;
  zoom = z; if (z === 1) { panX = panY = 0; }
  else if (ox !== undefined) { const r = img.getBoundingClientRect(); panX = (r.left + r.width / 2 - ox) * (z - 1) / 1; panY = (r.top + r.height / 2 - oy) * (z - 1) / 1; clampPan(img); }
  img.style.transform = z === 1 ? '' : 'translate(' + panX + 'px,' + panY + 'px) scale(' + z + ')';
  vm.classList.toggle('zoomed', z > 1);
};
const clampPan = (img) => { const w = img.offsetWidth, h = img.offsetHeight, mx = w * (zoom - 1) / 2, my = h * (zoom - 1) / 2; panX = Math.max(-mx, Math.min(mx, panX)); panY = Math.max(-my, Math.min(my, panY)); };
const show = (i, dir) => {
  vIdx = (i + vList.length) % vList.length; const c = vList[vIdx];
  const isV = c.dataset.open === 'video', src = c.getAttribute('href');
  const old = $('video', vmedia); if (old) old.pause();
  vmedia.innerHTML = isV ? '<video src="' + src + '" controls autoplay loop playsinline></video>' : '<img src="' + src + '" alt="' + c.dataset.title.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])) + '" draggable="false">';
  zoom = 1; panX = panY = 0; vm.classList.remove('zoomed');
  if (dir) { vmedia.style.setProperty('--dir', (dir > 0 ? 40 : -40) + 'px'); vmedia.classList.remove('swap'); void vmedia.offsetWidth; vmedia.classList.add('swap'); }
  $('.vcap b', vm).textContent = c.dataset.title;
  $('.vcap em', vm).textContent = String(vIdx + 1).padStart(2, '0') + ' / ' + String(vList.length).padStart(2, '0');
  $('.vhint', vm).textContent = isV ? '' : (T.zoom || 'Click to zoom');
  $$('.vnav', vm).forEach((b) => { b.hidden = vList.length < 2; });
  const v = $('video', vmedia); if (v) { v.muted = false; const pr = v.play(); if (pr && pr.catch) pr.catch(() => { v.muted = true; v.play().catch(() => {}); }); }
};
const openMedia = (c) => {
  vmFrom = c; const scope = c.closest('.gset, .bento') || document;
  vList = $$('.card[data-open]:not(.clone)', scope); vIdx = c.classList.contains('clone') ? Math.max(0, +c.dataset.n - 1) : Math.max(0, vList.indexOf(c));
  if (heroEl && !heroEl.paused) { heroWas = true; heroEl.pause(); } else heroWas = false;
  show(vIdx, 0);
  lockScroll(true); vm.classList.add('open');
  // zoom-open: start the box over the clicked card, then let it grow into place
  if (!reduce) {
    const from = $('.media', c).getBoundingClientRect();
    vbox.style.transition = 'none'; vbox.style.transform = 'none';
    const to = vbox.getBoundingClientRect();
    const sx = from.width / to.width, tx = from.left + from.width / 2 - (to.left + to.width / 2), ty = from.top + from.height / 2 - (to.top + to.height / 2);
    vbox.style.transformOrigin = '50% 50%'; vbox.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sx + ')';
    void vbox.offsetWidth; vbox.style.transition = 'transform .7s cubic-bezier(.2,.8,.2,1)'; vbox.style.transform = 'none';
    setTimeout(() => { vbox.style.transition = ''; vbox.style.transform = ''; }, 720);
  }
  setTimeout(() => $('.vclose', vm).focus({ preventScroll: true }), 60);
};
const closeMedia = () => {
  if (!vm.classList.contains('open')) return;
  vm.classList.remove('open'); const v = $('video', vmedia); if (v) v.pause();
  lockScroll(false); if (heroWas && heroEl) heroEl.play().catch(() => {});
  setTimeout(() => { if (!vm.classList.contains('open')) { vmedia.innerHTML = ''; vm.classList.remove('zoomed'); } }, 450);
  if (vmFrom) vmFrom.focus({ preventScroll: true });
};
document.addEventListener('click', (e) => { const c = e.target.closest('.card[data-open]'); if (!c || e.metaKey || e.ctrlKey) return; e.preventDefault(); openMedia(c); });
vm.addEventListener('click', (e) => {
  if (e.target.closest('.vclose')) return closeMedia();
  if (e.target.closest('.vprev')) return show(vIdx - 1, -1);
  if (e.target.closest('.vnext')) return show(vIdx + 1, 1);
  if (e.target === vm || e.target === vbox) closeMedia();
});
addEventListener('keydown', (e) => {
  if (!vm.classList.contains('open')) return;
  if (e.key === 'Escape') { if (zoom > 1) setZoom(1); else closeMedia(); }
  else if (e.key === 'ArrowRight' && vList.length > 1) show(vIdx + 1, 1);
  else if (e.key === 'ArrowLeft' && vList.length > 1) show(vIdx - 1, -1);
});
// photo zoom: click / tap toggles 2.2x at that point, drag to pan, wheel to zoom
let drag = null, moved = false;
vmedia.addEventListener('pointerdown', (e) => { const img = e.target.closest('img'); if (!img) return; moved = false; if (zoom > 1) { drag = { x: e.clientX - panX, y: e.clientY - panY }; vm.classList.add('dragging'); img.setPointerCapture(e.pointerId); } else drag = { sx: e.clientX, sy: e.clientY }; });
vmedia.addEventListener('pointermove', (e) => { const img = $('img', vmedia); if (!drag || !img) return; if (zoom > 1 && drag.x !== undefined) { panX = e.clientX - drag.x; panY = e.clientY - drag.y; clampPan(img); img.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')'; moved = true; } else if (drag.sx !== undefined && Math.abs(e.clientX - drag.sx) > 10) moved = true; });
vmedia.addEventListener('pointerup', (e) => {
  const img = e.target.closest('img'); vm.classList.remove('dragging');
  if (img && drag && drag.sx !== undefined && zoom === 1) { const dx = e.clientX - drag.sx; if (Math.abs(dx) > 50 && vList.length > 1) { show(vIdx + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); drag = null; return; } }
  if (img && !moved) setZoom(zoom > 1 ? 1 : 2.2, e.clientX, e.clientY);
  drag = null;
});
vmedia.addEventListener('wheel', (e) => { const img = $('img', vmedia); if (!img) return; e.preventDefault(); const z = Math.max(1, Math.min(4, zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); if (z === zoom) return; zoom = z; clampPan(img); img.style.transform = zoom === 1 ? '' : 'translate(' + panX + 'px,' + panY + 'px) scale(' + zoom + ')'; vm.classList.toggle('zoomed', zoom > 1); if (zoom === 1) { panX = panY = 0; } }, { passive: false });
$('#menuClose').addEventListener('click', closeMenu);
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeMenu(); lang.classList.remove('open'); } });

// ------------------------------------------------------------------ services reel: autoplay, dots as timers
const setReel = (reel, i) => {
  const N = reel._n; if (!N) return;
  i = (i + N) % N; const prev = reel._i; if (prev === i) return; reel._i = i;
  $$('.rslide', reel).forEach((sl, k) => { sl.classList.toggle('on', k === i); sl.classList.toggle('out', k === prev && k !== i); if (k !== i && k !== prev) sl.classList.remove('out'); });
  $('.pos', reel).textContent = pad2(i + 1) + ' / ' + pad2(N);
  reel._t = 0; $$('.dots b', reel).forEach((b, k) => { if (k === i && !reduce) { b.style.transition = 'none'; b.style.transform = 'scaleX(0)'; return; } b.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1)'; b.style.transform = 'scaleX(' + (k <= i ? 1 : 0) + ')'; });
  $$('.dots button', reel).forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
};
$$('[data-reel]').forEach((reel) => {
  reel._n = $$('.rslide', reel).length;
  setReel(reel, 0);
  reel.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'), st = e.target.closest('[data-step]');
    if (g) setReel(reel, +g.dataset.go);
    if (st) setReel(reel, reel._i + +st.dataset.step);
  });
  reel.tabIndex = -1;
  // autoplay: 5s per slide, current dot fills as a timer; pauses only off-screen or in a hidden tab
  if (!reduce && reel._n > 1) {
    const DUR = 5000; let last = 0, seen = false;
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }, { threshold: .2 }).observe(reel);
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 100) : 0; last = now;
      if (seen && !document.hidden) {
        reel._t += dt;
        const b = $$('.dots b', reel)[reel._i]; if (b) b.style.transform = 'scaleX(' + Math.min(reel._t / DUR, 1) + ')';
        if (reel._t >= DUR) setReel(reel, reel._i + 1);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  reel.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); setReel(reel, reel._i + 1); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); setReel(reel, reel._i - 1); } });
});

// ------------------------------------------------------------------ scroll-linked bits
let lastY = 0;
const overHeroNow = () => { const f = $('#heroFrame'); return !!f && scrollY < f.offsetHeight - 122; };
const hdr = $('#hdr'), totop = $('#totop'), ring = $('#totopRing');
const onScroll = () => {
  const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  hdr.classList.toggle('shadow', y > 10 && !overHeroNow());
  hdr.classList.toggle('hide', y > 400 && y > lastY && !mmenu.classList.contains('open'));
  lastY = y;
  totop.classList.toggle('show', y > 700);
  ring.style.strokeDashoffset = (1 - y / max).toFixed(4);
  const hf = $('#heroFrame'); const overHero = !!hf && y < hf.offsetHeight - hdr.offsetHeight - 10;
  hdr.classList.toggle('over', overHero);
  if (hf && hv) { const k = clamp(y / hf.offsetHeight); hv.style.translate = '0 ' + (k * 22).toFixed(2) + '%'; if (k > 0.98 && !hv.paused && !hp.classList.contains('paused')) hv.pause(); else if (k <= 0.98 && hv.paused && !hp.classList.contains('paused')) tryPlay(); }
  $$('.page.on .in [data-par] img').forEach((im) => { const r = im.parentElement.getBoundingClientRect(); const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; im.style.translate = '0 ' + (k * -8).toFixed(2) + '%'; });
};
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
totop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
document.addEventListener('click', (e) => { if (e.target.closest('[data-top]')) scrollTo({ top: 0, behavior: 'smooth' }); });

// ------------------------------------------------------------------ main loop (hero timer)
const prog = $('#heroProg');
const loop = () => {
  if (hv && hv.duration && prog) prog.style.transform = 'scaleX(' + clamp(hv.currentTime / hv.duration).toFixed(4) + ')';
  requestAnimationFrame(loop);
};

// ------------------------------------------------------------------ start: logo draws, page reveals
requestAnimationFrame(loop);
onScroll();
const loader = $('#loader'); if (loader) loader.remove();
const first = store.get('vk-seen') !== '1' && !arrived;
// lift the curtain: an aperture opens from the centre. toBrand: the logo flies into the header logo's spot
const lift = (toBrand) => {
  const svg = $('.wl', wipe), lab = $('#wlabel'), t0 = performance.now() + 120, D = toBrand ? 1100 : 900;
  const R = Math.hypot(innerWidth, innerHeight) / 2 + 40;
  const bs = $('.site-header .brand svg');
  let fly = null, a, b;
  if (toBrand && bs && !reduce) {
    a = svg.getBoundingClientRect(); b = bs.getBoundingClientRect();
    fly = svg; document.body.appendChild(fly);
    Object.assign(fly.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', zIndex: 95, transformOrigin: '0 0', pointerEvents: 'none', margin: '0' });
    $('.wr', fly).style.display = 'none';
    bs.style.transition = 'none'; bs.style.opacity = '0';
  }
  const step = (now) => {
    const u = clamp((now - t0) / D), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    const r = (e * R).toFixed(1);
    const m = 'radial-gradient(circle at 50% 50%, transparent ' + r + 'px, #000 ' + (+r + 1.5) + 'px)';
    wipe.style.webkitMaskImage = m; wipe.style.maskImage = m;
    if (fly) fly.style.transform = 'translate(' + ((b.left - a.left) * e).toFixed(1) + 'px,' + ((b.top - a.top) * e).toFixed(1) + 'px) scale(' + (1 + (b.width / a.width - 1) * e).toFixed(4) + ')';
    else { svg.style.transform = 'scale(' + (1 + e * 5).toFixed(3) + ') rotate(' + (e * 40).toFixed(1) + 'deg)'; svg.style.opacity = (1 - clamp(u * 1.8)).toFixed(3); }
    lab.style.opacity = (1 - clamp(u * 3)).toFixed(3);
    if (u < 1) { requestAnimationFrame(step); return; }
    document.documentElement.classList.remove('arriving', 'firstload'); wipe.className = 'wipe'; wipe.style.maskImage = wipe.style.webkitMaskImage = ''; lab.style.opacity = '';
    if (fly) { bs.style.opacity = ''; requestAnimationFrame(() => { bs.style.transition = ''; }); fly.removeAttribute('style'); $('.wr', fly).style.display = ''; wipe.insertBefore(fly, lab); }
    else { svg.style.transform = svg.style.opacity = ''; }
  };
  requestAnimationFrame(step);
};
const minT = new Promise((r) => setTimeout(r, reduce ? 0 : 1900));
const vidReady = new Promise((r) => { if (!hv || hv.readyState >= 3) return r(); hv.addEventListener('canplay', r, { once: true }); hv.addEventListener('error', r, { once: true }); });
if (first) {
  // first visit: the logo curtain plays on its own and the logo lands in the header
  $('#wlabel').textContent = PN[PAGE] || '';
  let gone = false;
  const go = () => { if (gone) return; gone = true; document.body.classList.add('booted'); store.set('vk-seen', '1'); lift(true); releaseHero(); setTimeout(() => armReveals(document), 380); };
  wipe.className = 'wipe cover';
  Promise.all([minT, vidReady]).then(go); setTimeout(go, 5000);
} else {
  document.body.classList.add('booted'); releaseHero();
  if (arrived) { playSfx('land'); lift(false); setTimeout(() => armReveals(document), 380); } else armReveals(document);
}
}
