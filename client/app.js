/* Nine of Cups: the client. Plain JS, no build step. Talks to ../server (../CONTRACTS.md v2).
   Onboarding → Today (ask, just draw, plan ahead) → draw → reading, plus Deck and You. */
(() => {
  'use strict';

  const qs = new URLSearchParams(location.search);
  // `?api=` is for development only: the bearer token goes to that host, so only local addresses are accepted.
  const localApi = (() => {
    try {
      const u = new URL(qs.get('api') || '');
      return ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) ? u.origin : null;
    } catch { return null; }
  })();
  // Inside the phone app (Capacitor) the server address comes from config.js.
  const NATIVE = !!window.Capacitor?.isNativePlatform?.();
  const CFG = window.NINE_CONFIG ?? {};
  // What this build offers. The first App Store version turns both off (ios/config.release.js):
  // it has no purchases and no push yet, so nothing in it may sell Plus or promise a reminder.
  const SELL_PLUS = CFG.plus !== false;
  const REMINDERS = CFG.reminders !== false;
  // On the web the page comes from the app's own server, so the API is on the same address.
  // Only a page opened from a file, or from another local dev server, looks for the server on localhost:8880.
  const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
  const devElsewhere = location.protocol === 'file:' || (LOCAL_HOSTS.includes(location.hostname) && location.port !== '8880');
  const API = (localApi ?? (NATIVE ? CFG.nativeApi : devElsewhere ? 'http://localhost:8880' : '')) + '/api';
  const DEMO = qs.get('demo') === '1' || (NATIVE && !!CFG.nativeDemo);
  // ?demo=1&debug=1 shows what the cards saw (the neutral frame); a demo server only.
  const DEBUG = DEMO && qs.get('debug') === '1';
  const BRAND = 'nine_of_cups';
  const TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const TOKEN_KEY = 'nine_of_cups.token';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 60) : ms));
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
    del: (k) => { try { localStorage.removeItem(k); } catch { /* private mode */ } },
  };
  let token = store.get(TOKEN_KEY);
  // Inside the phone app the token also lives in the Keychain (ios/App/App/NineViewController.swift):
  // it is the person's only identity, and iOS can clear a web view's localStorage when space runs low.
  // A call to a plugin the app lacks never answers, so every read gives up after 2 seconds.
  const keychain = NATIVE && window.Capacitor?.nativePromise ? {
    read: () => window.Capacitor.nativePromise('TokenStore', 'get', { key: TOKEN_KEY }).then((r) => r?.value || null),
    set: (value) => window.Capacitor.nativePromise('TokenStore', 'set', { key: TOKEN_KEY, value }),
    del: () => window.Capacitor.nativePromise('TokenStore', 'remove', { key: TOKEN_KEY }),
  } : null;
  // Set while the start-up Keychain read has not answered: nothing may be written over it until it does.
  let keychainPending = null;
  const saveToken = (value) => {
    token = value;
    store.set(TOKEN_KEY, value);
    if (!keychain) return;
    if (keychainPending) keychainPending.then((kept) => { if (!kept) keychain.set(value).catch(() => {}); });
    else keychain.set(value).catch(() => {});
  };
  const dropToken = () => { token = null; store.del(TOKEN_KEY); keychain?.del().catch(() => {}); };
  // At start: the Keychain wins. A token only in localStorage (an install from before the Keychain) moves there.
  // The read gives up waiting after 2 seconds, but keeps listening (audit 25 Nov 2026): if the Keychain answers
  // later with a token, that account wins and the app starts again with it, and the new token is never written over it.
  async function loadToken() {
    if (!keychain) return;
    const read = keychain.read();
    keychainPending = read.catch(() => null);
    try {
      const kept = await Promise.race([read, new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 2000))]);
      keychainPending = null;
      if (kept) { token = kept; store.set(TOKEN_KEY, kept); } else if (token) await keychain.set(token);
    } catch {
      // Slow, or an older app without the plugin (its call never answers): localStorage for now.
      read.then((kept) => {
        keychainPending = null;
        if (kept && kept !== token) { token = kept; store.set(TOKEN_KEY, kept); location.reload(); }
        else if (!kept && token) keychain.set(token).catch(() => {});
      }).catch(() => { keychainPending = null; });
    }
  }

  /* ---------- effects (fx.js, Paper Shaders) ---------- */
  // Each call is a no-op without WebGL; reduced motion keeps only the still card back.
  const FX = window.NineFX ?? { background() {}, cardBack() {}, rays: () => () => {}, ring: () => () => {}, veil: () => ({ progress() {}, clear() {}, drop() {} }), rank: () => false };
  // The living background: low and dark, a slow wine light in plum. Otherwise the still CSS gradient stays.
  FX.background($('#bg'));
  // The card back, drawn once as a picture of smoke.
  FX.cardBack();

  /* ---------- API ---------- */
  class ApiErr extends Error {
    constructor(status, body) {
      super(body?.error?.message || `HTTP ${status}`);
      this.status = status;
      this.code = body?.error?.code || 'server_error';
      this.data = body?.error || {};
    }
  }

  function headers() {
    const h = { 'content-type': 'application/json', 'x-timezone': TZ, 'x-brand': BRAND };
    if (token) h.authorization = `Bearer ${token}`;
    if (DEMO) h['x-demo'] = '1';
    return h;
  }

  async function api(method, path, body) {
    let res;
    try {
      res = await fetch(API + path, { method, headers: headers(), body: body ? JSON.stringify(body) : undefined });
    } catch {
      throw new ApiErr(0, { error: { code: 'offline', message: "Can't reach the deck right now." } });
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const err = new ApiErr(res.status, data);
      if (err.code === 'unauthorized') dropToken();
      throw err;
    }
    return data;
  }

  function parseEvent(raw) {
    const ev = { event: 'message', data: '' };
    let any = false;
    for (const line of raw.split('\n')) {
      if (!line || line.startsWith(':')) continue;
      const c = line.indexOf(':');
      const k = c < 0 ? line : line.slice(0, c);
      const v = c < 0 ? '' : line.slice(c + 1).replace(/^ /, '');
      if (k === 'event') { ev.event = v; any = true; } else if (k === 'data') { ev.data += v; any = true; } else if (k === 'id') ev.id = v;
    }
    if (!any) return null;
    try { ev.data = JSON.parse(ev.data); } catch { /* keep text */ }
    return ev;
  }

  // The stream needs the Authorization header, so it is read with fetch, not EventSource.
  // On a dropped connection it reconnects with Last-Event-ID and the server replays the rest.
  async function streamReading(id, onEvent, signal) {
    let lastId = 0;
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const res = await fetch(`${API}/readings/${id}/stream`, {
          headers: { authorization: `Bearer ${token}`, 'last-event-id': String(lastId) }, signal,
        });
        if (!res.ok) throw new ApiErr(res.status, await res.json().catch(() => null));
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let buf = '';
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          let i;
          while ((i = buf.indexOf('\n\n')) >= 0) {
            const ev = parseEvent(buf.slice(0, i));
            buf = buf.slice(i + 2);
            if (!ev) continue;
            if (ev.id) lastId = Number(ev.id);
            onEvent(ev.event, ev.data);
            if (ev.event === 'done' || ev.event === 'error') return;
          }
        }
      } catch (e) {
        if (signal?.aborted) return;
        if (e instanceof ApiErr && e.status) throw e;
      }
      await sleep(700 * attempt);
    }
    throw new ApiErr(0, { error: { code: 'offline', message: 'The reading stopped coming through.' } });
  }

  /* ---------- deck and card art ---------- */
  const MAJORS = ['The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor', 'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit', 'Wheel of Fortune', 'Justice', 'The Hanged Man', 'Death', 'Temperance', 'The Devil', 'The Tower', 'The Star', 'The Moon', 'The Sun', 'Judgement', 'The World'];
  // Short upright keys of the majors, for the personal cards in onboarding and You.
  const MAJOR_KEYS = ['new beginnings, a leap of faith', 'willpower, using what you have', 'intuition, quiet knowing', 'abundance, care', 'structure, steady authority', 'tradition, learning', 'love, a choice of values', 'drive, willpower', 'courage, gentle power', 'solitude, looking inward', 'change, a turning point', 'fairness, truth', 'a pause, a new point of view', 'an ending, transformation', 'balance, patience', 'attachment, temptation', 'sudden change, upheaval', 'hope, renewal', 'uncertainty, dreams', 'joy, success', 'awakening, a calling', 'completion, wholeness'];
  const RANKS = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'];
  const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  const SUITS = ['cups', 'wands', 'swords', 'pentacles'];
  // Same fixed order as GET /api/progress: majors, then cups, wands, swords, pentacles.
  const DECK = [
    ...MAJORS.map((name, i) => ({ id: `major_${String(i).padStart(2, '0')}`, name, number: i, suit: 'major' })),
    ...SUITS.flatMap((s) => RANKS.map((r, i) => ({ id: `${s}_${String(i + 1).padStart(2, '0')}`, name: `${r} of ${s[0].toUpperCase()}${s.slice(1)}`, number: i + 1, suit: s }))),
  ];
  const CARD = new Map(DECK.map((c) => [c.id, c]));
  const nameOf = (id) => CARD.get(id)?.name ?? id;
  const numLabel = (c) => (c.suit === 'major' ? ROMAN[c.number] : c.number <= 10 ? ROMAN[c.number] : ['P', 'Kn', 'Q', 'K'][c.number - 11]);

  const INK = '#26102B';
  const star = (cx, cy, R, r, n) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI / n) * i - Math.PI / 2; const rr = i % 2 ? r : R;
    return `${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(' ');
  const rays = (n, r1, r2alt, r2) => Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n; const e = i % 2 ? r2alt : r2;
    return `<line x1="${(50 + Math.cos(a) * r1).toFixed(1)}" y1="${(50 + Math.sin(a) * r1).toFixed(1)}" x2="${(50 + Math.cos(a) * e).toFixed(1)}" y2="${(50 + Math.sin(a) * e).toFixed(1)}"/>`;
  }).join('');
  // A crescent: circle (cx, cy, R) minus circle (cx+dx, cy+dy, r), as one filled path.
  const crescent = (cx, cy, R, dx, dy, r) => {
    const d = Math.hypot(dx, dy); const ux = dx / d; const uy = dy / d;
    const a = (d * d + R * R - r * r) / (2 * d); const h = Math.sqrt(R * R - a * a);
    const mx = cx + ux * a; const my = cy + uy * a;
    const p1 = [mx - uy * h, my + ux * h].map((v) => v.toFixed(1)); const p2 = [mx + uy * h, my - ux * h].map((v) => v.toFixed(1));
    return `M${p1}A${R} ${R} 0 1 1 ${p2}A${r} ${r} 0 0 0 ${p1}z`;
  };
  // Line art in plum ink with soft fills from the gradient.
  const GOLD = '#F2CF7A';
  const ROSE = '#F6BCD6';
  const LILAC = '#D9CDF5';
  const ICON = {
    cup: `<path d="M27 28h46l-6 28c-2.5 9-9 14-17 14s-14.5-5-17-14z" fill="${ROSE}"/><path d="M50 70v12M36 86h28" fill="none"/>`,
    sun: `${rays(16, 24, 36, 42)}<circle cx="50" cy="50" r="20" fill="${GOLD}"/>`,
    moon: `<path d="${crescent(46, 50, 32, 16, -8, 27)}" fill="${LILAC}"/>`,
    star: `<polygon points="${star(50, 50, 38, 15, 8)}" fill="${GOLD}"/>`,
    wand: `<rect x="45" y="12" width="10" height="76" rx="4" fill="${GOLD}"/><path d="M55 26c8-2 10 2 12 6M45 44c-8-2-10 2-12 6M55 62c8-2 10 2 12 6" fill="none" stroke-width="2.5"/>`,
    coin: `<circle cx="50" cy="50" r="34" fill="${GOLD}"/><polygon points="${star(50, 52, 24, 9.5, 5)}" fill="none" stroke-width="2.5"/>`,
    sword: `<path d="M50 8l6 12v52H44V20z" fill="${LILAC}"/><path d="M32 72h36" stroke-width="4"/><path d="M50 72v16" stroke-width="5"/>`,
    // One glyph per major, each from its Rider-Waite symbol.
    fool: `<circle cx="50" cy="38" r="14" fill="${GOLD}"/><path d="M20 84l18-22 12 10 14-20 16 32z" fill="${LILAC}"/>`,
    magician: `<path d="M50 22c-6-8-18-8-18 0s12 8 18 0 18-8 18 0-12 8-18 0z" fill="none" stroke-width="3.4"/><rect x="45" y="40" width="10" height="48" rx="4" fill="${GOLD}"/><circle cx="50" cy="40" r="5" fill="#fff"/>`,
    priestess: `<rect x="16" y="20" width="16" height="66" fill="${INK}"/><rect x="68" y="20" width="16" height="66" fill="#fff"/><path d="M12 20h24M64 20h24"/><path d="${crescent(52, 68, 12, 7, -4, 10)}" fill="${LILAC}"/>`,
    empress: `<circle cx="50" cy="40" r="20" fill="${ROSE}"/><path d="M50 60v26M38 75h24"/><polygon points="${star(50, 40, 7, 3, 5)}" fill="${GOLD}"/>`,
    emperor: `<path d="M24 86V38h52v48z" fill="${LILAC}"/><path d="M24 64h52"/><path d="M24 38c-9 0-11-13-2-15s10 6 4 9M76 38c9 0 11-13 2-15s-10 6-4 9" fill="none"/><path d="M40 38l3-8 7 5 7-5 3 8" fill="${GOLD}"/>`,
    hierophant: `<path d="M50 12v52M41 22h18M37 31h26M33 40h34" stroke-width="3.2"/><path d="M36 82l26-26M64 82L38 56" stroke-width="3.2"/><circle cx="33" cy="85" r="6" fill="${GOLD}"/><circle cx="67" cy="85" r="6" fill="${GOLD}"/>`,
    lovers: `<circle cx="50" cy="17" r="7" fill="${GOLD}"/><path d="M50 84C20 64 16 44 30 34c8-6 16-2 20 6c4-8 12-12 20-6c14 10 10 30-20 50z" fill="${ROSE}"/>`,
    chariot: `<path d="M18 36q32-24 64 0" fill="none"/><polygon points="${star(50, 26, 7, 3, 5)}" fill="${GOLD}"/><path d="M24 38h52l-6 32H30z" fill="${LILAC}"/><circle cx="32" cy="78" r="9" fill="#fff"/><circle cx="68" cy="78" r="9" fill="#fff"/>`,
    strength: `<path d="M50 9c-3-4-9-4-9 0s6 4 9 0 9-4 9 0-6 4-9 0z" fill="none"/>${rays(14, 22, 30, 34)}<circle cx="50" cy="52" r="20" fill="${GOLD}"/><circle cx="43" cy="48" r="2" fill="${INK}" stroke="none"/><circle cx="57" cy="48" r="2" fill="${INK}" stroke="none"/><path d="M46 56l4 4 4-4" fill="none"/>`,
    hermit: `<path d="M24 12v78" stroke-width="3.2"/><path d="M44 30q6-12 12 0" fill="none"/><path d="M40 30h20l4 8v30l-4 8H40l-4-8V38z" fill="${GOLD}"/><polygon points="${star(50, 53, 9, 3.6, 6)}" fill="#fff"/>`,
    wheel: `<circle cx="50" cy="50" r="32" fill="${GOLD}"/>${rays(8, 0, 32, 32)}<circle cx="50" cy="50" r="8" fill="#fff"/>`,
    justice: `<path d="M50 22v64M38 86h24M18 34h64"/><circle cx="50" cy="20" r="4" fill="${GOLD}"/><path d="M18 34l-7 22M18 34l7 22M82 34l-7 22M82 34l7 22" stroke-width="1.8"/><path d="M8 56h20q-10 11-20 0zM72 56h20q-10 11-20 0z" fill="${GOLD}"/>`,
    hanged: `<path d="M18 14h64M50 14v12"/><circle cx="50" cy="70" r="14" fill="${GOLD}"/><path d="M50 26v32M50 36l10 8h-10" fill="none"/><path d="M42 54l8-6 8 6" fill="none"/><circle cx="50" cy="70" r="7" fill="#fff"/>`,
    death: `<path d="M14 88h72"/><path d="M58 88a12 12 0 0 1 24 0z" fill="${GOLD}"/><path d="M28 12v76" stroke-width="3.2"/><path d="M28 16h48l-8 15 8 15H28z" fill="${INK}"/>${[0, 1, 2, 3, 4].map((i) => { const a = (i * 2 * Math.PI) / 5 - Math.PI / 2; return `<circle cx="${(48 + Math.cos(a) * 6).toFixed(1)}" cy="${(31 + Math.sin(a) * 6).toFixed(1)}" r="5" fill="#fff" stroke-width="1.4"/>`; }).join('')}<circle cx="48" cy="31" r="3" fill="${GOLD}" stroke-width="1.4"/>`,
    temperance: `<path d="M16 28h24l-3 18c-1 6-5 9-9 9s-8-3-9-9z" fill="${GOLD}"/><path d="M60 58h24l-3 18c-1 6-5 9-9 9s-8-3-9-9z" fill="${GOLD}"/><path d="M38 40q22 2 32 18" fill="none" stroke-dasharray="3 4"/><path d="M50 10l6 10H44z" fill="#fff"/>`,
    devil: `<polygon points="${star(50, 46, 30, 12, 5)}" transform="rotate(180 50 46)" fill="${ROSE}"/><ellipse cx="38" cy="88" rx="6" ry="4" fill="none"/><ellipse cx="50" cy="88" rx="6" ry="4" fill="none"/><ellipse cx="62" cy="88" rx="6" ry="4" fill="none"/>`,
    tower: `<path d="M38 88V30h24v58z" fill="#fff"/><path d="M34 30h32l-4-10H38z" fill="${GOLD}"/><path d="M70 10l-12 18h10l-10 16" fill="none" stroke-width="3"/>`,
    judgement: `<path d="M20 26l42 20v8L20 40z" fill="${GOLD}"/><path d="M62 42l16-9v34l-16-9z" fill="${GOLD}"/><path d="M32 44v38h24V56" fill="#fff"/><path d="M44 58v18M36 67h16"/>`,
    world: `<ellipse cx="50" cy="50" rx="28" ry="38" fill="${LILAC}"/><ellipse cx="50" cy="50" rx="19" ry="29" fill="#fff"/><path d="M44 9l12 6M44 15l12-6M44 85l12 6M44 91l12-6" stroke-width="2"/><polygon points="${star(50, 50, 9, 3.4, 4)}" fill="${GOLD}"/>`,
  };
  const MAJOR_ICON = ['fool', 'magician', 'priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot', 'strength', 'hermit', 'wheel', 'justice', 'hanged', 'death', 'temperance', 'devil', 'tower', 'star', 'moon', 'sun', 'judgement', 'world'];
  const SUIT_ICON = { cups: 'cup', wands: 'wand', pentacles: 'coin', swords: 'sword' };
  const art = (k) => `<svg viewBox="0 0 100 100" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${ICON[k]}</svg>`;

  // Just the line art of a card, for tiny places.
  const glyph = (id) => {
    const c = CARD.get(id);
    return c ? art(c.suit === 'major' ? MAJOR_ICON[c.number] : SUIT_ICON[c.suit]) : '';
  };

  // Painted faces (docs/CARD-ART.md): all 78. A card that is not in the deck keeps the line art.
  const PAINTED = new Set(DECK.map((c) => c.id));

  // `card` is a server Card ({id, reversed, ...}) or just an id.
  function face(card) {
    const id = typeof card === 'string' ? card : card.id;
    const c = CARD.get(id) || { name: card.name || id, number: card.number || 0, suit: card.suit || 'major' };
    const icon = c.suit === 'major' ? MAJOR_ICON[c.number] : SUIT_ICON[c.suit];
    const rev = typeof card === 'object' && card.reversed;
    const pic = PAINTED.has(id) ? `<img class="pic" src="art/cards/${id}.webp" alt="" loading="lazy" decoding="async">` : '';
    return `<div class="tcard${pic ? ' art' : ''}${rev ? ' rev' : ''}" data-suit="${c.suit}" role="img" aria-label="${esc(c.name)}${rev ? ', reversed' : ''}">${pic}<div class="n">${numLabel(c)}</div><div class="a">${pic ? '' : art(icon)}</div><div class="nm">${esc(c.name)}</div></div>`;
  }
  const back = () => '<div class="cback"><span>IX</span></div>';
  // A card that turns over when `.open` is added.
  const flipCard = (card, extra = '') => `<div class="flip">${extra}<div class="inner">${back()}${face(card)}</div></div>`;

  /* ---------- chrome ---------- */
  const views = Object.fromEntries($$('.view').map((v) => [v.id.slice(2), v]));
  const tabs = $('#tabs');
  const TAB_OF = { home: 'home', read: null, deck: 'deck', me: 'me' };
  function show(name) {
    Object.entries(views).forEach(([k, v]) => v.classList.toggle('off', k !== name));
    views[name].scrollTop = 0;
    tabs.classList.toggle('off', !(name in TAB_OF));
    // Hidden tabs must be out of reach for VoiceOver too, or onboarding can be skipped.
    tabs.inert = !(name in TAB_OF);
    $$('button', tabs).forEach((b) => {
      if (b.dataset.tab === TAB_OF[name]) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
  }
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    ({ home: openHome, deck: openDeck, me: openMe })[b.dataset.tab]();
  });

  const toastEl = $('#toast');
  const queue = [];
  let toasting = false;
  function toast(html) {
    queue.push(html);
    if (toasting) return;
    toasting = true;
    (async () => {
      while (queue.length) {
        toastEl.innerHTML = queue.shift();
        toastEl.classList.add('on');
        await sleep(2800);
        toastEl.classList.remove('on');
        await sleep(400);
      }
      toasting = false;
    })();
  }
  function celebrate(unlocks = []) {
    for (const u of unlocks) {
      if (u.type === 'rank_up') { if (!FX.rank(u.rank, $('#app'))) toast(`A new rank: <em>${esc(u.rank)} of Cups</em>`); }
      else if (u.type === 'streak_updated' && u.streak > 1) toast(`${u.streak} days in a row`);
      else if (u.type === 'streak_paused') toast(`Your weekly pause kept your ${u.streak}-day streak.`);
      else if (u.type === 'streak_broken') toast('A new streak starts today.');
      else if (u.type === 'wish_done') toast(`Into the wish jar · ${u.wishes_done} wish${u.wishes_done === 1 ? '' : 'es'} done`);
    }
  }
  function errorCopy(e) {
    if (e.code === 'offline') return "Can't reach the deck. Check your connection, then try again.";
    if (e.code === 'rate_limited') return 'Too many tries at once. Try again in a moment.';
    if (e.code === 'daily_limit') return "That's all the readings for today. The cards will be here tomorrow.";
    if (e.code === 'invalid_input') return e.message;
    return 'Something went wrong on our side. Try again.';
  }
  const dateLabel = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const shortDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  // The mark on the right is always your initial once we know you.
  const header = (right = '') => `<div class="top"><div class="wm">Nine of Cups</div>${right || `<div class="mono">${esc(me?.name?.[0] ?? 'IX')}</div>`}</div>`;

  const AREAS = [
    ['love', 'Love'], ['work', 'Work'], ['money', 'Money'], ['self', 'Self'],
    ['home', 'Home & family'], ['friends', 'Friends'], ['travel', 'Travel'], ['creativity', 'Creativity'],
  ];
  const AREA_NAME = Object.fromEntries(AREAS);
  const PERIODS = [['today', 'Today'], ['week', 'A week'], ['month', 'A month'], ['3_months', '3 months'], ['6_months', '6 months'], ['12_months', '12 months']];
  const PERIOD_NAME = Object.fromEntries(PERIODS);
  const DIAL = { today: ['1', 'today'], week: ['7', 'days'], month: ['1', 'month'], '3_months': ['3', 'months'], '6_months': ['6', 'months'], '12_months': ['12', 'months'] };
  const SEGMENTS = { today: 0, week: 7, month: 4, '3_months': 3, '6_months': 6, '12_months': 12 };

  let me = null; // the profile, from GET /me
  const isPlus = () => me?.plan === 'plus';

  /* ---------- sheets: the one ask, and Plus ---------- */
  const sheetEl = $('#sheet');
  let sheetOnClose = null;
  function openSheet(html, onClose = null) {
    sheetEl.innerHTML = `<div class="scrim" data-close></div><div class="sheet glass strong" role="dialog" aria-modal="true">${html}</div>`;
    sheetEl.hidden = false;
    requestAnimationFrame(() => sheetEl.classList.add('on'));
    sheetOnClose = onClose;
    $$('[data-close]', sheetEl).forEach((b) => b.addEventListener('click', () => closeSheet()));
  }
  // `quiet`: closed by an action inside the sheet, so the close callback does not run.
  function closeSheet(quiet = false) {
    const cb = sheetOnClose;
    sheetOnClose = null;
    sheetEl.classList.remove('on');
    setTimeout(() => { if (!sheetEl.classList.contains('on')) { sheetEl.hidden = true; sheetEl.innerHTML = ''; } }, 320);
    if (!quiet) cb?.();
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheetEl.hidden) closeSheet(); });

  const track = (type, payload = {}) => api('POST', '/events', { type, payload }).catch(() => {});
  const answer = (prompt, ans, extra = {}) => api('POST', `/prompts/${prompt.id}`, { answer: ans, ...extra }).catch(() => {});
  // Prices as the store sells them, in the person's currency and number format (audit 25 Nov 2026, item 10).
  // `window.NineStore.prices(ids)` answers { [id]: { price, currency, intro: { price } | null } } from StoreKit.
  // Without it (the demo server) the server's list prices show, in the server's currency.
  let storePrices = {};
  async function refreshPrices(ids) {
    if (!window.NineStore?.prices) return;
    try { storePrices = { ...storePrices, ...(await window.NineStore.prices(ids)) }; } catch { /* keep the list prices */ }
  }
  const money = (n, currency) => {
    try { return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(n); } catch { return `${currency} ${Number(n).toFixed(2)}`; }
  };
  // One product: its price, its intro price (the one offer's first month), and the currency.
  const priceOf = (product, currency = 'EUR') => {
    const s = storePrices[product.id];
    return { price: s?.price ?? product.then ?? product.price, intro: s ? s.intro?.price ?? null : product.then ? product.price : null, currency: s?.currency ?? currency };
  };
  // Privacy, terms and contact, from config.js. A link without an address is left out.
  const legalLinks = () => [
    CFG.termsUrl && `<a href="${esc(CFG.termsUrl)}" target="_blank" rel="noopener" class="link sm">Terms</a>`,
    CFG.privacyUrl && `<a href="${esc(CFG.privacyUrl)}" target="_blank" rel="noopener" class="link sm">Privacy</a>`,
  ].filter(Boolean);
  const weekday = (iso) => new Date(iso).toLocaleDateString('en-GB', { weekday: 'long' });
  const longDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  // The store. In the app shell (Capacitor + RevenueCat) `window.NineStore` buys
  // and restores; a demo server stands in for it; the plain web cannot buy yet.
  async function buy(option) {
    if (window.NineStore?.purchase) return window.NineStore.purchase(option.id);
    if (DEMO) return api('POST', '/plus/dev', { product_id: option.id, offer: !!option.offer });
    throw new ApiErr(0, { error: { code: 'store_missing', message: 'Plus is bought in the app. It is not on sale on the web yet.' } });
  }

  const PLUS_GIVES = ['Five-card spreads', 'Three follow-ups on every reading', 'Plans for a month, and up to a year', 'Your whole history', 'Your month in cards'];
  const PER = { week: 'a week', month: 'a month', year: 'a year' };

  // The Plus sheet. ✕ is there from the start, the price and the renewal sit next
  // to the button, and the last line says the daily reading stays free.
  async function openPlus(from = 'me', after = null) {
    if (!SELL_PLUS) return;
    let p;
    try { p = await api('GET', '/plus'); } catch (e) { toast(esc(errorCopy(e))); return; }
    await refreshPrices([...p.products.map((o) => o.id), ...(p.offer ? [p.offer.product.id] : [])]);
    const cur = p.currency;
    track('paywall_viewed', { from });
    if (p.plan === 'plus') {
      const when = p.trial ? `Your free trial ends on ${longDate(p.renews_at ?? p.ends_at)}.` : p.renews_at ? `Renews on ${longDate(p.renews_at)}.` : `Ends on ${longDate(p.ends_at)}. It won't renew.`;
      openSheet(`<button class="x" data-close aria-label="Close">✕</button><h2 class="h2">You have <em>Plus</em></h2>
        <p class="small">${esc(when)}</p><p class="small">To change or cancel it, go to your phone's Settings, then Subscriptions.</p>
        <button class="pill wide" data-close>Done</button>`);
      return;
    }
    const offerPrice = p.offer && priceOf(p.offer.product, cur);
    const fmt = (n) => money(n, offerPrice?.currency ?? priceOf(p.products[0], cur).currency);
    const options = p.offer
      ? [{ id: p.offer.product.id, offer: true, name: 'First month', price: offerPrice.intro ?? offerPrice.price, then: offerPrice.price, period: 'month', note: `then ${fmt(offerPrice.price)} a month · until ${weekday(p.offer.ends_at)}` }]
      : p.products.map((o) => {
        const { price } = priceOf(o, cur);
        return {
          ...o, price, name: o.period === 'year' ? 'Yearly' : o.period === 'month' ? 'Monthly' : 'Weekly',
          note: [o.trial_days ? `${o.trial_days} days free` : '', o.period === 'year' ? `${fmt(price / 12)}/mo` : ''].filter(Boolean).join(' · '),
        };
      });
    let sel = options[0];
    const fine = (o) => (o.offer
      ? `${fmt(o.price)} for the first month, then ${fmt(o.then)} a month. Cancel anytime in Settings.`
      : o.trial_days
        ? `Then ${fmt(o.price)} ${PER[o.period]}. We'll remind you 2 days before. Cancel anytime in Settings.`
        : `${fmt(o.price)} ${PER[o.period]}, renews until you cancel. Cancel anytime in Settings.`);
    const cta = (o) => (o.offer ? `Get the first month for ${fmt(o.price)}` : o.trial_days ? `Start ${o.trial_days} free days` : `Get Plus for ${fmt(o.price)}`);
    openSheet(`<button class="x" data-close aria-label="Close">✕</button>
      <h2 class="plus-h">Go deeper<br><em>with Plus</em></h2>
      <ul class="plus-list">${PLUS_GIVES.map((g) => `<li>${g}</li>`).join('')}</ul>
      <div class="plus-opts" role="radiogroup" aria-label="Plans">${options.map((o, i) => `<button class="plus-opt" role="radio" aria-checked="${i === 0}" data-i="${i}"><span><b>${o.name}</b>${o.note ? `<span class="tag">${esc(o.note)}</span>` : ''}</span><span>${fmt(o.price)}</span></button>`).join('')}</div>
      <p class="err" id="plusErr"></p>
      <button class="pill wide" id="plusGo"></button>
      <p class="fine" id="plusFine"></p>
      <p class="fine">${[`<button class="link sm" id="plusRestore">Restore</button>`, ...legalLinks()].join(' · ')}</p>
      <p class="free">Your daily reading stays free.</p>`, () => track('paywall_closed', { from }));
    const paint = () => {
      $('#plusGo').innerHTML = `${esc(cta(sel))} <span class="spark">✦</span>`;
      $('#plusFine').textContent = fine(sel);
      $$('.plus-opt', sheetEl).forEach((b) => b.setAttribute('aria-checked', String(options[b.dataset.i] === sel)));
    };
    paint();
    $$('.plus-opt', sheetEl).forEach((b) => b.addEventListener('click', () => { sel = options[b.dataset.i]; paint(); }));
    $('#plusRestore').onclick = async () => {
      if (window.NineStore?.restore) { await window.NineStore.restore(); toast('Purchases restored'); } else toast('Nothing to restore here.');
    };
    $('#plusGo').onclick = async () => {
      $('#plusGo').disabled = true;
      try {
        await buy(sel);
        // The store's webhook can reach the server a few seconds after the purchase (audit 25 Nov 2026):
        // say "Welcome" only once the server has Plus on, and otherwise say it is on its way.
        let on = false;
        for (let i = 0; i < 8 && !on; i++) {
          if (i) await new Promise((r) => setTimeout(r, 1500));
          on = (await api('GET', '/plus').catch(() => ({}))).plan === 'plus';
        }
        me = await api('GET', '/me').catch(() => me);
        closeSheet(true);
        toast(!on ? 'Thank you. Plus turns on in a minute or two.' : sel.trial_days ? 'Your free week of Plus has begun' : 'Welcome to Plus');
        after?.();
      } catch (e) {
        $('#plusGo').disabled = false;
        $('#plusErr').textContent = e.code === 'store_missing' ? e.message : errorCopy(e);
      }
    };
  }

  // The native review prompt only exists in the app shell; on the web the ask is let go.
  function askReview(prompt) {
    if (window.NineStore?.requestReview) { window.NineStore.requestReview(); answer(prompt, 'yes'); track('review_requested'); } else answer(prompt, 'dismissed');
  }

  function askNotifications(prompt) {
    let time = prompt.suggested_time || '08:00';
    const times = [['08:00', 'Morning'], ['12:00', 'Midday'], ['20:00', 'Evening']];
    openSheet(`<p class="label">tomorrow</p><h2 class="h2">Want a <em>nudge</em> tomorrow?</h2>
      <p class="small">Pick a time. One reminder a day at most, never at night.</p>
      <div class="glass seg" role="group" aria-label="Time">${times.map(([t, l]) => `<button data-t="${t}" aria-pressed="${t === time}">${l}<br><small>${t}</small></button>`).join('')}</div>
      <button class="pill wide" id="nYes">Remind me <span class="spark">✦</span></button>
      <button class="link" id="nNo" style="justify-self:center">Not now</button>`, () => answer(prompt, 'not_now'));
    $$('[data-t]', sheetEl).forEach((b) => b.addEventListener('click', () => {
      time = b.dataset.t;
      $$('[data-t]', sheetEl).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }));
    $('#nYes').onclick = async () => {
      await answer(prompt, 'yes', { time });
      closeSheet(true);
      // The system's own permission dialog comes only after "Remind me".
      window.NineStore?.requestPush?.();
      toast(`See you tomorrow at ${time}`);
    };
    $('#nNo').onclick = () => closeSheet();
  }

  // The Home card for Plus or the one offer: under the modes, never over them.
  function askCard(prompt) {
    const offer = prompt.type === 'offer';
    const text = offer
      ? `Just for you: your first month of Plus for ${(({ price, intro, currency }) => money(intro ?? price, currency))(priceOf(prompt.product))}. Until ${weekday(prompt.ends_at)}.`
      : 'Go deeper: five-card spreads and plans for a whole year.';
    return `<div class="glass panel askcard" id="askCard"><button class="x" id="askX" aria-label="Close">✕</button>
      <p class="label">${offer ? 'one time' : 'plus'}</p><p class="h3">${esc(text)}</p>
      <button class="link" id="askGo">${offer ? 'See the offer' : 'See Plus'}</button></div>`;
  }
  let pausedNoted = false;

  /* ---------- onboarding ---------- */
  // Steps: three short intro screens, name, birth date, your cards, areas, style, and who reads the cards.
  const onb = { step: 0, name: '', birth: '', areas: [], tone: 'gentle', reversals: false, profile: null };
  const ONB_STEPS = 9;

  // The frame (counter, ring, button) is built once; only the inside of the ring
  // changes, coming in from a blur, as in the ring onboarding reference.
  function onbShell(inner, { next = 'Continue', skip = '' } = {}) {
    if (!$('#onbRing', views.onb)) {
      views.onb.innerHTML = `<div class="onb">
        <div class="top"><span class="counter" id="onbCount"></span><button class="link" id="onbBack">Back</button></div>
        <div class="ringstage"><div class="ring" id="onbRing"></div><div class="ringin" id="onbIn"></div></div>
        <div class="stack"><p class="err center" id="onbErr"></p>
          <button class="pill wide" id="onbNext"></button>
          <button class="link" id="onbSkip" style="justify-self:center"></button></div>
      </div>`;
      $('#onbBack').addEventListener('click', () => { if (onb.step > 0) { onb.step--; onbStep(); } });
    }
    show('onb');
    $('#onbCount').textContent = `${onb.step + 1} / ${ONB_STEPS}`;
    $('#onbBack').style.visibility = onb.step > 0 ? 'visible' : 'hidden';
    const box = $('#onbIn');
    box.classList.remove('stepin');
    box.innerHTML = inner;
    void box.offsetWidth;
    box.classList.add('stepin');
    const ring = $('#onbRing');
    ring.classList.add('pulse');
    setTimeout(() => ring.classList.remove('pulse'), 500);
    $('#onbErr').textContent = '';
    $('#onbNext').innerHTML = `${next} <span class="spark">✦</span>`;
    $('#onbNext').disabled = false;
    $('#onbSkip').textContent = skip;
    $('#onbSkip').hidden = !skip;
    $('#onbSkip').onclick = null;
  }

  function onbStep() {
    const s = onb.step;
    const err = (m) => { $('#onbErr').textContent = m; };
    if (s === 0) {
      onbShell(`<p class="num" style="font-size:88px;font-style:italic">IX</p>
        <p class="label">the wish card</p>
        <h1 class="h2">A tarot that reads <em>every card for you</em>.</h1>`, { next: 'Begin' });
    } else if (s === 1) {
      onbShell(`<p class="label">three ways</p>
        <h1 class="h2">Ask something, <em>or nothing at all</em>.</h1>
        <div class="modes ways" aria-hidden="true">
          <span class="mode"><span class="ic">?</span><span>Ask</span></span>
          <span class="mode"><span class="ic">✶</span><span>Draw</span></span>
          <span class="mode"><span class="ic">◷</span><span>Plan</span></span>
        </div>`);
    } else if (s === 2) {
      onbShell(`<p class="label">one card at a time</p>
        <h1 class="h2">You draw. Each card is read <em>on its own</em>, then together.</h1>
        <p class="small">For reflection, not fate.<br>Your choices stay yours.</p>`);
    } else if (s === 3) {
      onbShell(`<p class="label">your name</p>
        <h1 class="h2">What should the cards <em>call you</em>?</h1>
        <div class="glass field" style="width:100%"><input id="obName" maxlength="40" autocomplete="given-name" enterkeyhint="next" placeholder="Ana" value="${esc(onb.name)}" style="text-align:center" aria-label="Your first name or nickname"></div>`, { skip: 'Skip' });
      $('#obName').focus();
    } else if (s === 4) {
      onbShell(`<p class="label">your birth date</p>
        <h1 class="h2">${onb.name ? `When were you born, <em>${esc(onb.name)}</em>?` : 'When were you <em>born</em>?'}</h1>
        <p class="small">It gives you your own cards. Tap the box below to pick the day.</p>
        <div class="glass field" style="width:100%"><input id="obBirth" type="date" min="1900-01-01" max="${new Date().toISOString().slice(0, 10)}" value="${esc(onb.birth)}" aria-label="Date of birth"></div>`, { skip: 'Skip, no personal cards' });
      // An empty date input opens its picker on today, decades from most birth dates.
      const b = $('#obBirth');
      b.addEventListener('focus', () => { if (!b.value) b.value = `${new Date().getFullYear() - 25}-01-01`; }, { once: true });
    } else if (s === 5) {
      const p = onb.profile;
      if (!p?.zodiac) { onb.step = 4; return onbStep(); }
      const fig = (id, cap) => `<figure>${flipCard(id)}<figcaption><b>${esc(nameOf(id))}</b>${cap}</figcaption></figure>`;
      onbShell(`<p class="label">your cards</p>
        <h1 class="h2">These are <em>yours</em>.</h1>
        <div class="yourcards">
          ${fig(p.zodiac.card, esc(p.zodiac.sign))}
          ${p.birth_cards.map((id, i) => fig(id, i === 0 ? 'birth card' : 'soul card')).join('')}
          ${fig(p.year_card, String(new Date().getFullYear()))}
        </div>`);
      (async () => {
        for (const el of $$('.yourcards .flip', views.onb)) { await sleep(380); el.classList.add('open'); }
      })();
    } else if (s === 6) {
      onbShell(`<p class="label">what matters now</p>
        <h1 class="h2">What should the cards <em>look at</em>?</h1>
        <div class="chips center small-chips">${AREAS.map(([k, l]) => `<button class="chip" data-a="${k}" aria-pressed="${onb.areas.includes(k)}">${l}</button>`).join('')}</div>`);
      $$('.chip', views.onb).forEach((b) => b.addEventListener('click', () => {
        const a = b.dataset.a;
        onb.areas = onb.areas.includes(a) ? onb.areas.filter((x) => x !== a) : [...onb.areas, a];
        b.setAttribute('aria-pressed', String(onb.areas.includes(a)));
      }));
    } else if (s === 7) {
      onbShell(`<p class="label">how you like it</p>
        <h1 class="h2">How should the cards <em>speak</em>?</h1>
        <div class="glass seg" role="group" aria-label="Tone" style="width:100%">
          <button data-tone="gentle" aria-pressed="${onb.tone === 'gentle'}">Gently</button>
          <button data-tone="direct" aria-pressed="${onb.tone === 'direct'}">Plainly</button>
        </div>
        <div class="switch" style="width:100%;text-align:left;padding:4px 2px"><div><p class="h3">Reversed cards</p><p class="small">A blocked or inner side.</p></div>
          <button class="toggle" role="switch" id="obRev" aria-checked="${onb.reversals}" aria-label="Reversed cards"></button></div>`);
      $$('[data-tone]', views.onb).forEach((b) => b.addEventListener('click', () => {
        onb.tone = b.dataset.tone;
        $$('[data-tone]', views.onb).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.tone === onb.tone)));
      }));
      $('#obRev').addEventListener('click', (e) => { onb.reversals = !onb.reversals; e.currentTarget.setAttribute('aria-checked', String(onb.reversals)); });
    } else if (s === 8) {
      // App Store 5.1.2(i): say plainly that an AI from another company writes the readings, and ask first.
      const links = legalLinks();
      onbShell(`<p class="label">who reads your cards</p>
        <h1 class="h2">Your readings are written by <em>an AI</em>.</h1>
        <p class="small">We send your question, first name, sign, the cards of your birth date and the cards you draw to Claude, an AI by Anthropic. Only to write your reading, never for ads.</p>
        <p class="small">No: the card meanings alone. Change it in You.</p>
        ${links.length ? `<p class="small">${links.join(' · ')}</p>` : ''}`, { next: 'I agree', skip: 'No, use the card meanings' });
    }

    const next = $('#onbNext');
    next.onclick = async () => {
      if (s === 3) onb.name = $('#obName').value.trim(); // optional (App Store 5.1.1(x))
      if (s === 4) {
        onb.birth = $('#obBirth').value;
        if (!onb.birth) return err('Pick a date, or skip this step.');
        next.disabled = true;
        try {
          await ensureUser();
          onb.profile = await api('PUT', '/me', { birth_date: onb.birth });
        } catch (e) {
          next.disabled = false;
          if (e.code !== 'offline') return err(errorCopy(e));
          // Offline on first launch (audit 25 Nov 2026): go on without the year card; the last step saves the date.
          onb.profile = null;
          onb.step = 6;
          return onbStep();
        }
      }
      if (s === 8) return finish(true);
      onb.step++;
      onbStep();
    };
    // The last step saves everything, with the yes or no to AI readings.
    const finish = async (ai) => {
      next.disabled = true;
      try {
        await ensureUser();
        me = await api('PUT', '/me', { areas: onb.areas, tone: onb.tone, reversals: onb.reversals, onboarded: true, ai_consent: ai, ...(onb.birth && !onb.profile ? { birth_date: onb.birth } : {}) });
      } catch (e) { next.disabled = false; return err(errorCopy(e)); }
      return openHome();
    };
    if (s === 3) $('#onbSkip').onclick = () => { onb.name = ''; onb.step = 4; onbStep(); };
    if (s === 4) $('#onbSkip').onclick = async () => {
      onb.birth = '';
      // Nothing to save when there is no date yet, so Skip works offline (audit 25 Nov 2026).
      if (onb.profile) { try { await api('PUT', '/me', { birth_date: null }); } catch (e) { return err(errorCopy(e)); } }
      onb.profile = null;
      onb.step = 6;
      onbStep();
    };
    if (s === 8) $('#onbSkip').onclick = () => finish(false);
    if (s === 3) $('#obName').addEventListener('keydown', (e) => { if (e.key === 'Enter') next.click(); });
  }

  async function ensureUser() {
    if (token) {
      await api('PUT', '/me', { name: onb.name });
      return;
    }
    const r = await api('POST', '/users', { name: onb.name });
    saveToken(r.token);
  }

  function openOnboarding(step = 0) {
    onb.step = step;
    if (me) Object.assign(onb, { name: me.name ?? '', birth: me.birth_date ?? '', areas: me.areas, tone: me.tone, reversals: me.reversals });
    onbStep();
  }

  /* ---------- today ---------- */
  function greeting() {
    const h = new Date().getHours();
    return h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  }

  async function openHome() {
    if (!token) return openOnboarding();
    views.home.innerHTML = `${header()}<div class="stack" style="margin-top:26px" aria-hidden="true">
      <div class="skel" style="width:40%;height:12px"></div><div class="skel" style="width:75%;height:38px"></div>
      <div class="tiles" style="margin-top:22px">${'<div class="glass tile skel-tile"></div>'.repeat(3)}</div></div>`;
    show('home');
    let t;
    try {
      [t, me] = await Promise.all([api('GET', '/today'), api('GET', '/me')]);
    } catch (e) {
      if (e.code === 'unauthorized') return openOnboarding();
      views.home.insertAdjacentHTML('beforeend', `<div class="glass panel" style="margin-top:24px"><p>${esc(errorCopy(e))}</p><button class="link" id="retry">Try again</button></div>`);
      $('#retry').onclick = openHome;
      return;
    }
    if (!t.onboarded) return openOnboarding(3);
    const read = t.readings_left === 0 && t.today_reading && !DEMO;
    // A chip inside the sentence; `card` adds a tiny lit card thumbnail.
    const inl = (inner, card) => `<span class="inl">${card ? `<span class="mini" data-suit="${CARD.get(card)?.suit ?? 'major'}">${glyph(card)}</span>` : ''}${inner}</span>`;
    const yearKey = me.year_card ? MAJOR_KEYS[Number(me.year_card.slice(6))].split(',')[0] : '';
    // The greeting is a sentence: facts bright (in chips), the words between them dim.
    const parts = [t.name ? `${greeting()}, <b>${esc(t.name)}</b>.` : `${greeting()}.`];
    if (me.year_card) parts.push(`Your year is ${inl(esc(nameOf(me.year_card)), me.year_card)}, <b>${esc(yearKey)}</b>.`);
    // Two facts at most, so the screen can breathe; the streak lives in Deck, plans below.
    if (read) parts.push(`Today the cards said ${inl(esc(t.today_reading.fields.TITLE || 'your reading'))}.`);

    const modes = read
      ? [['today', '☾', 'Today', "Today's reading", 'Your cards from today. The next reading opens after 04:00.', 'Open it'],
        ['planner', '◷', 'Plan', 'Plan ahead', 'Love, work, self… from today to a year.', 'Begin']]
      : [['question', '?', 'Ask', 'Ask the cards', 'Something on your mind, read card by card.', 'Begin'],
        ['open', '✶', 'Draw', 'Just draw', 'No question. Just today\'s card.', 'Begin'],
        ['planner', '◷', 'Plan', 'Plan ahead', 'Love, work, self… from today to a year.', 'Begin']];
    let pick = modes[0][0];
    views.home.innerHTML = `${header(`<button class="mono" id="toMe" aria-label="You">${esc(t.name[0] || 'IX')}</button>`)}
      <div class="reveal stack" style="margin-top:22px">
        <p class="label">${esc(dateLabel(t.date))}</p>
        <div class="sentence">${parts.join(' ')}</div>
        <button class="deckhero" id="deck" aria-label="Begin">${back()}${back()}${back()}</button>
        <div class="modes" role="group" aria-label="How to read">${modes.map(([k, ic, short]) => `<button class="mode" data-m="${k}" aria-pressed="${k === pick}"><span class="ic">${ic}</span><span>${short}</span></button>`).join('')}</div>
        <div class="modedetail" id="mDetail"></div>
        <button class="pill wide" id="mGo"></button>
        ${SELL_PLUS && t.prompt && ['plus_card', 'offer'].includes(t.prompt.type) ? askCard(t.prompt) : ''}
        ${REMINDERS && t.notifications_paused && !pausedNoted ? '<p class="small center">We paused your reminders since you haven\'t opened them. Turn them back on in You.</p>' : ''}
        ${t.plans.length ? `<p class="label sec-title">your plans</p><div class="plans">${t.plans.map((p) => `<button class="glass plan" data-r="${esc(p.reading_id)}"><span><span class="h3" style="font-size:19px">${esc(p.title || PERIOD_NAME[p.period])}</span><br><span class="small">${esc(p.areas.map((a) => AREA_NAME[a]).join(', '))} · ${esc(PERIOD_NAME[p.period].toLowerCase())}</span></span><span class="small">until ${esc(shortDate(p.until))}</span></button>`).join('')}</div>` : ''}
      </div>`;
    const detail = (animate) => {
      const m = modes.find((x) => x[0] === pick);
      const el = $('#mDetail');
      el.innerHTML = `<p class="h2">${m[3]}</p><p class="small">${m[4]}</p>`;
      $('#mGo').innerHTML = `${m[5]} <span class="spark">✦</span>`;
      if (animate) { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); }
    };
    detail(false);
    $$('.mode', views.home).forEach((b) => b.addEventListener('click', () => {
      pick = b.dataset.m;
      $$('.mode', views.home).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      detail(true);
    }));
    const go = () => (pick === 'today' ? openReading(t.today_reading.id) : openCompose(pick));
    $('#mGo').onclick = go;
    $('#deck').onclick = go;
    $('#toMe').onclick = openMe;
    $$('.plan', views.home).forEach((b) => b.addEventListener('click', () => openReading(b.dataset.r)));
    if (t.notifications_paused) pausedNoted = true;
    const p = t.prompt;
    if (!p) return;
    if (p.type === 'notifications') { if (REMINDERS) setTimeout(() => askNotifications(p), 600); }
    else if (p.type === 'review') askReview(p);
    else if (SELL_PLUS) {
      $('#askX').onclick = () => { answer(p, 'dismissed'); $('#askCard').remove(); };
      $('#askGo').onclick = () => { answer(p, 'yes'); track('plus_card_tapped', { type: p.type }); openPlus(p.type, openHome); };
    }
  }

  /* ---------- compose: question, no question, planner ---------- */
  const draft = { question: '', topic: null, qsize: 3, osize: 1, areas: null, period: 'month', note: '' };

  const FREE_SIZES = [1, 3];
  const FREE_PERIODS = ['today', 'week'];
  const plusTag = '<span class="plustag">Plus</span>';
  // Without Plus on sale, its parts are left out rather than shown locked.
  const offered = (free) => (k) => SELL_PLUS || isPlus() || free.includes(k);

  function sizeSeg(sizes, current, names) {
    sizes = sizes.filter(offered(FREE_SIZES));
    return `<p class="label" style="margin-top:14px">how many cards</p><div class="glass seg" role="group" aria-label="How many cards">${sizes.map((n) => `<button data-size="${n}" aria-pressed="${n === current}">${n} card${n > 1 ? 's' : ''}${!FREE_SIZES.includes(n) && !isPlus() ? plusTag : ''}</button>`).join('')}</div>
      <p class="hint" id="sizeHint">${esc(names[current])}</p>`;
  }

  function openCompose(mode) {
    const backLink = '<button class="link" id="cBack">Back</button>';
    if (!offered(FREE_SIZES)(draft.qsize)) draft.qsize = 3;
    if (!offered(FREE_PERIODS)(draft.period)) draft.period = 'week';
    let body;
    if (mode === 'question') {
      const names = { 1: 'One card: the answer to sit with.', 3: 'The heart of it, what is in the way, what helps.', 5: 'Also what led here, and where it goes if nothing changes.' };
      body = `<p class="label">ask the cards</p><h1 class="h1">What's <em>on your mind</em>?</h1>
        <div class="glass field"><textarea aria-label="Your question" id="cQ" maxlength="400" placeholder="What can I do to feel at home in my new job?">${esc(draft.question)}</textarea><div class="count" id="cCount"></div></div>
        <p class="hint">Ask with "what" or "how".</p>
        <div class="chips small-chips" role="group" aria-label="Topic">${[['love', 'love'], ['work', 'work'], ['decision', 'a decision'], ['today', 'just today']].map(([v, l]) => `<button class="chip" data-topic="${v}" aria-pressed="${draft.topic === v}">${l}</button>`).join('')}</div>
        ${sizeSeg([1, 3, 5], draft.qsize, names)}`;
    } else if (mode === 'open') {
      const names = { 1: 'Your card for today.', 3: 'What surrounds you, what asks for attention, what to lean into.' };
      body = `<p class="label">just draw</p><h1 class="h1">No question. <em>Just today's card.</em></h1>
        <p class="lede">Take a breath and think of nothing in particular. The cards will speak about your day.</p>
        <div class="deckhero" aria-hidden="true">${back()}${back()}${back()}</div>
        ${sizeSeg([1, 3], draft.osize, names)}`;
    } else {
      if (!draft.areas) draft.areas = (me?.areas ?? []).slice(0, 4);
      body = `<p class="label">plan ahead</p><h1 class="h1">Which parts of your life, <em>and for how long</em>?</h1>
        <p class="label" style="margin-top:6px">up to 4 parts</p>
        <div class="chips small-chips" id="cAreas">${AREAS.map(([k, l]) => `<button class="chip" data-a="${k}" aria-pressed="${draft.areas.includes(k)}">${l}</button>`).join('')}</div>
        <p class="label" style="margin-top:14px">for how long</p>
        <div class="dial" role="group" aria-label="Period"><div class="track" id="cDial">${PERIODS.filter(([k]) => offered(FREE_PERIODS)(k)).map(([k]) => `<button class="item" data-p="${k}" aria-pressed="${draft.period === k}"><b>${DIAL[k][0]}</b><span>${DIAL[k][1]}</span>${!FREE_PERIODS.includes(k) && !isPlus() ? plusTag : ''}</button>`).join('')}</div><div class="ticks"></div></div>
        <p class="hint" id="cSum"></p>
        <div class="glass field" style="margin-top:10px"><textarea id="cNote" aria-label="Anything to focus on (optional)" maxlength="400" style="height:56px" placeholder="Anything to focus on? (optional)">${esc(draft.note)}</textarea></div>`;
    }
    views.compose.innerHTML = `${header(backLink)}<div class="reveal stack" style="margin-top:22px">${body}</div>
      <div class="grow"></div><p class="err" id="cErr"></p>
      <button class="pill wide" id="cGo">${mode === 'planner' ? 'Cut the deck' : 'Shuffle the deck'} <span class="spark">✦</span></button>`;
    show('compose');
    $('#cBack').onclick = openHome;
    const err = (m) => { $('#cErr').textContent = m; };

    $$('[data-size]', views.compose).forEach((b) => b.addEventListener('click', () => {
      const n = Number(b.dataset.size);
      if (mode === 'question') draft.qsize = n; else draft.osize = n;
      $$('[data-size]', views.compose).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const names = mode === 'question'
        ? { 1: 'One card: the answer to sit with.', 3: 'The heart of it, what is in the way, what helps.', 5: 'Also what led here, and where it goes if nothing changes.' }
        : { 1: 'Your card for today.', 3: 'What surrounds you, what asks for attention, what to lean into.' };
      $('#sizeHint').textContent = names[n];
    }));
    if (mode === 'question') {
      const ta = $('#cQ');
      const count = () => { $('#cCount').textContent = `${ta.value.length} / 400`; draft.question = ta.value; };
      ta.addEventListener('input', count); count();
      $$('[data-topic]', views.compose).forEach((b) => b.addEventListener('click', () => {
        draft.topic = draft.topic === b.dataset.topic ? null : b.dataset.topic;
        $$('[data-topic]', views.compose).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.topic === draft.topic)));
      }));
    }
    if (mode === 'planner') {
      const sum = () => {
        const n = 1 + draft.areas.length * 2 + SEGMENTS[draft.period];
        $('#cSum').textContent = draft.areas.length ? `${n} cards` : '';
      };
      $$('#cAreas .chip').forEach((b) => b.addEventListener('click', () => {
        const a = b.dataset.a;
        if (draft.areas.includes(a)) draft.areas = draft.areas.filter((x) => x !== a);
        else if (draft.areas.length < 4) draft.areas = [...draft.areas, a];
        else return err('Up to 4 parts at once.');
        err('');
        $$('#cAreas .chip').forEach((x) => x.setAttribute('aria-pressed', String(draft.areas.includes(x.dataset.a))));
        sum();
      }));
      // The dial: whichever item sits in the middle is the period; a tap scrolls it there.
      const track = $('#cDial');
      const items = $$('.item', track);
      const settle = () => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        const near = items.reduce((a, b) => (Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) ? b : a));
        if (draft.period !== near.dataset.p) { draft.period = near.dataset.p; sum(); }
        items.forEach((x) => x.setAttribute('aria-pressed', String(x === near)));
      };
      const center = (el, smooth) => track.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2, behavior: smooth && !reduced ? 'smooth' : 'auto' });
      items.forEach((b) => b.addEventListener('click', () => center(b, true)));
      track.addEventListener('scroll', () => requestAnimationFrame(settle), { passive: true });
      requestAnimationFrame(() => center(items.find((x) => x.dataset.p === draft.period), false));
      $('#cNote').addEventListener('input', (e) => { draft.note = e.target.value; });
      sum();
    }

    $('#cGo').onclick = () => {
      // Plus parts open the Plus sheet first; the server checks again (402 plus_required).
      if (!isPlus() && mode === 'question' && !FREE_SIZES.includes(draft.qsize)) return openPlus('five_cards', () => openCompose(mode));
      if (!isPlus() && mode === 'planner' && !FREE_PERIODS.includes(draft.period)) return openPlus('planner_long', () => openCompose(mode));
      if (mode === 'question') {
        if (!draft.question.trim()) { err('Write your question first. One line is enough.'); $('#cQ').focus(); return; }
        startDraw({ mode, situation: draft.question.trim(), topic: draft.topic, size: draft.qsize });
      } else if (mode === 'open') {
        startDraw({ mode, size: draft.osize });
      } else {
        if (!draft.areas.length) return err('Pick at least one part of your life.');
        startDraw({ mode, areas: draft.areas, period: draft.period, situation: draft.note.trim() || undefined });
      }
    };
  }

  /* ---------- draw ---------- */
  let drawRun = 0;

  async function startDraw(req) {
    const run = ++drawRun;
    views.draw.innerHTML = `${header('<button class="link" id="dCancel">Not now</button>')}
      <div class="drawgroup"><p class="label" style="text-align:center" id="dHint">shuffling…</p>
        <div class="table" id="dTable"><div class="shuffle">${back()}${back()}${back()}</div></div></div>`;
    show('draw');
    $('#dCancel').onclick = () => { drawRun++; openHome(); };
    let draw;
    try {
      [draw] = await Promise.all([api('POST', '/draws', req), sleep(1800)]);
    } catch (e) {
      if (run !== drawRun) return;
      if ((e.code === 'already_read_today' || e.code === 'already_planned') && e.data.reading_id) {
        toast(e.code === 'already_planned' ? 'You already read this stretch. Here it is.' : "You've already read today. Here it is.");
        return openReading(e.data.reading_id);
      }
      if (e.code === 'unauthorized') return openOnboarding();
      if (e.code === 'plus_required') { openCompose(req.mode); openPlus(e.data.entitlement, () => openCompose(req.mode)); return; }
      $('#dHint').textContent = errorCopy(e);
      return;
    }
    if (run !== drawRun) return;
    if (draw.spread.picks <= 5) fan(draw, run); else cut(draw, run);
  }

  // Small spreads: a fan of face-down cards; the person picks one by one.
  function fan(draw, run) {
    const { slots: n, picks: need, positions } = draw.spread;
    const table = $('#dTable');
    table.innerHTML = `<div class="picks">${positions.map((p) => `<div class="holder"><small>${esc(p.label)}</small></div>`).join('')}</div><div class="fanbox"><div class="fan gather" id="dFan"></div></div>`;
    const fanEl = $('#dFan');
    const spreadDeg = Math.min(68, 8 * (n - 1));
    for (let i = 0; i < n; i++) {
      const b = document.createElement('button');
      b.className = 'slot';
      b.style.setProperty('--r', `${-spreadDeg / 2 + (i * spreadDeg) / Math.max(1, n - 1)}deg`);
      b.dataset.slot = i;
      b.setAttribute('aria-label', `Card ${i + 1} of ${n}`);
      b.innerHTML = back();
      fanEl.appendChild(b);
    }
    requestAnimationFrame(() => requestAnimationFrame(() => fanEl.classList.remove('gather')));
    const hint = $('#dHint');
    hint.textContent = `pick ${need} card${need > 1 ? 's' : ''}`;
    const picks = [];
    fanEl.addEventListener('click', (e) => {
      const b = e.target.closest('.slot');
      if (!b || b.classList.contains('picked') || picks.length >= need || run !== drawRun) return;
      b.classList.add('picked');
      picks.push(Number(b.dataset.slot));
      const holder = $$('.holder', table)[picks.length - 1];
      holder.insertAdjacentHTML('afterbegin', flipCard({ id: 'major_00' }));
      setTimeout(() => b.classList.add('gone'), 350);
      hint.textContent = picks.length < need ? `${need - picks.length} more · ${positions[picks.length].label}` : 'turning them over…';
      if (picks.length === need) reveal(draw, picks, run);
    });
  }

  // Big spreads (the planner): cut the deck, then the cards are dealt.
  function cut(draw, run) {
    const table = $('#dTable');
    $('#dHint').textContent = 'tap a pile to cut the deck';
    table.innerHTML = `<div class="cut">${[0, 1, 2].map((i) => `<button class="pile" data-p="${i}" aria-label="Pile ${i + 1}">${back()}${back()}${back()}</button>`).join('')}</div>`;
    // On each pile, not on the table: a tap between the piles must not use up the cut.
    let done = false;
    table.querySelectorAll('.pile').forEach((b) => b.addEventListener('click', () => {
      if (done || run !== drawRun) return;
      done = true;
      const offset = Number(b.dataset.p) * draw.spread.picks;
      const slots = Array.from({ length: draw.spread.picks }, (_, i) => (offset + i) % draw.spread.slots);
      table.innerHTML = `<div class="dealt">${draw.spread.positions.map((p, i) => `<div style="animation-delay:${i * 70}ms" title="${esc(p.label)}">${flipCard({ id: 'major_00' })}</div>`).join('')}</div>`;
      $('#dHint').textContent = 'dealing…';
      reveal(draw, slots, run);
    }));
  }

  async function reveal(draw, slots, run) {
    let res;
    try {
      res = await api('POST', `/draws/${draw.draw_id}/pick`, { slots });
    } catch (e) {
      if (run !== drawRun) return;
      if (e.code === 'draw_expired') { toast('That shuffle went cold. Shuffling again.'); return openHome(); }
      if ((e.code === 'already_read_today' || e.code === 'already_planned') && e.data.reading_id) return openReading(e.data.reading_id);
      $('#dHint').textContent = errorCopy(e);
      return;
    }
    if (run !== drawRun) return;
    const reading = beginReading(res.reading_id, { fresh: true });
    const flips = $$('#dTable .flip');
    res.cards.forEach((c, i) => { if (flips[i]) $('.inner', flips[i]).lastElementChild.outerHTML = face(c); });
    await sleep(500);
    // Pink light behind the table while the cards turn, then it fades and closes.
    const stopRays = FX.rays($('#dTable'));
    for (const f of flips) { f.classList.add('open'); await sleep(flips.length > 6 ? 110 : 380); }
    stopRays(); // fades over 1.3 s and closes before the reading's own effects start
    const fresh = res.cards.filter((c) => c.first_time).length;
    $('#dHint').textContent = fresh ? `${fresh} new card${fresh > 1 ? 's' : ''} for your deck` : 'reading your cards…';
    celebrate(res.unlocks);
    await sleep(1200);
    if (run !== drawRun) return;
    if (draw.spread.positions.length <= 5) draft.question = '';
    reading.show();
  }

  /* ---------- reading ---------- */
  let readCtl = null;

  // In an area section the area is already the heading: "love: your move" → "Your move".
  const posLabel = (c) => (c.area ? c.position.replace(new RegExp(`^${c.area}:\\s*`), '') : c.position);
  const cardText = (c, i) => `<div class="cardtext glow" data-suit="${c.suit}" data-i="${i}"><div class="cardwrap">${face(c)}</div><div class="body"><p class="label">${esc(posLabel(c))}</p><p class="who">${esc(c.name)}${c.reversed ? ', reversed' : ''}</p><p class="txt" data-f="CARD_${i + 1}"></p></div></div>`;
  // One card at a time: the card large, face down until it scrolls into view, then it turns over
  // and its text rises under it. `of` is "2 of 3" when the reading has more than one card.
  const chapter = (c, i, of, isNew) => `<article class="chapter" data-suit="${c.suit}" data-i="${i}">
      <div class="ch-card">${flipCard(c)}${isNew ? '<span class="new">new</span>' : ''}</div>
      <div class="ch-text glass panel"><p class="label">${esc(posLabel(c))}${of ? ` · ${of}` : ''}</p><p class="who">${esc(c.name)}${c.reversed ? ', reversed' : ''}</p><p class="txt" data-f="CARD_${i + 1}"></p></div>
    </article>`;

  function readingShell(r, fresh = false) {
    const cards = r.cards;
    const mode = r.mode;
    const kicker = mode === 'planner' ? `plan ahead · ${PERIOD_NAME[r.period].toLowerCase()}` : mode === 'open' ? 'just draw' : mode === 'question' ? 'your question' : 'your reading';
    let sections;
    const big = (c, i, of) => chapter(c, i, of, fresh && c.first_time);
    if (mode === 'planner') {
      const idx = (pred) => cards.map((c, i) => [c, i]).filter(([c]) => pred(c));
      const theme = idx((c) => c.role === 'theme');
      const segs = idx((c) => c.role === 'segment');
      sections = `
        <section class="chapters">${theme.map(([c, i]) => big(c, i)).join('')}</section>
        ${r.areas.map((a) => `
          <p class="label sec-title">${esc(AREA_NAME[a])}</p>
          <section class="stack">
            <div class="chapters">${idx((c) => c.area === a).map(([c, i]) => big(c, i)).join('')}</div>
            <div class="area-rec glass" data-block="AREA_${a.toUpperCase()}"><p class="label">for ${esc(AREA_NAME[a].toLowerCase())}</p><p class="txt" data-f="AREA_${a.toUpperCase()}"></p></div>
          </section>`).join('')}
        ${segs.length ? `<p class="label sec-title">${r.period === 'week' ? 'day by day' : r.period === 'month' ? 'week by week' : 'month by month'}</p>
          <section class="timeline">${segs.map(([c, i]) => cardText(c, i)).join('')}</section>` : ''}`;
    } else {
      sections = `<section class="chapters">${cards.map((c, i) => big(c, i, cards.length > 1 ? `${i + 1} of ${cards.length}` : '')).join('')}</section>`;
    }
    // The summary comes after the cards: first each card, then what they say together.
    const summary = `
      <p class="label sec-title" data-block="GIST">in short</p>
      <section class="glass panel gist" data-block="GIST"><p class="gist-text" data-f="GIST"></p></section>`;
    views.read.innerHTML = `${header('<button class="link" id="rHome">Today</button>')}
      <div style="margin-top:20px" class="stack">
        <p class="label">${esc(kicker)} · ${esc(shortDate(r.date))}</p>
        ${r.situation && (mode === 'question' || mode === 'planner') ? `<p class="lede"><em>${esc(r.situation)}</em></p>` : ''}
        ${DEBUG ? '<p class="small" id="neutralDebug"></p>' : ''}
      </div>
      ${mode === 'planner' ? `<div class="flow" id="rFlow">${cards.map((c, i) => `<div data-i="${i}">${face(c)}</div>`).join('')}</div>` : ''}
      <h1 class="h1 title-in" data-f="TITLE" style="margin-top:14px">Reading the cards…</h1>
      ${sections}
      ${summary}
      <p class="label sec-title">together</p>
      <section class="glass panel"><p class="txt" data-f="READING"></p></section>
      <p class="label sec-title" data-block="PLAN IF_THEN AVOID">what to do</p>
      <div class="stack actions">
        <section class="glass panel" data-block="PLAN"><p class="h3">Your plan</p><ul class="list steps" data-f="PLAN" data-list></ul></section>
        <section class="glass panel" data-block="IF_THEN"><p class="h3">If this happens</p><ul class="list" data-f="IF_THEN" data-list></ul></section>
        <section class="glass panel" data-block="AVOID"><p class="h3">Avoid</p><ul class="list avoid" data-f="AVOID" data-list></ul></section>
      </div>
      <section class="glass panel do" style="margin-top:12px">
        <p class="label">${mode === 'planner' ? 'your first step' : 'your wish for today'}</p>
        <p class="h2" data-f="DO"></p>
        <button class="pill" id="doIt" ${r.do_accepted ? 'disabled' : ''}>${r.do_accepted ? 'In your wish jar ✓' : "I'll do it"}</button>
      </section>
      <p class="note" id="status" style="margin-top:14px"></p>
      <button class="link sm" id="rReport" style="justify-self:center;margin-top:6px">Report this reading</button>
      ${mode === 'followup' ? '' : `
      <p class="label sec-title">ask more</p>
      <div class="stack" id="fuList"></div>
      <section class="glass panel stack" id="fuBox" style="margin-top:12px">
        <p class="h3">A follow-up question</p>
        <p class="small">One more card, read with the cards you already have.</p>
        <div class="glass field"><textarea id="fuQ" aria-label="Your follow-up question" maxlength="400" style="height:64px" placeholder="And what if I stay?"></textarea></div>
        <p class="err" id="fuErr"></p>
        <button class="pill ghost" id="fuGo">Draw one more card</button>
        <p class="small" id="fuLeft"></p>
      </section>`}`;
    $('#rHome').onclick = openHome;
    $('#rReport').onclick = () => reportReading(r.id);
    if ($('#rFlow')) coverflow($('#rFlow'));
    $$('.strip > div', views.read).forEach((d) => { d.style.position = 'relative'; });
  }

  // Turns each big card over as it scrolls into view. Called once the reading is on screen,
  // so the first card turns where it can be seen, not while the draw is still playing.
  let chapterIO = null;
  function revealChapters() {
    chapterIO?.disconnect();
    const items = $$('.chapter:not(.in)', views.read);
    if (reduced || !('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
    chapterIO = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); chapterIO.unobserve(e.target); }
    }, { root: views.read, threshold: 0.3 });
    items.forEach((el) => chapterIO.observe(el));
  }

  // Fills [data-f] elements in `root`; the main reading skips follow-up blocks.
  function fill(root, fields, live) {
    $$('[data-f]', root).filter((el) => root !== views.read || !el.closest('.fu')).forEach((el) => {
      const k = el.dataset.f;
      // Plan, if-then and avoid come as one line per item.
      if (fields[k] && 'list' in el.dataset) {
        el.innerHTML = fields[k].split('\n').map((l) => l.replace(/^\s*(\d+[.)]|[-•])\s*/, '').trim()).filter(Boolean).map((l) => `<li>${esc(l)}</li>`).join('');
      } else if (fields[k]) el.textContent = fields[k];
      el.classList.toggle('live', live === k);
    });
  }

  // The middle card faces you; the others turn away and shrink with their distance.
  // A tap on a card scrolls to its text.
  function coverflow(flow) {
    const items = $$(':scope > div', flow);
    const update = () => {
      const mid = flow.scrollLeft + flow.clientWidth / 2;
      for (const el of items) {
        const d = Math.max(-2, Math.min(2, (el.offsetLeft + el.offsetWidth / 2 - mid) / el.offsetWidth));
        el.style.transform = `rotateY(${-d * 38}deg) scale(${1 - Math.abs(d) * 0.14}) translateZ(${-Math.abs(d) * 40}px)`;
        el.style.zIndex = String(10 - Math.round(Math.abs(d) * 3));
        el.style.opacity = String(1 - Math.abs(d) * 0.25);
      }
    };
    flow.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    items.forEach((el) => el.addEventListener('click', () => {
      flow.scrollTo({ left: el.offsetLeft + el.offsetWidth / 2 - flow.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
      const target = $(`.chapter[data-i="${el.dataset.i}"], .cardtext[data-i="${el.dataset.i}"]`, views.read);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }), 250);
    }));
    requestAnimationFrame(update);
  }

  function paint(fields, live, status) {
    fill(views.read, fields, live);
    // Once the reading is over, a block whose field never came is hidden, not left as "…".
    if (status) {
      $$('[data-block]', views.read).filter((el) => !el.closest('.fu')).forEach((el) => {
        el.hidden = !el.dataset.block.split(' ').some((k) => fields[k]);
      });
    }
    if (status) {
      $('#status').textContent = {
        complete: '',
        partial: 'The reading stopped early, so part of it comes from the card meanings.',
        fallback: 'This reading comes from the card meanings.',
      }[status] ?? '';
    }
  }

  // Loads the reading, builds the screen, starts the stream. Returns {show} so the
  // draw can switch over when its animation ends.
  function beginReading(id, { fresh = false } = {}) {
    readCtl?.abort();
    const ctl = new AbortController();
    readCtl = ctl;
    let shown = false;
    let built = null;
    // Effects on a reading just drawn (set up in wire): they start when the screen shows, if the text is still coming.
    let startFx = () => {};
    const onShown = () => { revealChapters(); startFx(); };
    const ready = api('GET', `/readings/${id}`).then((r) => {
      if (ctl.signal.aborted) return;
      built = r;
      readingShell(r, fresh);
      wire(r);
    }).catch((e) => {
      // A missing or foreign reading (or a stale ?r= link): never leave a blank page.
      if (ctl.signal.aborted) return;
      if (e.code === 'unauthorized') { openOnboarding(); return; }
      toast(e.code === 'not_found' ? "That reading isn't here." : esc(errorCopy(e)));
      openHome();
      ctl.abort();
    });
    const wire = (r) => {
      let fields = {};
      let live = null;
      // A reading just drawn: every card waits soft and blurred until its own text comes. The first one glows
      // at its edge until anything comes; the one being read sits under fluted glass that clears with its text.
      const CARD_CHARS = 180; // about how long one card's text runs
      const faceOf = (i) => $(`.chapter[data-i="${i}"] .tcard`, views.read);
      const NO_VEIL = { progress() {}, clear() {}, drop() {} };
      const fx = { stopRing: () => {}, veil: NO_VEIL, veilIdx: -1, over: !fresh, on: false };
      if (fresh) $$('.chapter', views.read).forEach((el) => el.classList.add('veiled'));
      const unveil = (i) => $(`.chapter[data-i="${i}"]`, views.read)?.classList.remove('veiled');
      // The card being read now: its blur gives way to glass that clears as its text grows.
      const reading = (label) => {
        const m = /^CARD_([0-9]+)$/.exec(label ?? '');
        if (!m) return;
        const i = Number(m[1]) - 1;
        if (fx.on && !fx.over && i !== fx.veilIdx) {
          fx.veil.clear();
          const f = faceOf(i);
          fx.veil = FX.veil(f, f?.querySelector('.pic')?.getAttribute('src'));
          fx.veilIdx = i;
        }
        unveil(i);
        if (i === fx.veilIdx) fx.veil.progress((fields[label]?.length ?? 0) / CARD_CHARS);
      };
      startFx = () => {
        if (fx.over || fx.on || ctl.signal.aborted) return;
        fx.on = true;
        if (!Object.keys(fields).length) fx.stopRing = FX.ring(faceOf(0));
        if (live) reading(live);
      };
      const fxEnd = (keepVeil) => {
        fx.over = true;
        fx.stopRing();
        if (keepVeil) fx.veil.clear(); else fx.veil.drop();
        $$('.chapter.veiled', views.read).forEach((el) => el.classList.remove('veiled'));
      };
      ctl.signal.addEventListener('abort', () => fxEnd(false), { once: true });
      $('#doIt').onclick = async () => {
        const b = $('#doIt');
        b.disabled = true;
        try {
          const res = await api('POST', `/readings/${id}/do`, {});
          b.textContent = 'In your wish jar ✓';
          celebrate(res.unlocks);
        } catch (e) { b.disabled = false; toast(esc(errorCopy(e))); }
      };
      streamReading(id, (event, data) => {
        if (ctl.signal.aborted) return;
        if (event === 'field_start') live = data.label;
        else if (event === 'delta') { fields[data.label] = (fields[data.label] || '') + data.text; live = data.label; }
        else if (event === 'field_end') { fields[data.label] = data.text; live = null; }
        else if (event === 'reset') {
          fields = {}; live = null;
          $$('[data-f]', views.read).filter((el) => !el.closest('.fu')).forEach((el) => { el.textContent = ''; });
        } else if (event === 'done') {
          fields = { ...data.reading.fields };
          paint(fields, null, data.status);
          fxEnd(true);
          if (DEBUG && data.reading.neutral_debug && $('#neutralDebug')) $('#neutralDebug').textContent = `The cards saw: ${data.reading.neutral_debug}`;
          return;
        }
        else if (event === 'error') { fxEnd(true); $('#status').textContent = 'The reading broke off. Open it again in a moment.'; return; }
        if (event === 'delta' || event === 'field_end') {
          fx.stopRing();
          reading(data.label);
          if (event === 'field_end' && data.label === `CARD_${fx.veilIdx + 1}`) fx.veil.clear();
        }
        paint(fields, live);
      }, ctl.signal).catch((e) => {
        fxEnd(true);
        if (ctl.signal.aborted) return;
        if (e.code === 'not_found') { toast('That reading is gone.'); openHome(); return; }
        // The server keeps writing the reading while the phone is away; opening it again picks up the rest.
        $('#status').innerHTML = `${esc(errorCopy(e))} <button class="link" id="statusRetry">Try again</button>`;
        $('#statusRetry').onclick = () => openReading(r.id);
      });
      if (r.mode !== 'followup') wireFollowups(r, ctl);
      if (shown) { show('read'); onShown(); }
    };
    return {
      show: () => {
        shown = true;
        if (built) { show('read'); onShown(); } else ready.then(() => { if (!ctl.signal.aborted) { show('read'); onShown(); } });
      },
    };
  }

  // App Store 1.2: an AI reading can be reported. Reports land in the events table (reading_reported).
  function reportReading(id) {
    openSheet(`<button class="x" data-close aria-label="Close">✕</button>
      <h2 class="h2">Something <em>wrong</em> here?</h2>
      <p class="small">If this reading is hurtful, unsafe or makes no sense, tell us. We read every report.</p>
      <button class="pill wide" id="repGo">Report it</button>
      <button class="link" data-close style="justify-self:center">Cancel</button>`);
    $('#repGo').onclick = async () => {
      $('#repGo').disabled = true;
      try {
        await api('POST', '/events', { type: 'reading_reported', payload: { reading_id: id } });
        closeSheet(true);
        toast('Thank you. We will look at it.');
      } catch (e) { $('#repGo').disabled = false; toast(esc(errorCopy(e))); }
    };
  }

  // App Store 5.1.1(v): the account can be deleted from inside the app.
  function deleteAccount() {
    openSheet(`<button class="x" data-close aria-label="Close">✕</button>
      <h2 class="h2">Delete your <em>account</em>?</h2>
      <p class="small">Your readings, cards, wishes and settings are deleted for good. This can't be undone.</p>
      ${isPlus() ? '<p class="small">Deleting the account does not stop Plus. To stop the payments, cancel it in your phone\'s Settings, then Subscriptions.</p>' : ''}
      <p class="err" id="delErr"></p>
      <button class="pill wide" id="delGo">Delete my account</button>
      <button class="link" data-close style="justify-self:center">Keep it</button>`);
    $('#delGo').onclick = async () => {
      $('#delGo').disabled = true;
      try { await api('DELETE', '/me'); } catch (e) { $('#delGo').disabled = false; $('#delErr').textContent = errorCopy(e); return; }
      dropToken();
      me = null;
      Object.assign(onb, { step: 0, name: '', birth: '', areas: [], tone: 'gentle', reversals: false, profile: null });
      Object.assign(draft, { question: '', topic: null, areas: null, note: '' });
      closeSheet(true);
      toast('Your account is deleted.');
      openOnboarding(0);
    };
  }

  /* ---------- follow-up questions ---------- */
  const fuBlock = (f) => `<section class="glass panel stack fu" data-id="${esc(f.id)}">
      <p class="lede"><em>${esc(f.situation)}</em></p>
      <div class="cardtext"><div class="cardwrap">${flipCard(f.cards[0])}</div><div class="body"><p class="label">the clarifier</p><p class="who">${esc(f.cards[0].name)}${f.cards[0].reversed ? ', reversed' : ''}</p><p class="txt" data-f="CARD_1"></p></div></div>
      <p class="h2" data-f="TITLE"></p>
      <p class="txt" data-f="READING"></p>
      <ul class="list" data-f="IF_THEN" data-list></ul>
      <div><p class="label">one thing to do</p><p class="txt" data-f="DO"></p></div>
    </section>`;

  // Streams one follow-up into its block (or fills it at once when it is done).
  function playFollowup(el, f, ctl) {
    const flip = $('.flip', el);
    if (f.status !== 'streaming') { flip.classList.add('open'); fill(el, f.fields, null); return; }
    setTimeout(() => flip.classList.add('open'), 250);
    let fields = {};
    let live = null;
    streamReading(f.id, (event, data) => {
      if (ctl.signal.aborted) return;
      if (event === 'field_start') live = data.label;
      else if (event === 'delta') { fields[data.label] = (fields[data.label] || '') + data.text; live = data.label; }
      else if (event === 'field_end') { fields[data.label] = data.text; live = null; }
      else if (event === 'reset') { fields = {}; $$('[data-f]', el).forEach((x) => { x.textContent = ''; }); }
      else if (event === 'done') { fill(el, data.reading.fields, null); return; }
      fill(el, fields, live);
    }, ctl.signal).catch((e) => {
      // Said, not hidden: an empty block looked like a reading that never came (audit 25 Nov 2026).
      if (ctl.signal.aborted) return;
      const txt = $('[data-f="READING"]', el);
      if (!txt.textContent) txt.textContent = e?.code === 'offline' ? errorCopy(e) : 'This follow-up could not be loaded. Open the reading again to see it.';
    });
  }

  function wireFollowups(r, ctl) {
    const list = $('#fuList');
    // Free: one follow-up. When it is used, the button opens Plus instead.
    const left = (n, limit = r.followups_limit ?? 3) => {
      const locked = SELL_PLUS && !n && limit < 3;
      $('#fuLeft').textContent = locked ? 'Your free follow-up is used. Plus gives you three on every reading.'
        : n ? `${n} of ${limit} follow-up${limit > 1 ? 's' : ''} left for this reading.` : 'No follow-ups left. Start a new reading for more.';
      $('#fuGo').disabled = !n && !locked;
      $('#fuQ').disabled = !n;
      $('#fuGo').dataset.plus = locked ? '1' : '';
      if (locked) $('#fuGo').innerHTML = 'Ask more with Plus <span class="spark">✦</span>';
    };
    for (const f of r.followups ?? []) {
      list.insertAdjacentHTML('beforeend', fuBlock(f));
      playFollowup(list.lastElementChild, f, ctl);
    }
    left(r.followups_left ?? 0);
    $('#fuGo').onclick = async () => {
      if ($('#fuGo').dataset.plus) return openPlus('followups_3', () => openReading(r.id));
      const q = $('#fuQ').value.trim();
      if (!q) { $('#fuErr').textContent = 'Write your follow-up first.'; return; }
      $('#fuErr').textContent = '';
      $('#fuGo').disabled = true;
      try {
        const res = await api('POST', `/readings/${r.id}/followups`, { question: q });
        $('#fuQ').value = '';
        const f = { id: res.reading_id, situation: q, cards: res.cards, status: 'streaming', fields: {} };
        list.insertAdjacentHTML('beforeend', fuBlock(f));
        const el = list.lastElementChild;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        playFollowup(el, f, ctl);
        celebrate(res.unlocks);
        left(res.followups_left, r.followups_limit);
      } catch (e) {
        $('#fuGo').disabled = false;
        if (e.code === 'plus_required') { left(0, 1); openPlus('followups_3', () => openReading(r.id)); return; }
        $('#fuErr').textContent = e.code === 'reading_not_ready' ? 'Wait for the reading to finish first.' : e.code === 'followup_limit' ? e.message : errorCopy(e);
      }
    };
  }

  function openReading(id) {
    beginReading(id).show();
  }

  /* ---------- deck ---------- */
  async function openDeck() {
    views.deck.innerHTML = header();
    show('deck');
    let p;
    try { p = await api('GET', '/progress'); } catch (e) {
      if (e.code === 'unauthorized') return openOnboarding();
      views.deck.insertAdjacentHTML('beforeend', `<div class="glass panel" style="margin-top:20px">${esc(errorCopy(e))} <button class="link" id="retryDeck">Try again</button></div>`);
      $('#retryDeck').onclick = openDeck;
      return;
    }
    const next = p.next_rank ? `${p.next_rank.name} at ${p.next_rank.at} cards` : 'the whole deck is yours';
    const suits = [['major', 'Majors', 22], ['cups', 'Cups', 14], ['wands', 'Wands', 14], ['swords', 'Swords', 14], ['pentacles', 'Pentacles', 14]];
    views.deck.innerHTML = `${header()}
      <div class="reveal stack" style="margin-top:22px">
        <p class="label">your deck</p>
        <h1 class="h1">${esc(p.rank)} <em>of Cups</em></h1>
        <p class="small">${p.seen} of ${p.total} cards seen · ${esc(next)}</p>
        <div class="stats">
          <div class="glass stat"><b>${p.streak}</b><span class="small">day streak</span></div>
          <div class="glass stat"><b>${p.wishes_done}</b><span class="small">wishes</span></div>
        </div>
        <div class="bento">${suits.map(([k, l, n], i) => {
          const seen = p.by_suit[k] || 0;
          return `<div class="suit glow${i === 0 ? ' wide' : ''}" data-suit="${k}"><p class="label">${l}</p><p class="num">${seen}<small> / ${n}</small></p><div class="ruler">${Array.from({ length: n }, (_, j) => `<i class="${j < seen ? 'on' : ''}"></i>`).join('')}</div></div>`;
        }).join('')}</div>
        <div id="month"></div>
        <p class="label sec-title">your readings</p>
        <div class="plans" id="hist"><p class="small">…</p></div>
        <p class="label sec-title">all 78 cards</p>
        <div class="grid78">${p.cards.map((c) => (c.seen ? `<div title="${esc(nameOf(c.id))}">${face(c.id)}</div>` : '<div class="locked" title="not seen yet">?</div>')).join('')}</div>
      </div>`;
    loadHistory();
  }

  // Free: the last 30 days, and the counts of last month. Plus: all of it.
  async function loadHistory() {
    let h; let m;
    try { [h, m] = await Promise.all([api('GET', '/history'), api('GET', '/recap')]); } catch { $('#hist').innerHTML = '<p class="small">Your readings could not load.</p>'; return; }
    const MODE = { question: 'question', open: 'just drawn', planner: 'plan', null: 'reading' };
    $('#hist').innerHTML = (h.readings.length ? h.readings.slice(0, 30).map((r) => `<button class="glass plan" data-r="${esc(r.id)}"><span><span class="h3" style="font-size:19px">${esc(r.title || 'Your reading')}</span><br><span class="small">${esc(MODE[r.mode] ?? 'reading')} · ${r.cards.length} card${r.cards.length > 1 ? 's' : ''}</span></span><span class="small">${esc(shortDate(r.date))}</span></button>`).join('') : '<p class="small">Your readings will gather here.</p>')
      + (h.hidden && SELL_PLUS ? `<button class="link" id="histMore">${h.hidden} older reading${h.hidden > 1 ? 's' : ''} with Plus</button>` : '');
    $$('#hist .plan').forEach((b) => b.addEventListener('click', () => openReading(b.dataset.r)));
    if (h.hidden && SELL_PLUS) $('#histMore').onclick = () => openPlus('history_full', openDeck);
    if (!m.readings) return;
    const name = new Date(`${m.month}-15T12:00:00`).toLocaleDateString('en-GB', { month: 'long' });
    $('#month').innerHTML = `<section class="glass panel stack"><p class="label">${esc(name)} in cards</p>
      <p class="h3">${m.readings} reading${m.readings > 1 ? 's' : ''} on ${m.days} day${m.days > 1 ? 's' : ''}.</p>
      ${m.locked ? (SELL_PLUS ? '<button class="link" id="monthMore">See the whole month with Plus</button>' : '')
        : `${m.returning.length ? `<p class="small">Came back to you: ${m.returning.slice(0, 3).map((c) => `${esc(c.name)} (${c.times}×)`).join(', ')}.</p>` : ''}
           <p class="small">${m.new_cards} new card${m.new_cards === 1 ? '' : 's'} · ${m.wishes_done} wish${m.wishes_done === 1 ? '' : 'es'} done</p>`}</section>`;
    if (m.locked && SELL_PLUS) $('#monthMore').onclick = () => openPlus('month_recap', openDeck);
  }

  /* ---------- you ---------- */
  async function openMe() {
    views.me.innerHTML = header();
    show('me');
    try { me = await api('GET', '/me'); } catch (e) {
      if (e.code === 'unauthorized') return openOnboarding();
      views.me.insertAdjacentHTML('beforeend', `<div class="glass panel" style="margin-top:20px">${esc(errorCopy(e))} <button class="link" id="retryMe">Try again</button></div>`);
      $('#retryMe').onclick = openMe;
      return;
    }
    const fig = (id, cap) => `<figure>${face(id)}<figcaption><b>${esc(nameOf(id))}</b>${cap}</figcaption></figure>`;
    const cards = me.zodiac
      ? `<div class="yourcards">${fig(me.zodiac.card, `${esc(me.zodiac.sign)}, your sign`)}${fig(me.zodiac.decan_card, 'your decan card')}${me.birth_cards.map((id, i) => fig(id, i === 0 ? 'birth card' : 'soul card')).join('')}${fig(me.year_card, `your ${new Date().getFullYear()}`)}</div>`
      : '<p class="small">Add your birth date to get your own cards.</p>';
    views.me.innerHTML = `${header()}
      <div class="reveal stack" style="margin-top:22px">
        <p class="label">you</p>
        <h1 class="h1"><em>${esc(me.name || 'You')}</em></h1>
        <section class="glass panel stack">${cards}</section>
        <p class="label sec-title">date of birth</p>
        <div class="glass field"><input id="mBirth" type="date" min="1900-01-01" max="${new Date().toISOString().slice(0, 10)}" aria-label="Date of birth" value="${esc(me.birth_date ?? '')}"></div>
        <p class="label sec-title">parts of life</p>
        <div class="chips small-chips" id="mAreas">${AREAS.map(([k, l]) => `<button class="chip" data-a="${k}" aria-pressed="${me.areas.includes(k)}">${l}</button>`).join('')}</div>
        <p class="label sec-title">how the cards speak</p>
        <div class="glass seg" role="group" aria-label="Tone"><button data-tone="gentle" aria-pressed="${me.tone === 'gentle'}">Gently</button><button data-tone="direct" aria-pressed="${me.tone === 'direct'}">Plainly</button></div>
        <div class="switch" style="padding:10px 2px"><div><p class="h3">Reversed cards</p><p class="small">A blocked or inner side.</p></div><button class="toggle" role="switch" id="mRev" aria-checked="${me.reversals}" aria-label="Reversed cards"></button></div>
        <div class="switch" style="padding:10px 2px"><div><p class="h3">Readings by AI</p><p class="small">Claude, an AI by Anthropic, writes your readings from your question, first name, sign, the cards of your birth date and the cards you draw. Off: the card meanings alone.</p></div><button class="toggle" role="switch" id="mAi" aria-checked="${me.ai_consent !== false}" aria-label="Readings by AI"></button></div>
        ${SELL_PLUS || isPlus() ? `<p class="label sec-title">plus</p>
        <section class="glass panel stack"><p class="h3">${isPlus() ? (me.trial ? 'Plus, free trial' : 'Plus') : 'Free'}</p>
          <p class="small">${isPlus() ? (me.trial ? `Your free trial ends on ${esc(longDate(me.renews_at ?? me.ends_at))}.` : me.renews_at ? `Renews on ${esc(longDate(me.renews_at))}.` : `Ends on ${esc(longDate(me.ends_at))}.`) : 'Your daily reading is free, always. Plus adds five-card spreads, longer plans and your whole history.'}</p>
          <button class="link" id="mPlus">${isPlus() ? 'Manage subscription' : 'See Plus'}</button></section>` : ''}
        ${REMINDERS ? `<p class="label sec-title">reminders</p>
        ${me.notifications.paused ? '<p class="small">We paused your reminders since you haven\'t opened them. Pick a time to turn them back on.</p>' : ''}
        <div class="glass seg" role="group" aria-label="Daily reminder">${[[null, 'Off'], ['08:00', 'Morning'], ['20:00', 'Evening']].map(([v, l]) => `<button data-daily="${v ?? ''}" aria-pressed="${(me.notifications.daily ?? null) === v && !(v && me.notifications.paused)}">${l}</button>`).join('')}</div>
        <p class="hint">One a day at most, never between ${esc(me.notifications.quiet[0])} and ${esc(me.notifications.quiet[1])}. Not sent once you've read.</p>
        ${[['deep', 'Go deeper', 'Once a week, after you read: an invitation to go deeper.'], ['planner', 'Planner endings', 'When a week plan ends.'], ['monthly', 'Your month in cards', 'On the 1st of each month.'], ['offers', 'Offers', 'Now and then, a lower price for Plus.']].map(([k, h, d]) => `<div class="switch" style="padding:10px 2px"><div><p class="h3">${h}</p><p class="small">${d}</p></div><button class="toggle" role="switch" data-n="${k}" aria-checked="${me.notifications[k]}" aria-label="${h}"></button></div>`).join('')}` : ''}
        <button class="link" id="mIntro" style="justify-self:center">See the introduction again</button>
        <p class="label sec-title">account</p>
        ${(() => {
          const links = [...legalLinks(), CFG.supportEmail && `<a href="mailto:${esc(CFG.supportEmail)}" class="link sm">Contact us</a>`].filter(Boolean);
          return links.length ? `<p class="small center">${links.join(' · ')}</p>` : '';
        })()}
        <button class="link" id="mDelete" style="justify-self:center">Delete my account</button>
      </div>`;
    const save = async (patch) => {
      try { me = await api('PUT', '/me', patch); toast('Saved'); return true; } catch (e) { toast(esc(errorCopy(e))); return false; }
    };
    $('#mBirth').addEventListener('change', async (e) => { if (await save({ birth_date: e.target.value || null })) openMe(); });
    $$('#mAreas .chip').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.a;
      const areas = me.areas.includes(a) ? me.areas.filter((x) => x !== a) : [...me.areas, a];
      b.setAttribute('aria-pressed', String(areas.includes(a)));
      save({ areas });
    }));
    $$('[data-tone]', views.me).forEach((b) => b.addEventListener('click', () => {
      $$('[data-tone]', views.me).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      save({ tone: b.dataset.tone });
    }));
    $('#mRev').addEventListener('click', (e) => {
      const on = e.currentTarget.getAttribute('aria-checked') !== 'true';
      e.currentTarget.setAttribute('aria-checked', String(on));
      save({ reversals: on });
    });
    $('#mIntro').onclick = () => openOnboarding(0);
    $('#mDelete').onclick = deleteAccount;
    $('#mAi').addEventListener('click', (e) => {
      const on = e.currentTarget.getAttribute('aria-checked') !== 'true';
      e.currentTarget.setAttribute('aria-checked', String(on));
      save({ ai_consent: on });
    });
    if ($('#mPlus')) $('#mPlus').onclick = () => openPlus('me', openMe);
    const saveNotif = async (patch) => {
      try { me.notifications = await api('PUT', '/me/notifications', patch); toast('Saved'); } catch (e) { toast(esc(errorCopy(e))); }
    };
    $$('[data-daily]', views.me).forEach((b) => b.addEventListener('click', async () => {
      $$('[data-daily]', views.me).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      await saveNotif({ daily: b.dataset.daily || null });
      if (b.dataset.daily) window.NineStore?.requestPush?.();
    }));
    $$('[data-n]', views.me).forEach((b) => b.addEventListener('click', () => {
      const on = b.getAttribute('aria-checked') !== 'true';
      b.setAttribute('aria-checked', String(on));
      saveNotif({ [b.dataset.n]: on });
    }));
  }

  // `?r=<reading id>` opens that reading (the server checks it is yours).
  const linked = qs.get('r');
  if (linked) {
    // Drop r from the address so a reload does not open it again.
    qs.delete('r');
    history.replaceState(null, '', `${location.pathname}${qs.toString() ? `?${qs}` : ''}`);
  }
  loadToken().finally(() => { if (token && linked) openReading(linked); else openHome(); });
})();
