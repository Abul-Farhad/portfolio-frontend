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
  const formatUrlDisplay = (url) => String(url || '').replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/, '');
  const ICONS = {
    mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    link: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  };
  const channelIcon = (label) => ICONS[String(label || '').toLowerCase()] || ICONS.link;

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

    contact: ({ about: a = {}, contact: c }) => {
      const status = [a.status, a.location].filter(Boolean).join(' · ');
      const validLinks = (c.links || []).filter((l) => safeUrl(l.url));
      return `
        <div class="stack stack--24 contact">
          <div class="contact__head">
            <div class="eyebrow"></div>
            <h2 class="contact-title">${esc(c.title)} ${when(c.highlight, `<span class="accent-glow">${esc(c.highlight)}</span>`)}</h2>
            ${when(c.subtitle, `<p class="body contact__sub">${esc(c.subtitle)}</p>`)}
          </div>

          <div class="contact__card">
            <div class="contact__top">
              <div class="contact__bar" aria-hidden="true"><span></span><span></span><span></span></div>
              ${when(status, `<div class="contact__status"><span class="dot"></span>${esc(status)}</div>`)}
            </div>

            <div class="contact__channels">
              ${when(
                c.email,
                `<div class="channel channel--email">
                  <div class="channel__info">
                    <span class="channel__icon" aria-hidden="true">${ICONS.mail}</span>
                    <div class="channel__text">
                      <span class="channel__label">email · direct</span>
                      <a class="channel__value" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
                    </div>
                  </div>
                  <div class="channel__actions">
                    <a class="btn btn--primary btn--sm" href="mailto:${esc(c.email)}">Send email ↗</a>
                    <button type="button" class="btn btn--ghost btn--sm" data-copy-email="${esc(c.email)}" aria-label="Copy email address ${esc(c.email)}">
                      ${ICONS.copy}
                      <span data-copy-label>Copy</span>
                    </button>
                  </div>
                </div>`
              )}
              ${list(
                validLinks,
                (l) => `
                <a class="channel channel--link" href="${esc(l.url)}" target="_blank" rel="noopener">
                  <div class="channel__info">
                    <span class="channel__icon" aria-hidden="true">${channelIcon(l.label)}</span>
                    <div class="channel__text">
                      <span class="channel__label">${esc(l.label)} · profile</span>
                      <span class="channel__value">${esc(formatUrlDisplay(l.url))}</span>
                    </div>
                  </div>
                  <span class="channel__cta">Connect <span aria-hidden="true">↗</span></span>
                </a>`
              )}
            </div>
          </div>
        </div>`;
    },
  };

  // ---------- render ----------
  document.querySelector('.topbar__logo').textContent = `<${data.site.logo} />`;
  document.querySelector('.topbar__headline').textContent = data.site.headline;

  Object.entries(sections).forEach(([slug, render]) => {
    const el = document.querySelector(`.panel[data-section="${slug}"]`);
    if (el) el.innerHTML = render(data);
  });

  // Copy email button feedback
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    let timer;
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail;
      const label = btn.querySelector('[data-copy-label]');
      if (!email || !label) return;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      clearTimeout(timer);
      btn.classList.add('is-copied');
      label.textContent = 'Copied!';
      timer = setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = 'Copy';
      }, 2000);
    });
  });
})();
