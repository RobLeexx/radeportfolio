import { escapeHtml } from "../core/dom.js";

function renderLink(link) {
  return `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`;
}

function renderExternalLink(link) {
  const attrs = link.external ? ' target="_blank" rel="noreferrer"' : "";
  return `<a href="${escapeHtml(link.href)}"${attrs}>${escapeHtml(link.label)}</a>`;
}

export function renderNavigation(items) {
  return items.map(renderLink).join("");
}

export function renderHero(data) {
  const typedWords = escapeHtml(JSON.stringify(data.typedWords));
  const typedPrefix = data.typedPrefix
    ? `<span class="hero-typed-prefix">${escapeHtml(data.typedPrefix)}</span>`
    : "";

  return `
    <div class="hero-copy reveal">
      <p class="hero-typed-line">
        ${typedPrefix}
        <span
          class="hero-typed-word"
          data-typewriter
          data-words='${typedWords}'
          data-type-speed="46"
          data-delete-speed="26"
          data-hold="1320"
          data-gap="180"
          aria-hidden="true"
        ></span>
        <span class="hero-typed-cursor" aria-hidden="true"></span>
        <span class="sr-only">${data.typedWords.map(escapeHtml).join(", ")}</span>
      </p>
      <h1 class="hero-title">${escapeHtml(data.title)}</h1>
      <p class="hero-text">${escapeHtml(data.description)}</p>
      <div class="hero-actions">
        <a class="button button-primary" href="${escapeHtml(data.primaryCta.href)}">${escapeHtml(data.primaryCta.label)}</a>
        <a class="text-link" href="${escapeHtml(data.secondaryCta.href)}">${escapeHtml(data.secondaryCta.label)}</a>
      </div>
    </div>
    <aside class="hero-logo-grid reveal reveal-delay-1" aria-label="Sistema visual RADE">
      <div class="hero-logo-tile hero-logo-tile-active" aria-label="Letra R animada">
        <svg
          class="hero-logo-r"
          viewBox="0 0 100 100"
          role="img"
          aria-label="R geométrica"
        >
          <line class="hero-logo-stroke hero-logo-stroke-1" x1="24" y1="78" x2="24" y2="22" pathLength="100"></line>
          <line class="hero-logo-stroke hero-logo-stroke-2" x1="24" y1="22" x2="66" y2="22" pathLength="100"></line>
          <line class="hero-logo-stroke hero-logo-stroke-3" x1="66" y1="22" x2="24" y2="64" pathLength="100"></line>
          <line class="hero-logo-stroke hero-logo-stroke-4" x1="46" y1="52" x2="72" y2="78" pathLength="100"></line>
        </svg>
      </div>
      <div class="hero-logo-tile" aria-hidden="true"></div>
      <div class="hero-logo-tile" aria-hidden="true"></div>
      <div class="hero-logo-tile" aria-hidden="true"></div>
    </aside>
  `;
}

export function renderServices(data) {
  const items = data.items
    .map(
      (item, index) => `
        <li class="service-row reveal${index ? ` reveal-delay-${Math.min(index, 5)}` : ""}">
          <span class="service-index">${escapeHtml(item.index)}</span>
          <div class="service-main">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </div>
          <p class="service-note">${escapeHtml(item.note)}</p>
        </li>
      `
    )
    .join("");

  return `
    <div class="section-intro reveal">
      <h2>${escapeHtml(data.title)}</h2>
      <p>${escapeHtml(data.description)}</p>
    </div>
    <ol class="service-list" aria-label="Líneas de servicio">${items}</ol>
  `;
}

export function renderTeam(data) {
  const members = data.members
    .map(
      (member, index) => `
        <article class="team-card reveal${index ? ` reveal-delay-${Math.min(index, 3)}` : ""}" role="listitem">
          <div class="team-card-head">
            <h3>${escapeHtml(member.name)}</h3>
            <p class="team-role">${escapeHtml(member.role)}</p>
          </div>
          <p class="team-bio">${escapeHtml(member.bio)}</p>
          <p class="team-skills">${escapeHtml(member.skills)}</p>
        </article>
      `
    )
    .join("");

  return `
    <div class="section-intro section-intro-team reveal">
      <h2>${escapeHtml(data.title)}</h2>
      <p>${escapeHtml(data.description)}</p>
    </div>
    <div class="team-grid" role="list" aria-label="Miembros del equipo">${members}</div>
  `;
}

export function renderProjects(data) {
  const items = data.items
    .map(
      (item, index) => `
        <article class="case-study reveal${index ? ` reveal-delay-${Math.min(index, 3)}` : ""}">
          <div class="case-copy">
            <p class="case-label">${escapeHtml(item.label)}</p>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
            <ul class="case-tags" aria-label="Tecnologías y enfoque">
              ${item.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}
            </ul>
            <p class="case-impact">${escapeHtml(item.impact)}</p>
          </div>
          <div class="case-plate" aria-hidden="true">
            <span>${escapeHtml(item.plateLabel)}</span>
            <strong>${escapeHtml(item.plateTitle)}</strong>
            <p>${escapeHtml(item.plateText)}</p>
          </div>
        </article>
      `
    )
    .join("");

  return `
    <div class="section-intro section-intro-projects reveal">
      <h2>${escapeHtml(data.title)}</h2>
      <p>${escapeHtml(data.description)}</p>
    </div>
    <div class="case-list">${items}</div>
  `;
}

export function renderContact(data) {
  const links = data.links
    .map((link) => `<li>${renderExternalLink(link)}</li>`)
    .join("");

  return `
    <div class="contact-layout">
      <div class="contact-copy reveal">
        <h2>${escapeHtml(data.title)}</h2>
        <p>${escapeHtml(data.description)}</p>
      </div>
      <div class="contact-block reveal reveal-delay-1">
        <a class="contact-mail" href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a>
        <p class="contact-note">${escapeHtml(data.note)}</p>
        <ul class="contact-links" aria-label="Enlaces externos">${links}</ul>
      </div>
    </div>
  `;
}
