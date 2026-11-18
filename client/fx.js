/* Nine of Cups: the visual effects (research/visual-effects/REPORT.md, tried in lab.html).
   Paper Shaders (vendor/paper-shaders.js, Apache-2.0). Every effect is one WebGL canvas, and phones allow
   few, so: the background stays, the moments (rays, veil, ring, rank) close as soon as they end, and the
   card back is drawn once and kept as a picture. Reduced motion: only the still card back, the rest is off.
   No WebGL, or no Paper Shaders: every call is a no-op and the CSS look stays. */
(() => {
  'use strict';
  const P = window.PaperShaders;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ok = !!P && (() => {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      return !!gl;
    } catch { return false; }
  })();
  const moving = ok && !reduced;

  const PINK = '#E05A9B', ROSE = '#B3266F', WINE = '#6A0F44', PLUM = '#3A1238', BASE = '#160A1C', DEEP = '#050207', CARD = '#1A0A22';
  const CLEAR = '#00000000';

  const C = (s) => P.getShaderColorFromString(s);
  const colors = (list) => ({ u_colors: list.map(C), u_colorsCount: list.length });
  const noise = ok ? P.getShaderNoiseTexture() : null;
  const noiseReady = noise ? noise.decode().catch(() => {}) : Promise.resolve();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const frames = (n) => new Promise((r) => { const f = () => (--n ? requestAnimationFrame(f) : r()); requestAnimationFrame(f); });

  function sizing(o = {}) {
    const s = { ...P.defaultObjectSizing, ...o };
    return {
      u_fit: P.ShaderFitOptions[s.fit], u_scale: s.scale, u_rotation: s.rotation, u_offsetX: s.offsetX, u_offsetY: s.offsetY,
      u_originX: s.originX, u_originY: s.originY, u_worldWidth: s.worldWidth, u_worldHeight: s.worldHeight,
    };
  }
  async function mount(el, name, uniforms, { speed = 1, frame = 0, size = {}, keep = false } = {}) {
    await noiseReady;
    return new P.ShaderMount(el, P[`${name}FragmentShader`], { ...uniforms, ...sizing(size) },
      keep ? { preserveDrawingBuffer: true } : undefined, speed, frame);
  }
  const dispose = (m) => { try { m?.dispose(); } catch { /* already gone */ } };
  // A layer that fades out, then lets its shader go and leaves the page.
  async function fadeAway(layer, m, ms) {
    layer.classList.remove('on');
    await wait(ms);
    dispose(m);
    layer.remove();
  }
  const layer = (cls) => { const d = document.createElement('div'); d.className = `fx ${cls}`; d.setAttribute('aria-hidden', 'true'); return d; };
  const noop = () => {};

  /* The living background: low and dark, plum with a slow wine light in it. */
  function background(el) {
    if (!moving || !el) return false;
    mount(el, 'meshGradient', {
      ...colors([DEEP, WINE, BASE, PLUM, DEEP]), u_distortion: 0.85, u_swirl: 0.35, u_grainMixer: 0.2, u_grainOverlay: 0.1,
    }, { speed: 0.18, size: { fit: 'cover' } }).catch(noop);
    return true;
  }

  /* The card back: a ring of smoke, like a cup seen from above. Drawn once, then only a picture. */
  async function cardBack() {
    if (!ok) return;
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;left:-2000px;top:0;width:300px;height:504px;pointer-events:none;';
    document.body.append(host);
    try {
      const m = await mount(host, 'smokeRing', {
        u_colorBack: C(CARD), ...colors([`${PINK}b0`, `${ROSE}a0`, `${WINE}c0`, PLUM]),
        u_noiseScale: 2.6, u_noiseIterations: 8, u_radius: 0.3, u_thickness: 0.65, u_innerShape: 0.9, u_noiseTexture: noise,
      }, { speed: 0, frame: 4000, keep: true, size: { fit: 'contain', scale: 1.3, offsetX: -0.1, offsetY: -0.25 } });
      await frames(2); // the canvas gets its size
      m.setFrame(4000); // draws now
      const url = host.querySelector('canvas').toDataURL('image/webp', 0.9);
      dispose(m);
      if (url.length > 2000) {
        document.documentElement.style.setProperty('--cback-img', `url(${url})`);
        document.documentElement.classList.add('fx-backs');
      }
    } catch { /* the CSS back stays */ }
    host.remove();
  }

  /* Rays of pink light behind the cards while they turn over. Returns stop(). */
  function rays(host) {
    if (!moving || !host) return noop;
    const el = layer('fx-rays');
    host.classList.add('fx-host');
    host.prepend(el);
    let m = null, stopped = false;
    mount(el, 'godRays', {
      u_colorBack: C(CLEAR), u_colorBloom: C(PINK), ...colors([`${PINK}66`, `${WINE}99`, '#F7F1F544']),
      u_density: 0.2, u_spotty: 0.45, u_midSize: 0.3, u_midIntensity: 0.5, u_intensity: 0.55, u_bloom: 0.3, u_noiseTexture: noise,
    }, { speed: 0.5 }).then((x) => {
      m = x;
      if (stopped) { dispose(m); el.remove(); return; }
      requestAnimationFrame(() => el.classList.add('on'));
    }).catch(() => el.remove());
    return () => {
      if (stopped) return;
      stopped = true;
      if (m) { el.classList.add('slow'); fadeAway(el, m, 1300); }
    };
  }

  /* A glowing contour on a card while the reading has not started yet. Returns stop(). */
  function ring(card) {
    if (!moving || !card) return noop;
    const el = layer('fx-ring');
    card.append(el);
    let m = null, stopped = false;
    mount(el, 'pulsingBorder', {
      u_colorBack: C(CLEAR), ...colors([PINK, ROSE, '#F7F1F5cc']),
      u_roundness: 0.2, u_thickness: 0.06, u_softness: 0.9, u_intensity: 0.35, u_bloom: 0.5,
      u_spots: 4, u_spotSize: 0.6, u_pulse: 0.35, u_smoke: 0.25, u_smokeSize: 0.4,
      u_marginLeft: 0.02, u_marginRight: 0.02, u_marginTop: 0.015, u_marginBottom: 0.015,
      u_aspectRatio: P.PulsingBorderAspectRatios.auto, u_noiseTexture: noise,
    }, { speed: 0.7 }).then((x) => {
      m = x;
      if (stopped) { dispose(m); el.remove(); return; }
      requestAnimationFrame(() => el.classList.add('on'));
    }).catch(() => el.remove());
    return () => {
      if (stopped) return;
      stopped = true;
      if (m) fadeAway(el, m, 600);
    };
  }

  /* Fluted glass over a painted card that clears as the reading comes in.
     Returns {progress(k 0..1), clear(), drop()}: clear() eases out the rest, drop() removes it at once. */
  const VEIL = { u_distortion: 0.9, u_blur: 0.45, u_shadows: 0.3, u_highlights: 0.12, u_edges: 0.3 };
  function veil(card, src) {
    const none = { progress: noop, clear: noop, drop: noop };
    if (!moving || !card || !src) return none;
    const el = layer('fx-veil on');
    card.querySelector('.pic')?.after(el);
    let m = null, gone = false, k = 0, raf = 0, shown = 0;
    const set = (v) => { shown = v; m?.setUniforms(Object.fromEntries(Object.entries(VEIL).map(([key, x]) => [key, x * (1 - v)]))); };
    // Eases towards k, so the clearing stays smooth however the text arrives.
    const tick = () => {
      raf = 0;
      if (gone || !m) return;
      const next = shown + Math.min(0.02, Math.max(0, k - shown));
      set(next);
      if (next < 1 && next < k) raf = requestAnimationFrame(tick);
      else if (next >= 1) drop();
    };
    const drop = () => { if (gone) return; gone = true; cancelAnimationFrame(raf); dispose(m); el.remove(); };
    const img = new Image();
    img.src = src;
    img.decode().then(() => (gone ? null : mount(el, 'flutedGlass', {
      u_image: img, u_colorBack: C(CLEAR), u_colorShadow: C('#0C0610'), u_colorHighlight: C('#F7F1F5'),
      u_size: 0.55, u_angle: 0, u_shift: 0, u_stretch: 0,
      u_distortionShape: P.GlassDistortionShapes.prism, u_shape: P.GlassGridShapes.lines,
      u_marginLeft: 0, u_marginRight: 0, u_marginTop: 0, u_marginBottom: 0, u_grainMixer: 0.1, u_grainOverlay: 0.06, ...VEIL,
    }, { speed: 0, size: { fit: 'cover' } }))).then((x) => {
      if (!x) return;
      if (gone) { dispose(x); return; }
      m = x;
      set(shown);
      if (k > shown && !raf) raf = requestAnimationFrame(tick);
    }).catch(drop);
    return {
      progress(v) { k = Math.max(k, Math.min(1, v)); if (m && !raf) raf = requestAnimationFrame(tick); },
      clear() { this.progress(1); },
      drop,
    };
  }

  /* A new rank: a whole moment, pink light gathering behind the title. Returns false when not shown. */
  function rank(name, app) {
    if (!moving || !app) return false;
    const el = document.createElement('div');
    el.className = 'fx-rank';
    el.setAttribute('role', 'status');
    el.innerHTML = `<div class="fx blobs" aria-hidden="true"></div><div class="fx-rank-title"><small>A new rank</small><b></b><span>tap to go on</span></div>`;
    el.querySelector('b').textContent = `${name} of Cups`;
    app.append(el);
    let m = null, done = false;
    const close = async () => {
      if (done) return;
      done = true;
      el.classList.remove('on');
      await wait(700);
      dispose(m);
      el.remove();
    };
    el.addEventListener('click', close);
    mount(el.querySelector('.blobs'), 'metaballs', {
      u_colorBack: C(CLEAR), ...colors([PINK, ROSE, WINE, PLUM]), u_count: 12, u_size: 0.6, u_noiseTexture: noise,
    }, { speed: 0.6, size: { scale: 0.9 } }).then((x) => { m = x; if (done) dispose(m); }).catch(noop);
    requestAnimationFrame(() => el.classList.add('on'));
    setTimeout(close, 4500);
    return true;
  }

  window.NineFX = { ok, moving, background, cardBack, rays, ring, veil, rank };
})();
