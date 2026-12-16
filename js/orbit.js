// Orbit navigation: one planet per section circles the sun; the active one
// swings to the front and its panel (matched by data-section) fades in.
// To add a section: add a planet here and a <section data-section="..."> in index.html.
(function () {
  const PLANETS = [
    { name: 'About', color: '#4fb3bf' },
    { name: 'Experience', color: '#e07aa0', ring: '#f3d59a' },
    { name: 'Research', color: '#5d7fd8', moon: '#cfd8f2' },
    { name: 'Stack', color: '#c46a2d', bands: true },
    { name: 'Education', color: '#9a6bb5' },
    { name: 'Arena', color: '#ece0b8', craters: true },
    { name: 'Contact', color: '#f08a4b', ring: '#4fb3bf' },
  ].map((p) => ({ ...p, slug: p.name.toLowerCase() }));
  const N = PLANETS.length;
  const STEP = 360 / N;
  const RADIUS = 400;

  const stage = document.getElementById('orbit-stage');
  const panels = PLANETS.map((p) => document.querySelector(`.panel[data-section="${p.slug}"]`));
  const counter = document.getElementById('counter');
  const dotsEl = document.getElementById('dots');

  // `turn` is unbounded so planets always rotate the short way round.
  let turn = 0;
  const active = () => ((turn % N) + N) % N;
  const pad = (i) => String(i + 1).padStart(2, '0');
  const indexOf = (slug) => PLANETS.findIndex((p) => p.slug === slug);

  // Shared with content.js: "03 / work" style labels follow the planet order.
  window.sectionEyebrow = (slug) => `${pad(indexOf(slug))} / ${slug}`;
  panels.forEach((el, i) => {
    const eyebrow = el && el.querySelector('.eyebrow');
    if (eyebrow) eyebrow.textContent = window.sectionEyebrow(PLANETS[i].slug);
  });

  const planetEls = PLANETS.map((p, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'planet';
    wrap.style.setProperty('--planet', p.color);
    wrap.style.setProperty('--planet-glow', p.color + '55');
    if (p.ring) wrap.style.setProperty('--ring', p.ring);

    const ring = (front) =>
      p.ring ? `<div class="planet__ring${front ? ' planet__ring--front' : ''}"></div>` : '';
    const craters = p.craters
      ? '<div class="planet__crater" style="left:18px;top:20px;width:22px;height:22px"></div>' +
        '<div class="planet__crater" style="left:58px;top:46px;width:16px;height:16px"></div>' +
        '<div class="planet__crater" style="left:30px;top:66px;width:12px;height:12px"></div>'
      : '';

    wrap.innerHTML =
      `<button type="button" class="planet__btn" aria-label="Go to ${p.name}">` +
        `<div class="planet__body float">` +
          ring(false) +
          `<div class="planet__face${p.bands ? ' planet__face--bands' : ''}">${craters}</div>` +
          ring(true) +
          (p.moon ? `<div class="planet__moon" style="--moon:${p.moon}"></div>` : '') +
        `</div>` +
        `<div class="planet__label">${pad(i)} ${p.name}</div>` +
      `</button>`;
    wrap.querySelector('button').addEventListener('click', () => go(i));
    stage.appendChild(wrap);
    return wrap;
  });

  const dotEls = PLANETS.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Go to ' + p.name);
    b.innerHTML = '<span></span>';
    b.addEventListener('click', () => go(i));
    dotsEl.appendChild(b);
    return b;
  });

  function render() {
    const act = active();
    planetEls.forEach((el, i) => {
      const on = i === act;
      el.classList.toggle('is-active', on);
      el.style.transform = `rotate(${(i - turn) * STEP}deg) translateX(${RADIUS}px)`;
      el.firstChild.style.transform = `rotate(${(turn - i) * STEP}deg) scale(${on ? 1.7 : 1})`;
    });
    panels.forEach((el, i) => {
      if (!el) return;
      const on = i === act;
      if (on && !el.classList.contains('is-active')) el.scrollTop = 0;
      el.classList.toggle('is-active', on);
      el.toggleAttribute('inert', !on);
    });
    dotEls.forEach((el, i) => el.setAttribute('aria-current', String(i === act)));
    counter.textContent = `${pad(act)} / ${pad(N - 1)} · ${PLANETS[act].name}`;
  }

  // Move to planet k along the shortest arc.
  function go(k) {
    let d = (((k - active()) % N) + N) % N;
    if (d > N / 2) d -= N;
    if (d === 0) return;
    turn += d;
    render();
    history.replaceState(null, '', '#' + PLANETS[active()].slug);
  }

  document.getElementById('prev').addEventListener('click', () => go(active() - 1));
  document.getElementById('next').addEventListener('click', () => go(active() + 1));
  // Delegated, so buttons re-rendered by content.js keep working.
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]');
    const k = b ? indexOf(b.dataset.go) : -1;
    if (k >= 0) go(k);
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowRight') go(active() + 1);
    if (e.key === 'ArrowLeft') go(active() - 1);
  });

  // Fit the 700x900 orbit stage into the window without page scroll.
  const STAGE_W = 700;
  const STAGE_H = 900;
  const MIN_CONTENT_W = 420; // right column never narrower than this
  const VISIBLE_W = 580;     // stage width that still shows the active planet
  const root = document.documentElement.style;

  function layout() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let s, w, h, top;
    if (vw <= 720) {
      // Stacked: orbit strip on top, panel below.
      s = Math.min(vw / VISIBLE_W, 0.6);
      h = Math.min(STAGE_H * s, vh * 0.26);
      w = vw;
      top = h / 2 - (STAGE_H / 2) * s;
      root.setProperty('--orbit-h', h + 'px');
    } else {
      // Keep the top planet clear of the name/headline bar.
      const TOPBAR = 72;
      s = Math.min(1, (vh - TOPBAR) / STAGE_H, (vw - MIN_CONTENT_W) / VISIBLE_W);
      w = Math.min(STAGE_W * s, vw - MIN_CONTENT_W);
      top = TOPBAR + (vh - TOPBAR - STAGE_H * s) / 2;
      root.setProperty('--orbit-h', '100%');
    }
    root.setProperty('--orbit-scale', s);
    root.setProperty('--orbit-w', w + 'px');
    root.setProperty('--orbit-top', top + 'px');
  }
  layout();
  window.addEventListener('resize', layout);

  // Deep link: #work, #contact, ...
  const fromHash = () => indexOf(location.hash.slice(1));
  const start = fromHash();
  if (start > 0) turn = start;
  window.addEventListener('hashchange', () => {
    const k = fromHash();
    if (k >= 0) go(k);
  });
  // Entrance: every planet starts at the sun's centre, unrotated, then
  // fans out to its place while the first panel fades in.
  document.body.classList.add('no-anim');
  planetEls.forEach((el) => {
    el.style.transform = 'rotate(0deg) translateX(0px)';
    el.firstChild.style.transform = 'rotate(0deg) scale(1)';
  });
  document.body.offsetWidth; // commit the start state before animating
  document.body.classList.remove('no-anim');
  render();

  // content.js waits for this before touching the page, so the entrance
  // never competes with panels being rebuilt or images being decoded.
  window.orbitEntranceDone = new Promise((resolve) => setTimeout(resolve, 1200));
})();
