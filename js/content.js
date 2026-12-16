// Builds every panel from window.PORTFOLIO_DATA (js/data.js).
// Runs before orbit.js and before the first paint, so the content is in
// place from the start and never changes while the planets animate.
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error('js/data.js did not load: no content to show.');
    return;
  }

  // ---------- helpers ----------
  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Only real web/mail links become hrefs; anything else is dropped.
  const safeUrl = (u) => (/^(https?:|mailto:)/i.test(u || '') ? u : '');
  const when = (value, html) => (value ? html : '');
  const list = (items, fn) => (items || []).map(fn).join('');
  // The "02 / experience" label is filled in by orbit.js from the planet order.
  const heading = (title) => `<div class="eyebrow"></div><h2 class="section-title">${esc(title)}</h2>`;
  const linkButtons = (links) =>
    list(links, (l) =>
      when(safeUrl(l.url), `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
    );

  // ---------- sections ----------
  const sections = {
    about: ({ about: a }) => {
      const status = [a.status, a.location].filter(Boolean).join(' · ');
      return `
        <div class="stack stack--24">
          ${when(status, `<div class="pill"><span class="dot"></span>${esc(status)}</div>`)}
          <h1 class="hero-title">${esc(a.name)} <span class="accent-glow">${esc(a.nameHighlight)}</span></h1>
          <div class="about">
            ${when(a.photo, `<img class="about__photo" src="${esc(a.photo)}" alt="Portrait of ${esc(a.name)} ${esc(a.nameHighlight)}">`)}
            <div class="about__text">
              ${when(a.lead, `<p class="lead">${esc(a.lead)}</p>`)}
              ${when(a.bio, `<p class="body">${esc(a.bio)}</p>`)}
            </div>
          </div>
          <div class="actions">
            <button type="button" class="btn btn--primary" data-go="experience">View experience</button>
            <button type="button" class="btn btn--ghost" data-go="contact">Get in touch</button>
          </div>
        </div>`;
    },

    experience: ({ experience: e }) => `
      <div class="stack stack--20">
        ${heading(e.title)}
        <ol class="timeline">
          ${list(
            e.items,
            (x) => `
            <li class="entry">
              <div class="entry__head"><h3 class="entry__role">${esc(x.role)}</h3><span class="entry__years">${esc(x.years)}</span></div>
              <div class="entry__company">${when(x.logo, `<img src="${esc(x.logo)}" alt="">`)}${esc(x.company)}</div>
              ${when(x.description, `<p class="entry__desc">${esc(x.description)}</p>`)}
            </li>`
          )}
        </ol>
      </div>`,

    research: ({ research: r }) => `
      <div class="stack stack--20">
        ${heading(r.title)}
        <div class="stack stack--14">
          ${list(r.items, (p) => {
            const url = safeUrl(p.url);
            const tag = url ? 'a' : 'article';
            const href = url ? ` href="${esc(url)}" target="_blank" rel="noopener"` : '';
            const kind = [p.kind, p.venue, p.year].filter(Boolean).join(' · ');
            return `
              <${tag} class="card paper"${href}>
                ${when(kind, `<div class="paper__kind">${esc(kind)}</div>`)}
                <h3 class="paper__title">${esc(p.title)}</h3>
                ${when(p.authors, `<div class="paper__authors">${esc(p.authors)}</div>`)}
                ${when(p.summary, `<p class="paper__summary">${esc(p.summary)}</p>`)}
                ${when(url, `<span class="paper__link">Read the full text ↗</span>`)}
              </${tag}>`;
          })}
        </div>
      </div>`,

    stack: ({ stack: s }) => `
      <div class="stack stack--20">
        ${heading(s.title)}
        <div class="terminal">
          <div class="terminal__bar"><span></span><span></span><span></span></div>
          <dl class="terminal__body">
            <div class="terminal__cmd"><span class="accent">$</span> skills --list</div>
            ${list(s.groups, (g) => `<div class="terminal__row"><dt>${esc(g.label)}</dt><dd>${esc(g.items.join(', '))}</dd></div>`)}
          </dl>
        </div>
      </div>`,

    education: ({ education: e }) => `
      <div class="stack stack--20">
        ${heading(e.title)}
        ${list(
          e.items,
          (x) => `
          <div class="card edu">
            ${when(x.logo, `<div class="edu__logo"><img src="${esc(x.logo)}" alt="${esc(x.institution)} logo"></div>`)}
            <div class="edu__text">
              <div class="edu__name">${esc(x.institution)}</div>
              ${when(x.degree, `<div class="edu__degree">${esc(x.degree)}</div>`)}
            </div>
            ${when(x.years, `<div class="chip">${esc(x.years)}</div>`)}
          </div>`
        )}
      </div>`,

    arena: ({ arena: a }) => `
      <div class="stack stack--20">
        ${heading(a.title)}
        ${when(a.links && a.links.length, `<div class="links">${linkButtons(a.links)}</div>`)}
        <div class="stats">
          ${list(a.stats, (s) => `<div class="stat"><div class="stat__num">${esc(s.value)}</div><div class="stat__label">${esc(s.label)}</div></div>`)}
        </div>
      </div>`,

    contact: ({ contact: c }) => `
      <div class="stack stack--26 stack--start">
        <div class="eyebrow"></div>
        <h2 class="contact-title">${esc(c.title)} <span class="accent-glow">${esc(c.highlight)}</span></h2>
        ${when(c.email, `<a class="btn btn--primary" href="mailto:${esc(c.email)}">${esc(c.email)}</a>`)}
        <div class="links">${linkButtons(c.links)}</div>
      </div>`,
  };

  // ---------- render ----------
  document.querySelector('.topbar__logo').textContent = `<${data.site.logo} />`;
  document.querySelector('.topbar__headline').textContent = data.site.headline;

  Object.entries(sections).forEach(([slug, render]) => {
    const el = document.querySelector(`.panel[data-section="${slug}"]`);
    if (el) el.innerHTML = render(data);
  });
})();
