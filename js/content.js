// Loads the portfolio content from the backend and fills the panels.
// If the API can't be reached, the static content in index.html stays.
(function () {
  const API = window.PORTFOLIO_API;
  if (!API) return; // static mode: index.html already has the content

  const esc = (v) =>
    String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const media = (path) => (path ? API + path : '');
  const safeUrl = (u) => (/^(https?:|mailto:)/i.test(u || '') ? u : '');
  const panel = (slug) => document.querySelector(`.panel[data-section="${slug}"]`);
  const eyebrow = (slug) => `<div class="eyebrow">${esc(window.sectionEyebrow(slug))}</div>`;

  function renderAbout({ profile: p }) {
    const status = [p.status, p.location].filter(Boolean).join(' · ');
    panel('about').innerHTML = `
      <div class="stack stack--24">
        ${status ? `<div class="pill"><span class="dot"></span>${esc(status)}</div>` : ''}
        <h1 class="hero-title">${esc(p.name)} <span class="accent-glow">${esc(p.name_highlight)}</span></h1>
        <div class="about">
          ${p.photo_url ? `<img class="about__photo" src="${esc(media(p.photo_url))}" alt="Portrait of ${esc(p.name)} ${esc(p.name_highlight)}">` : ''}
          <div class="about__text">
            ${p.lead ? `<p class="lead">${esc(p.lead)}</p>` : ''}
            ${p.bio ? `<p class="body">${esc(p.bio)}</p>` : ''}
          </div>
        </div>
        <div class="actions">
          <button type="button" class="btn btn--primary" data-go="experience">View experience</button>
          <button type="button" class="btn btn--ghost" data-go="contact">Get in touch</button>
        </div>
      </div>`;
    document.querySelector('.topbar span:last-child').textContent = p.headline;
  }

  function renderStack({ skills }) {
    panel('stack').querySelector('.terminal__body').innerHTML =
      `<div class="terminal__cmd"><span class="accent">$</span> skills --list</div>` +
      skills.map((s) => `<div class="terminal__row"><dt>${esc(s.label)}</dt><dd>${esc(s.items.join(', '))}</dd></div>`).join('');
  }

  function renderEducation({ education }) {
    panel('education').querySelector('.stack').innerHTML = `
      ${eyebrow('education')}
      <h2 class="section-title">Where I studied</h2>
      ${education
        .map(
          (e) => `
        <div class="card edu">
          ${e.logo_url ? `<div class="edu__logo"><img src="${esc(media(e.logo_url))}" alt="${esc(e.institution)} logo"></div>` : ''}
          <div class="edu__text">
            <div class="edu__name">${esc(e.institution)}</div>
            ${e.degree ? `<div class="edu__degree">${esc(e.degree)}</div>` : ''}
          </div>
          ${e.period ? `<div class="chip">${esc(e.period)}</div>` : ''}
        </div>`
        )
        .join('')}`;
  }

  function renderArena({ achievements, profile }) {
    const link = panel('arena').querySelector('.arena-link');
    const icpc = safeUrl(profile.icpc);
    if (link) {
      link.hidden = !icpc;
      if (icpc) link.href = icpc;
    }
    panel('arena').querySelector('.stats').innerHTML = achievements
      .map((a) => `<div class="stat"><div class="stat__num">${esc(a.value)}</div><div class="stat__label">${esc(a.label)}</div></div>`)
      .join('');
  }

  function renderContact({ profile: p }) {
    const links = [
      ['linkedin', p.linkedin],
      ['github', p.github],
      ['icpc', p.icpc],
    ].filter(([, u]) => safeUrl(u));
    const stack = panel('contact').querySelector('.stack');
    stack.querySelector('.btn').outerHTML = p.email
      ? `<a class="btn btn--primary" href="mailto:${esc(p.email)}">${esc(p.email)}</a>`
      : '';
    stack.querySelector('.links').innerHTML = links
      .map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`)
      .join('');
  }

  function renderExperience({ experience = [] }) {
    panel('experience').querySelector('#experience-list').innerHTML =
      experience
        .map(
          (x) => `
        <li class="entry">
          <div class="entry__head"><h3 class="entry__role">${esc(x.role)}</h3><span class="entry__years">${esc(x.period)}</span></div>
          <div class="entry__company">${x.logo_url ? `<img src="${esc(media(x.logo_url))}" alt="">` : ''}${esc(x.company)}</div>
          ${x.description ? `<p class="entry__desc">${esc(x.description)}</p>` : ''}
        </li>`
        )
        .join('') || '<li class="body">Experience coming soon.</li>';
  }

  function renderResearch({ research = [] }) {
    panel('research').querySelector('#research-list').innerHTML =
      research
        .map((r) => {
          const url = safeUrl(r.url);
          const tag = url ? 'a' : 'article';
          const href = url ? ` href="${esc(url)}" target="_blank" rel="noopener"` : '';
          const kind = [r.kind, r.venue, r.year].filter(Boolean).join(' · ');
          return `
        <${tag} class="card paper"${href}>
          ${kind ? `<div class="paper__kind">${esc(kind)}</div>` : ''}
          <h3 class="paper__title">${esc(r.title)}</h3>
          ${r.authors ? `<div class="paper__authors">${esc(r.authors)}</div>` : ''}
          ${r.summary ? `<p class="paper__summary">${esc(r.summary)}</p>` : ''}
          ${url ? `<span class="paper__link">Read the full text ↗</span>` : ''}
        </${tag}>`;
        })
        .join('') || '<p class="body">Research coming soon.</p>';
  }

  // Preload the API's images, then wait for the orbit entrance to finish,
  // and only then swap the content in. The built-in HTML (same content)
  // shows until then, so nothing moves or flickers during the animation.
  const preload = (data) => {
    const urls = [data.profile?.photo_url, ...data.experience.map((x) => x.logo_url), ...data.education.map((e) => e.logo_url)];
    return Promise.allSettled(
      urls.filter(Boolean).map((u) => {
        const img = new Image();
        img.src = media(u);
        return img.decode();
      })
    );
  };

  fetch(API + '/api/site')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((data) => Promise.all([preload(data), window.orbitEntranceDone]).then(() => data))
    .then((data) => {
      [renderAbout, renderExperience, renderResearch, renderStack, renderEducation, renderArena, renderContact].forEach((fn) => fn(data));
    })
    .catch((err) => console.warn('Portfolio API unavailable, showing built-in content.', err));
})();
