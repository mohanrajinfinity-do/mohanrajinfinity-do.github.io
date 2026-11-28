const button = document.querySelector('.menu');
const nav = document.getElementById('site-nav');

if (button && nav) {
  function setMenuOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '×' : '☰';
  }

  button.addEventListener('click', () => setMenuOpen(!nav.classList.contains('open')));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenuOpen(false);
      button.focus();
    }
  });

  window.matchMedia('(max-width: 66rem)').addEventListener('change', () => setMenuOpen(false));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
