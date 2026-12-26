import {
  PROFILE,
  HUELLITAS_SPOTLIGHT,
  CATEGORIES,
  PROJECTS,
  STACK_GROUPS,
  LANGUAGE_STATS,
  TIMELINE,
  TERMINAL_COMMANDS,
  QUICK_ACTIONS,
} from './data.js';

const STORAGE_KEY = 'color-scheme';
const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
const mqMotionOk = window.matchMedia('(prefers-reduced-motion: no-preference)');
const metaScheme = document.querySelector('meta[name="color-scheme"]');
const liveAnnouncer = document.getElementById('live-announcer');
const toastEl = document.getElementById('toast');

let activeCategory = 'Todos';
let toastTimer = null;
let supportsDisplayTransition;

const ICONS = {
  shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
  layout: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
  watch: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6V3h6v3"/><path d="M9 18v3h6v-3"/></svg>',
  sparkles: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>',
  code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
};

function announce(message) {
  if (liveAnnouncer) {
    liveAnnouncer.textContent = '';
    window.setTimeout(() => {
      liveAnnouncer.textContent = message;
    }, 30);
  }
}

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2600);
  announce(message);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/* ---------------------------------------------------------
 * 1. Two-state Theme Toggle (Modern Web Guidance compliant)
 * --------------------------------------------------------- */
function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function getRenderedScheme() {
  const stored = getStoredScheme();
  if (stored) return stored;
  return mqDark.matches ? 'dark' : 'light';
}

function applySchemeMeta(stored) {
  if (!metaScheme) return;
  metaScheme.setAttribute('content', stored ?? 'light dark');
}

function toggleTheme() {
  const current = getRenderedScheme();
  const target = current === 'dark' ? 'light' : 'dark';
  const systemScheme = mqDark.matches ? 'dark' : 'light';

  let nextStored = null;
  if (target !== systemScheme) {
    nextStored = target;
    try {
      localStorage.setItem(STORAGE_KEY, nextStored);
    } catch {
      /* Storage unavailable — still apply in memory */
    }
  } else {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* Storage unavailable */
    }
  }

  applySchemeMeta(nextStored);
  showToast(target === 'dark' ? 'Tema oscuro activado' : 'Tema claro activado');
}

window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) {
    applySchemeMeta(getStoredScheme());
  }
});

/* ---------------------------------------------------------
 * 2. Top-layer <dialog> helper & fallbacks
 * --------------------------------------------------------- */
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayer(dialog) {
  if (!dialog || !dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => window.setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function setupDialog(dialog) {
  if (!dialog) return;

  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayer(dialog);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
    dialog.removeAttribute('data-closing');
  });

  dialog.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => closeTopLayer(dialog));
  });

  // Fallback light-dismiss when closedby attribute is unsupported
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        closeTopLayer(dialog);
      }
    });
  }
}

/* ---------------------------------------------------------
 * 3. Render Filters & Projects with View Transitions
 * --------------------------------------------------------- */
function renderFilters() {
  const bar = document.getElementById('filter-bar');
  if (!bar) return;

  bar.innerHTML = '';
  for (const category of CATEGORIES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-btn';
    btn.textContent = category;
    btn.setAttribute('aria-pressed', String(category === activeCategory));
    btn.addEventListener('click', () => handleFilterChange(category));
    bar.appendChild(btn);
  }

  const counter = document.createElement('span');
  counter.id = 'filter-count';
  counter.className = 'filter-count';
  bar.appendChild(counter);
}

function getFilteredProjects() {
  if (activeCategory === 'Todos') return PROJECTS;
  return PROJECTS.filter((p) => p.categories.includes(activeCategory));
}

