'use strict';

const themeSelect = document.getElementById('wiki-theme-select');
const menuToggle = document.getElementById('wiki-menu-toggle');
const root = document.documentElement;
const themeOptions = ['light', 'grey', 'dark'];
const mobileMenu = window.matchMedia('(max-width: 768px)');

function applyTheme(theme) {
  const selectedTheme = themeOptions.includes(theme) ? theme : 'light';
  root.dataset.wikiTheme = selectedTheme;
  themeSelect.value = selectedTheme;
  window.localStorage.setItem('wiki-theme', selectedTheme);
}

function syncMenuState() {
  const isOpen = mobileMenu.matches
    ? root.classList.contains('wiki-sidebar-open')
    : !root.classList.contains('wiki-sidebar-hidden');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
}

function toggleTreeItem(item, expanded) {
  item.classList.toggle('wiki-collapsed', !expanded);
  const button = item.querySelector(':scope > .wiki-tree-toggle');
  button.setAttribute('aria-expanded', String(expanded));
}

function enhanceSidebar() {
  document.querySelectorAll('.sidebar-nav li').forEach((item) => {
    const childList = Array.from(item.children).find((child) => child.tagName === 'UL');
    const link = Array.from(item.children).find((child) => child.tagName === 'A');
    if (!childList || !link || item.dataset.wikiTreeReady) return;

    item.dataset.wikiTreeReady = 'true';
    item.classList.add('wiki-tree-item');

    const toggle = document.createElement('button');
    toggle.className = 'wiki-tree-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', `Toggle ${link.textContent.trim()}`);
    toggle.setAttribute('aria-expanded', 'true');
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') !== 'true';
      if (expanded) {
        Array.from(item.parentElement.children).forEach((sibling) => {
          if (sibling !== item && sibling.classList.contains('wiki-tree-item')) {
            toggleTreeItem(sibling, false);
          }
        });
      }
      toggleTreeItem(item, expanded);
    });
    link.insertAdjacentElement('afterend', toggle);
  });
}

themeSelect.addEventListener('change', () => applyTheme(themeSelect.value));
menuToggle.addEventListener('click', () => {
  if (mobileMenu.matches) {
    root.classList.toggle('wiki-sidebar-open');
  } else {
    root.classList.toggle('wiki-sidebar-hidden');
  }
  syncMenuState();
});

document.addEventListener('click', (event) => {
  if (mobileMenu.matches && event.target.closest('.sidebar-nav a')) {
    root.classList.remove('wiki-sidebar-open');
    syncMenuState();
  }
});

window.addEventListener('resize', syncMenuState);
applyTheme(root.dataset.wikiTheme);
syncMenuState();

new MutationObserver(enhanceSidebar).observe(document.body, {
  childList: true,
  subtree: true
});
enhanceSidebar();
