'use strict';

const themeSelect = document.getElementById('wiki-theme-select');
const colorSelect = document.getElementById('wiki-color-select');
const menuToggle = document.getElementById('wiki-menu-toggle');
const root = document.documentElement;
const themeOptions = ['grey', 'custom'];
const mobileMenu = window.matchMedia('(max-width: 768px)');

function applyTheme(theme) {
  const selectedTheme = themeOptions.includes(theme) ? theme : 'grey';
  root.dataset.wikiTheme = selectedTheme;
  themeSelect.value = selectedTheme;
  const savedColor = window.localStorage.getItem('wiki-custom-color');
  colorSelect.value = savedColor && /^#[0-9a-f]{6}$/i.test(savedColor) ? savedColor : '#4d4d4d';
  window.localStorage.setItem('wiki-theme', selectedTheme);
  if (selectedTheme === 'custom') {
    applyCustomColor(colorSelect.value);
  } else {
    root.style.removeProperty('--wiki-background');
    root.style.removeProperty('--wiki-text');
    root.style.removeProperty('--wiki-muted');
    root.style.removeProperty('--theme-color');
  }
}

function applyCustomColor(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return;
  if (root.dataset.wikiTheme === 'custom') {
    root.style.setProperty('--wiki-background', color);
    const channels = color.slice(1).match(/.{2}/g).map((channel) => parseInt(channel, 16) / 255);
    const luminance = channels
      .map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4))
      .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
    const foreground = luminance > 0.45 ? '#202b25' : '#fff';
    const muted = luminance > 0.45 ? '#39483e' : '#f0f0f0';
    root.style.setProperty('--wiki-text', foreground);
    root.style.setProperty('--wiki-muted', muted);
    root.style.setProperty('--theme-color', foreground);
  }
  window.localStorage.setItem('wiki-custom-color', color);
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
colorSelect.addEventListener('input', () => applyCustomColor(colorSelect.value));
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