function createProjectCardMarkup(project) {
  const featuredInline = project.featured
    ? '<span class="project-card__featured-inline">Destacado</span>'
    : '';

  const visualHtml = project.image
    ? `
      <img
        class="project-card__img"
        src="${escapeHtml(project.image)}"
        alt="${escapeHtml(project.imageAlt)}"
        loading="lazy"
        width="1280"
        height="720"
      >
      ${project.featured ? '<span class="project-card__badge-featured">Destacado</span>' : ''}
    `
    : `
      <div class="project-card__motif" data-tone="${escapeHtml(project.tone)}">
        <div class="project-card__motif-top">
          <span class="project-card__motif-icon">${ICONS.code}</span>
          <div class="project-card__motif-badges">
            ${featuredInline}
            <span class="project-card__motif-lang">${escapeHtml(project.primaryLang)}</span>
          </div>
        </div>
        <p class="project-card__motif-code">${escapeHtml(project.motifCode || project.stack.slice(0, 4).join(' · '))}</p>
      </div>
    `;

  const tagsHtml = project.stack
    .slice(0, 5)
    .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
    .join('');

  const liveLink = project.liveUrl
    ? `<a class="text-link" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir demo en vivo de ${escapeHtml(project.title)}">Demo ${ICONS.external}</a>`
    : '';

  return `
    <div class="project-card-wrap">
      <article class="project-card" style="view-transition-name: card-${escapeHtml(project.slug)};">
        <div class="project-card__visual">
          ${visualHtml}
        </div>
        <div class="project-card__head">
          <div class="project-card__meta">
            <span>${escapeHtml(project.year)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(project.primaryLang)}</span>
          </div>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
        </div>
        <p class="project-card__desc">${escapeHtml(project.summary)}</p>
        <div class="project-card__tags" aria-label="Tecnologías de ${escapeHtml(project.title)}">
          ${tagsHtml}
        </div>
        <div class="project-card__footer">
          <button
            type="button"
            class="btn btn--ghost btn--sm"
            data-open-project="${escapeHtml(project.slug)}"
            aria-label="Ver arquitectura de ${escapeHtml(project.title)}"
          >
            Ver arquitectura
          </button>
          <div class="project-card__links">
            ${liveLink}
            <a
              class="text-link"
              href="${escapeHtml(project.repoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Código en GitHub de ${escapeHtml(project.title)}"
            >
              ${ICONS.github}
              <span>Repo</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  `;
}

function updateProjectsDOM() {
  const grid = document.getElementById('projects-grid');
  const counter = document.getElementById('filter-count');
  if (!grid) return;

  const list = getFilteredProjects();
  grid.innerHTML = list.map(createProjectCardMarkup).join('');

  if (counter) {
    counter.textContent = `${list.length} ${list.length === 1 ? 'proyecto' : 'proyectos'}`;
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.textContent === activeCategory));
  });

  bindProjectOpeners(grid);
}

function bindProjectOpeners(root = document) {
  root.querySelectorAll('[data-open-project]').forEach((btn) => {
    if (btn.dataset.bound === 'true') return;
    btn.dataset.bound = 'true';
    btn.addEventListener('click', () => openProjectDialog(btn.dataset.openProject));
  });
}

function handleFilterChange(category) {
  if (category === activeCategory) return;
  activeCategory = category;

  const count = getFilteredProjects().length;
  const runUpdate = () => {
    updateProjectsDOM();
    announce(`Mostrando ${count} ${count === 1 ? 'proyecto' : 'proyectos'} en ${category}`);
  };

  if (document.startViewTransition && mqMotionOk.matches) {
    document.startViewTransition(runUpdate);
  } else {
    runUpdate();
  }
}

/* ---------------------------------------------------------
 * 4. Stack, Language Footprint, Timeline & Spotlight
 * --------------------------------------------------------- */
