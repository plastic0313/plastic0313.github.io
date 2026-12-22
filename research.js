const tabList = document.querySelector('.highlight-tabs');
const tabs = [...tabList.querySelectorAll('button')];
const toolbar = document.querySelector('.research-toolbar');
const filters = [...toolbar.querySelectorAll('button[data-filter]')];
const papers = [...document.querySelectorAll('.paper')];
const emptyResults = [...document.querySelectorAll('.empty-results')];
const resultCount = toolbar.querySelector('.result-count');
const pageLinks = [...document.querySelectorAll('.page-nav a')];
const sections = pageLinks.map((link) => document.querySelector(link.hash));

function selectHighlight(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
  }
}

tabList.setAttribute('role', 'tablist');
for (const tab of tabs) {
  tab.setAttribute('role', 'tab');
  const panel = document.getElementById(tab.getAttribute('aria-controls'));
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', tab.id);
  tab.addEventListener('click', () => selectHighlight(tab));
}
selectHighlight(tabs[0]);
tabList.hidden = false;

tabList.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;

  const choices = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  if (!Object.hasOwn(choices, event.key)) return;

  event.preventDefault();
  const next = tabs[choices[event.key]];
  selectHighlight(next);
  next.focus();
});

function filterPapers(topic) {
  for (const button of filters) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === topic));
  }

  let visibleCount = 0;
  for (const paper of papers) {
    const matches = topic === 'all' || paper.dataset.topics.split(' ').includes(topic);
    paper.hidden = !matches;
    if (matches) visibleCount += 1;
  }
  for (const message of emptyResults) {
    message.hidden = Boolean(message.parentElement.querySelector('.paper:not([hidden])'));
  }
  resultCount.textContent = `共 ${visibleCount} 项`;
}

for (const button of filters) {
  button.addEventListener('click', () => filterPapers(button.dataset.filter));
}
for (const link of document.querySelectorAll('[data-topic-link]')) {
  link.addEventListener('click', () => filterPapers(link.dataset.topicLink));
}
for (const link of document.querySelectorAll('a[href^="#paper-"]')) {
  link.addEventListener('click', () => {
    if (document.querySelector(link.hash).hidden) filterPapers('all');
  });
}
window.addEventListener('hashchange', () => {
  const paper = papers.find((entry) => `#${entry.id}` === window.location.hash);
  if (paper?.hidden) {
    filterPapers('all');
    paper.scrollIntoView();
  }
});
filterPapers('all');
toolbar.hidden = false;

function updatePageNav() {
  let current = 0;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= 95) current = index;
  }
  for (const [index, link] of pageLinks.entries()) {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

window.addEventListener('scroll', updatePageNav, { passive: true });
window.addEventListener('resize', updatePageNav);
updatePageNav();
