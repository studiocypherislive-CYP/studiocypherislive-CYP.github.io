// light or dark: follows the device until the visitor picks one, then remembers it in this browser for every page of the site
(() => {
  const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)'); let saved = null; try { saved = localStorage.getItem('theme'); } catch { /* storage is off */ }
  const now = () => saved === 'dark' || saved === 'light' ? saved : device.matches ? 'dark' : 'light'; let button = null;
  const show = () => { const t = now(); root.dataset.theme = t; if (button) { button.lastChild.textContent = t === 'dark' ? 'Light theme' : 'Dark theme'; } };
  show(); device.addEventListener('change', show); addEventListener('storage', e => { if (e.key === 'theme') { saved = e.newValue; show(); } });
  addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.bar'); if (!bar) return; const nav = bar.querySelector('nav') || bar.appendChild(document.createElement('nav'));
    button = document.createElement('button'); button.type = 'button'; button.className = 'theme'; const i = document.createElement('i'); i.setAttribute('aria-hidden', 'true'); button.append(i, document.createElement('span'));
    button.onclick = () => { saved = now() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('theme', saved); } catch { /* storage is off */ } show(); }; nav.append(button); show();
  });
})();