function renderStackAndTelemetry() {
  const stackGrid = document.getElementById('stack-grid');
  if (stackGrid) {
    stackGrid.innerHTML = STACK_GROUPS.map(
      (group) => `
        <article class="surface-card reveal-on-scroll">
          <div class="surface-card__head">
            <span class="surface-card__icon">${ICONS[group.icon] || ICONS.code}</span>
            <h3 class="surface-card__title">${escapeHtml(group.title)}</h3>
          </div>
          <ul class="surface-card__list">
            ${group.items.map((item) => `<li class="tag">${escapeHtml(item)}</li>`).join('')}
          </ul>
        </article>
      `
    ).join('');
  }

  const langList = document.getElementById('lang-list');
  if (langList) {
    langList.innerHTML = LANGUAGE_STATS.map(
      (stat) => `
        <div class="lang-row">
          <dt class="lang-row__meta">
            <span class="lang-row__name">${escapeHtml(stat.name)}</span>
            <span class="lang-row__count">${escapeHtml(stat.repos)}</span>
          </dt>
          <dd>
            <div class="lang-bar" role="presentation">
              <div class="lang-bar__fill" style="inline-size: ${stat.percent}%;"></div>
            </div>
          </dd>
        </div>
      `
    ).join('');
  }
}

function renderTimeline() {
  const list = document.getElementById('timeline-list');
  if (!list) return;

  list.innerHTML = TIMELINE.map(
    (entry) => `
      <li class="timeline-card reveal-on-scroll">
        <span class="timeline-card__year">${escapeHtml(entry.year)}</span>
        <h3 class="timeline-card__title">${escapeHtml(entry.title)}</h3>
        <p class="timeline-card__body">${escapeHtml(entry.body)}</p>
      </li>
    `
  ).join('');
}

function renderSpotlight() {
  const host = document.getElementById('huellitas-spotlight');
  if (!host) return;

  const statsHtml = HUELLITAS_SPOTLIGHT.stats
    .map(
      (s) => `
        <div class="spotlight-stat">
          <dt class="spotlight-stat__label">${escapeHtml(s.label)}</dt>
          <dd class="spotlight-stat__value">${escapeHtml(s.value)}</dd>
        </div>
      `
    )
    .join('');

  const highlightsHtml = HUELLITAS_SPOTLIGHT.highlights
    .map((h) => `<li>${escapeHtml(h)}</li>`)
    .join('');

  const liveBtnHtml = HUELLITAS_SPOTLIGHT.liveUrl
    ? `<a class="btn btn--secondary" href="${escapeHtml(HUELLITAS_SPOTLIGHT.liveUrl)}" target="_blank" rel="noopener noreferrer">
        <span>Abrir app (Vercel)</span>
        ${ICONS.external}
      </a>`
    : '';

  const liveNoteHtml = HUELLITAS_SPOTLIGHT.liveNote
    ? `<p class="muted" style="font-size: 0.78rem; line-height: 1.45;">${escapeHtml(HUELLITAS_SPOTLIGHT.liveNote)}</p>`
    : '';

  host.innerHTML = `
    <article class="spotlight-card reveal-on-scroll">
      <div class="spotlight-grid">
        <div class="spotlight-media-wrap">
          <img
            class="spotlight-media"
            src="${escapeHtml(HUELLITAS_SPOTLIGHT.image)}"
            alt="${escapeHtml(HUELLITAS_SPOTLIGHT.imageAlt)}"
            width="1280"
            height="720"
            loading="lazy"
          >
          <span class="project-card__badge-featured">Proyecto insignia</span>
        </div>

        <div class="spotlight-content">
          <div style="display: grid; gap: 0.45rem;">
            <span class="section-kicker">${escapeHtml(HUELLITAS_SPOTLIGHT.kicker)}</span>
            <h2 class="section-title">${escapeHtml(HUELLITAS_SPOTLIGHT.title)}</h2>
          </div>

          <p class="spotlight-story">${escapeHtml(HUELLITAS_SPOTLIGHT.story)}</p>

          <dl class="spotlight-stats">${statsHtml}</dl>

          <ul class="detail-list">${highlightsHtml}</ul>

          <div class="spotlight-actions">
            <button type="button" class="btn btn--primary" data-open-project="huellitas-unidas">
              Ver arquitectura completa
            </button>
            ${liveBtnHtml}
            <a class="btn btn--ghost" href="${escapeHtml(HUELLITAS_SPOTLIGHT.frontendUrl)}" target="_blank" rel="noopener noreferrer">
              ${ICONS.github}
              <span>Frontend GitHub</span>
            </a>
          </div>
          ${liveNoteHtml}
        </div>
      </div>
    </article>
  `;

  bindProjectOpeners(host);
}

