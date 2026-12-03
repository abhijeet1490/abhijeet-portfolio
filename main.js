const root = document.documentElement;
root.classList.add('js');

// Keep reading and external links available even when JavaScript is disabled.
const themeButton = document.querySelector('.theme-toggle');
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  themeButton.setAttribute('title', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#14171e' : '#f8f9fc';
}
try {
  applyTheme(localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light');
} catch {
  applyTheme('light');
}
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  try { localStorage.setItem('portfolio-theme', theme); } catch { /* Theme still works without storage. */ }
});

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');
function closeMenu(returnFocus = false) {
  mobileNav.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  if (returnFocus) menuButton.focus();
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !open;
});
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !mobileNav.hidden) closeMenu(true);
});
document.addEventListener('click', (event) => {
  if (!mobileNav.hidden && !event.target.closest('.site-header')) closeMenu();
});
matchMedia('(min-width: 651px)').addEventListener('change', (event) => {
  if (event.matches) closeMenu();
});

const stages = {
  listen: 'Speech becomes text with Deepgram speech recognition.',
  think: 'Gemini turns the conversation into a contextual response.',
  speak: 'Deepgram or Cartesia turns the response into natural speech.',
};
document.querySelectorAll('[data-stage]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-stage]').forEach((stage) => {
      const selected = stage === button;
      stage.classList.toggle('active', selected);
      stage.setAttribute('aria-pressed', String(selected));
    });
    document.querySelector('#pipeline-description').textContent = stages[button.dataset.stage];
  });
});

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-category]')];
filters.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    cards.forEach((card) => { card.hidden = filter !== 'all' && filter !== card.dataset.category; });
    document.querySelector('.projects-grid').classList.toggle('is-filtered', filter !== 'all');
    const count = cards.filter((card) => !card.hidden).length;
    document.querySelector('#filter-status').textContent = `${count} ${count === 1 ? 'project' : 'projects'} shown.`;
  });
});

// All project facts and repository URLs below come from the supplied resume.
const projects = {
  supervoice: {
    category: 'VOICE AI / BACKEND / TELEPHONY',
    title: 'SuperVoice',
    summary: 'A real-time voice AI agent platform with a Pipecat conversation pipeline, a FastAPI Studio dashboard, and a multi-tenant control plane.',
    metric: 'Three language modes: English, Hindi, and Hinglish.',
    highlights: [
      'Connected voice activity detection, Deepgram speech-to-text, Gemini, and Deepgram / Cartesia text-to-speech in a real-time Pipecat pipeline.',
      'Implemented barge-in, turn-completion logic, and speakerphone echo protection for natural multi-turn conversations.',
      'Built a Studio dashboard to create agents, run browser calls over WebRTC or local test calls, and review transcripts and reports.',
      'Designed role-based logins, invitations, per-minute wallet billing with GST invoices, API keys, and webhooks for multiple tenants.',
      'Integrated Exotel and Plivo PSTN telephony with signed carrier callbacks and idempotent call-end billing.',
    ],
    tags: ['Python', 'FastAPI', 'Pipecat', 'Gemini', 'WebRTC', 'PostgreSQL', 'Deepgram', 'Cartesia', 'Exotel', 'Plivo'],
    url: 'https://github.com/abhijeet1490/SuperVoice-Voice-AI-Agent-Platform',
  },
  books: {
    category: 'MACHINE LEARNING / RECOMMENDATIONS',
    title: 'Book Recommendation System',
    summary: 'A web-based recommendation system that uses reader preferences to suggest books, moving beyond a popularity-only approach.',
    metric: '25% improvement in recommendation relevance over popularity-based models, as reported in my resume.',
    highlights: [
      'Developed personalized recommendations using collaborative filtering and cosine similarity.',
      'Preprocessed the Book-Crossing dataset with Pandas and NumPy to prepare the data for recommendations.',
      'Delivered the recommendation workflow through a Flask web application with a Bootstrap interface.',
    ],
    tags: ['Python', 'Flask', 'Pandas', 'NumPy', 'Collaborative filtering', 'Cosine similarity', 'Bootstrap'],
    url: 'https://github.com/Abhijeet1490/Book-Recommendation-System',
  },
  playground: {
    category: 'LLM APPLICATIONS / API ENGINEERING',
    title: 'AI Model Playground',
    summary: 'A multi-provider Gradio application for interacting with OpenAI, Gemini, and Hugging Face models from one interface.',
    metric: 'Approximately 30% improvement in reliability, as reported in my resume.',
    highlights: [
      'Brought OpenAI, Gemini, and Hugging Face APIs into a shared Gradio interface for experimenting with different models.',
      'Implemented retries with exponential backoff to handle transient failures and API rate limits.',
      'Added robust error handling to make model interactions more resilient when a provider request fails.',
    ],
    tags: ['Python', 'Gradio', 'OpenAI', 'Gemini', 'Hugging Face', 'API integration'],
    url: 'https://github.com/abhijeet1490/AI-Model-Playground-Gradio',
  },
};

const dialog = document.querySelector('#project-dialog');
let dialogTrigger;
function renderItems(selector, items) {
  const list = document.querySelector(selector);
  list.replaceChildren(...items.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
}
document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    document.querySelector('#dialog-category').textContent = project.category;
    document.querySelector('#dialog-title').textContent = project.title;
    document.querySelector('#dialog-summary').textContent = project.summary;
    document.querySelector('#dialog-metric').textContent = project.metric;
    document.querySelector('#dialog-source').href = project.url;
    renderItems('#dialog-highlights', project.highlights);
    renderItems('#dialog-tags', project.tags);
    dialogTrigger = button;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
    dialog.querySelector('.dialog-close').focus();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  dialogTrigger?.focus({ preventScroll: true });
});

let copyReset;
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  clearTimeout(copyReset);
  try {
    await navigator.clipboard.writeText('abhijeetsingh1490@gmail.com');
    status.textContent = 'Email address copied. Let’s make something happen.';
    copyReset = setTimeout(() => { status.textContent = ''; }, 5000);
  } catch {
    status.textContent = 'Select the email address to copy it, or click it to open your mail app.';
  }
});

// Highlight the current section without depending on a particular screen size.
const navLinks = [...document.querySelectorAll('[data-nav]')];
const navSections = navLinks.map((link) => document.querySelector(link.hash));
let scrollPending = false;
function updateNavigation() {
  let current = '';
  for (const section of navSections) {
    if (section.getBoundingClientRect().top <= 170) current = `#${section.id}`;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10) current = '#contact';
  navLinks.forEach((link) => {
    const active = link.hash === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrollPending = false;
}
window.addEventListener('scroll', () => {
  if (!scrollPending) {
    scrollPending = true;
    requestAnimationFrame(updateNavigation);
  }
}, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();
document.querySelector('#year').textContent = new Date().getFullYear();
