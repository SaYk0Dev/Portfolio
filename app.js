// Année
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Onglets
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

function showTab(id) {
  if (!document.getElementById(id)) id = 'apropos';
  tabs.forEach((t) => t.setAttribute('aria-selected', t.dataset.tab === id));
  panels.forEach((p) => p.classList.toggle('active', p.id === id));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => showTab(tab.dataset.tab));
});

// swich dark/light
const html = document.documentElement;
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = themeBtn.querySelector('i');

themeBtn.addEventListener('click', () => {
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  themeIcon.className = isDark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
});

// notif
const toast = document.getElementById('toast');
const toastTxt = document.getElementById('toast-txt');
let toastTimer;

function notify(message) {
  toastTxt.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// copy email
document.getElementById('copy-mail').addEventListener('click', () => {
  const email = document.getElementById('mail-text').textContent.trim();
  navigator.clipboard?.writeText(email).catch(() => {});
  notify('Email copié !');
});

// bouttons console
const promptEl = document.getElementById('bmo-prompt');
const messages = ['> READY_', '> BUILD_OK', '> LUAU_DEV', '> NO_BUGS?', '> SAYKO_ON'];
let msgIndex = 0;

document.getElementById('ping-btn').addEventListener('click', () => {
  promptEl.textContent = '> PONG! 12ms';
  notify('Console en ligne');
});

document.getElementById('mode-btn').addEventListener('click', () => {
  msgIndex = (msgIndex + 1) % messages.length;
  promptEl.textContent = messages[msgIndex];
});