/* ---------------------------------------------------------
 * 5. Project Detail Dialog
 * --------------------------------------------------------- */
function openProjectDialog(slug) {
  const project = PROJECTS.find((p) => p.slug === slug);
  const dialog = document.getElementById('project-dialog');
  if (!project || !dialog) return;

  document.getElementById('project-dialog-meta').textContent = `${project.year} · ${project.primaryLang} · ${project.categories.join(' / ')}`;
  document.getElementById('project-dialog-title').textContent = project.title;

  const body = document.getElementById('project-dialog-body');
  const coverHtml = project.image
    ? `<img class="dialog-cover" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" width="1280" height="720">`
    : '';

  const noteHtml = project.liveNote
    ? `<p class="muted" style="font-size: 0.82rem; padding: 0.65rem 0.85rem; border-radius: 0.6rem; border: 1px solid var(--border); background-color: var(--surface-elevated);">${escapeHtml(project.liveNote)}</p>`
    : '';

  body.innerHTML = `
    ${coverHtml}
    <p>${escapeHtml(project.summary)}</p>
    ${noteHtml}
    <div>
      <h2 style="font-size: 1.05rem; margin-block-end: 0.4rem;">Arquitectura</h2>
      <p class="muted" style="font-size: 0.92rem;">${escapeHtml(project.architecture)}</p>
    </div>
    <div>
      <h2 style="font-size: 1.05rem; margin-block-end: 0.5rem;">Puntos destacados</h2>
      <ul class="detail-list">
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
      </ul>
    </div>
    <div>
      <h2 style="font-size: 1.05rem; margin-block-end: 0.5rem;">Stack tecnológico</h2>
      <ul class="surface-card__list">
        ${project.stack.map((tech) => `<li class="tag">${escapeHtml(tech)}</li>`).join('')}
      </ul>
    </div>
  `;

  const actions = document.getElementById('project-dialog-actions');
  const links = [];
  if (project.liveUrl) {
    links.push(`<a class="btn btn--primary btn--sm" href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Abrir demo ${ICONS.external}</a>`);
  }
  links.push(`<a class="btn btn--secondary btn--sm" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">${ICONS.github} Ver repositorio</a>`);
  if (project.secondaryRepoUrl) {
    links.push(`<a class="btn btn--ghost btn--sm" href="${escapeHtml(project.secondaryRepoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.secondaryRepoLabel || 'Segundo repo')} ${ICONS.external}</a>`);
  }
  actions.innerHTML = links.join('');

  dialog.showModal();
}

/* ---------------------------------------------------------
 * 6. Interactive Terminal
 * --------------------------------------------------------- */
function initTerminal() {
  const output = document.getElementById('terminal-output');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  if (!output || !form || !input) return;

  function appendCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      output.innerHTML = '';
      announce('Terminal limpiada');
      return;
    }

    const response = TERMINAL_COMMANDS[cmd]
      || `Comando no reconocido: "${rawCmd}". Prueba: whoami, huellitas, stack, repos, help, clear.`;

    const entry = document.createElement('div');
    entry.innerHTML = `
      <div class="terminal__entry-cmd">$ ${escapeHtml(cmd)}</div>
      <div class="terminal__entry-out">${escapeHtml(response)}</div>
    `;
    output.appendChild(entry);
    output.scrollTop = output.scrollHeight;
  }

  appendCommand('whoami');

  document.querySelectorAll('[data-terminal-cmd]').forEach((chip) => {
    chip.addEventListener('click', () => {
      appendCommand(chip.dataset.terminalCmd);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    appendCommand(input.value);
    input.value = '';
  });
}

/* ---------------------------------------------------------
 * 7. Command Palette (Ctrl/Cmd + K)
 * --------------------------------------------------------- */
function initCommandPalette() {
  const dialog = document.getElementById('command-dialog');
  const openBtn = document.getElementById('open-command-btn');
  const searchInput = document.getElementById('command-search');
  const listEl = document.getElementById('command-list');
  if (!dialog || !searchInput || !listEl) return;

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? QUICK_ACTIONS.filter((a) => `${a.title} ${a.meta}`.toLowerCase().includes(q))
      : QUICK_ACTIONS;

    if (filtered.length === 0) {
      listEl.innerHTML = '<li class="muted" style="font-size: 0.875rem; padding: 0.75rem;">Sin resultados para tu búsqueda.</li>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (action) => `
          <li>
            <button type="button" class="command-item" data-action-id="${escapeHtml(action.id)}">
              <span class="command-item__title">${escapeHtml(action.title)}</span>
              <span class="command-item__meta">${escapeHtml(action.meta)}</span>
            </button>
          </li>
        `
      )
      .join('');

    listEl.querySelectorAll('[data-action-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const action = QUICK_ACTIONS.find((a) => a.id === btn.dataset.actionId);
        if (!action) return;
        await closeTopLayer(dialog);
        executeQuickAction(action);
      });
    });
  }

  function executeQuickAction(action) {
    if (action.type === 'scroll') {
      const target = document.querySelector(action.target);
      target?.scrollIntoView({ behavior: mqMotionOk.matches ? 'smooth' : 'auto' });
    } else if (action.type === 'theme') {
      toggleTheme();
    } else if (action.type === 'copy') {
      copyText(action.value, 'Enlace de GitHub copiado');
    } else if (action.type === 'project') {
      openProjectDialog(action.slug);
    }
  }

  function openPalette() {
    searchInput.value = '';
    renderCommands('');
    dialog.showModal();
  }

  openBtn?.addEventListener('click', openPalette);
  searchInput.addEventListener('input', () => renderCommands(searchInput.value));

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.open) {
        closeTopLayer(dialog);
      } else {
        openPalette();
      }
    }
  });
}

/* ---------------------------------------------------------
 * 8. Clipboard & Contact Brief Composer
 * --------------------------------------------------------- */
async function copyText(text, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
  } catch {
    showToast(`No se pudo copiar automáticamente: ${text}`);
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form || !statusEl) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const brief = `Hola Samael (${PROFILE.handle}),\n\nSoy ${name} (${email}).\n\n${message}`;

    statusEl.textContent = 'Brief listo y copiado al portapapeles. También puedes enviarlo por GitHub.';
    await copyText(brief, 'Mensaje listo y copiado al portapapeles');
  });

  document.querySelectorAll('[data-copy-text]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copyText, btn.dataset.copyLabel || 'Copiado al portapapeles');
    });
  });
}

/* ---------------------------------------------------------
 * 9. Scroll-Driven Animation Fallbacks (strictly guarded)
 * --------------------------------------------------------- */
function initScrollFallbacks() {
  const header = document.querySelector('.site-header');
  const progressBar = document.querySelector('.scroll-progress');

  const supportsScrollTimeline = window.CSS?.supports?.('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
  if (!supportsScrollTimeline && mqMotionOk.matches) {
    const updateScrollUI = () => {
      const scrollY = window.scrollY || 0;
      header?.classList.toggle('is-compact', scrollY > 48);
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
      }
    };
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  const supportsViewTimeline = window.CSS?.supports?.('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && mqMotionOk.matches && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => {
      el.classList.add('js-reveal-ready');
      observer.observe(el);
    });
  }
}

/* ---------------------------------------------------------
 * Boot
 * --------------------------------------------------------- */
function init() {
  // Wire theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Setup all native <dialog> elements
  document.querySelectorAll('dialog').forEach(setupDialog);

  renderSpotlight();
  renderFilters();
  updateProjectsDOM();
  renderStackAndTelemetry();
  renderTimeline();
  initTerminal();
  initCommandPalette();
  initContactForm();
  initScrollFallbacks();
  bindProjectOpeners(document);
}

init();
